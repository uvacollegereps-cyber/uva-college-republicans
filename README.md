# UVA College Republicans website

Home, calendar, and a dues and donations page. Built with Next.js and Stripe Checkout.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000. `npm test` and `npm run typecheck` check your changes.

## Update it

- Events: `content/events.ts`
- Dues amounts, donation presets, email and Instagram: `content/site.ts`
- Home page wording: `app/page.tsx`

## How money reaches the bank

Card payment → Stripe → automatic payout to the club's Bank of America account, minus Stripe's fee.
The bank account is linked in the Stripe Dashboard. Never put bank numbers in this code.

1. Create a Stripe account in the club's name, not a student's personal one.
2. In the Dashboard, add the Bank of America routing and account numbers as the payout account.
3. Copy the **test** secret key into `.env.local` as `STRIPE_SECRET_KEY`.
4. Make a test payment with card `4242 4242 4242 4242`, any future date, any CVC.
5. Turn on customer emails for successful payments in Stripe settings. The site promises a receipt.
6. When it all works, add the live key to the hosting provider's environment variables.

Payments, names, addresses and computing IDs for dues are in the Stripe Dashboard.
The site has no database.

## Before launch

- [ ] Replace the example events and remove `example: true`
- [ ] Set real dues in `content/site.ts`, then set `duesConfirmed: true` (live dues are blocked until then)
- [ ] Add the club's email and Instagram
- [ ] Check the home page copy matches what the club does
- [ ] Ask the University which independence disclaimer student organizations must use, and update the footer
- [ ] Confirm whether the club must register or report as a political committee. If so, the donation form
      may need employer, occupation, eligibility statements, contribution limits and a "paid for by" line
- [ ] Set `SITE_URL` to the real address on the host
- [ ] Make one small live payment and confirm it reaches the bank

## Deploy

Any host that runs Next.js works. On Vercel, import the GitHub repository and set `STRIPE_SECRET_KEY`
and `SITE_URL`. Check that the plan you choose allows sites that collect payments.
