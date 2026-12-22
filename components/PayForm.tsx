'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { payments } from '@/content/site';
import { dollars, parseDollars } from '@/lib/checkout';

type Kind = 'dues' | 'donation';

export function PayForm({ initial }: { initial: Kind }) {
  const [kind, setKind] = useState<Kind>(initial);
  const [plan, setPlan] = useState(payments.dues[0].id);
  const [amount, setAmount] = useState(String(payments.donationPresets[1]));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Coming back from Stripe with the Back button can restore the page mid-submit.
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const cents = kind === 'dues' ? payments.dues.find((d) => d.id === plan)!.cents : parseDollars(amount);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(kind === 'dues' ? { kind, plan } : { kind, amount }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error);
      window.location.assign(data.url);
    } catch (err) {
      const message = err instanceof Error && !(err instanceof TypeError) && !(err instanceof SyntaxError) ? err.message : '';
      setError(message || 'Something went wrong. You have not been charged. Check your connection and try again.');
      setBusy(false);
    }
  }

  const choose = (k: Kind) => { setKind(k); setError(''); };

  return (
    <form className="pay" onSubmit={submit} noValidate>
      <fieldset className="switch">
        <legend className="sr">What is this payment for?</legend>
        <label><input type="radio" name="kind" checked={kind === 'dues'} onChange={() => choose('dues')} /><span>Pay dues</span></label>
        <label><input type="radio" name="kind" checked={kind === 'donation'} onChange={() => choose('donation')} /><span>Donate</span></label>
      </fieldset>

      {kind === 'dues' ? (
        <fieldset className="plans">
          <legend>Membership{!payments.duesConfirmed && <small className="tag">Example amounts</small>}</legend>
          {payments.dues.map((d) => (
            <label key={d.id}>
              <input type="radio" name="plan" checked={plan === d.id} onChange={() => setPlan(d.id)} />
              <span><b>{d.name}</b>{d.note}</span>
              <strong>{dollars(d.cents)}</strong>
            </label>
          ))}
        </fieldset>
      ) : (
        <fieldset className="gift">
          <legend>Amount</legend>
          <div className="presets">
            {payments.donationPresets.map((p) => (
              <button type="button" key={p} aria-pressed={cents === p * 100} onClick={() => { setAmount(String(p)); setError(''); }}>${p}</button>
            ))}
          </div>
          <label className="other">
            Or enter your own
            <span><i aria-hidden="true">$</i><input inputMode="decimal" autoComplete="off" value={amount} onChange={(e) => { setAmount(e.target.value); setError(''); }} aria-describedby={error ? 'pay-error' : undefined} /></span>
          </label>
        </fieldset>
      )}

      {error && <p id="pay-error" className="error" role="alert">{error}</p>}
      <button className="button wide" disabled={busy}>
        {busy ? 'Opening checkout…' : `${kind === 'dues' ? 'Pay' : 'Donate'}${cents ? ` ${dollars(cents)}` : ''}`}
      </button>
      <p className="fine">You will enter your card on Stripe’s secure page. We never see or store your card number.</p>
    </form>
  );
}
