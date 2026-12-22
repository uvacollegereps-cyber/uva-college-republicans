import Link from 'next/link';
import { Serpentine } from '@/components/Serpentine';
import { events } from '@/content/events';
import { expandEvents, formatDate, formatTime, today } from '@/lib/events';

export const revalidate = 3600; // keeps "coming up" current

export default function Home() {
  const now = today();
  const upcoming = expandEvents(events).filter((e) => e.date >= now).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>The right side of Grounds.</h1>
          <p>We’re the College Republicans at UVA. Come meet the conservatives everyone told you weren’t here.</p>
          <div className="actions">
            <Link className="button" href="/pay">Join the club</Link>
            <Link className="button ghost" href="/calendar">See what’s coming up</Link>
          </div>
        </div>
        <Serpentine />
      </section>

      <section className="section coming">
        <h2>Coming up</h2>
        {upcoming.length ? (
          <ol>
            {upcoming.map((e) => (
              <li key={e.id}>
                <time dateTime={e.date}>{formatDate(e.date, { month: 'short', day: 'numeric' })}</time>
                <div>
                  <h3>{e.title}{e.example && <small className="tag">Example</small>}</h3>
                  <p>{formatDate(e.date, { weekday: 'long' })} at {formatTime(e.start)}, {e.location}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p>The next events are being planned. Check back soon.</p>
        )}
        <Link className="more" href="/calendar">Full calendar</Link>
      </section>

      <section className="section about">
        <h2>Less posting. More showing up.</h2>
        <dl>
          <div><dt>Talk it out</dt><dd>Taxes, free speech, foreign policy. Bring an opinion and be ready to defend it.</dd></div>
          <div><dt>Work a race</dt><dd>Knock doors and make calls for Republican candidates in Charlottesville and across Virginia.</dd></div>
          <div><dt>Find your people</dt><dd>Speakers, socials and friends who will still be around after the election.</dd></div>
        </dl>
      </section>

      <section className="join">
        <h2>Get in the room.</h2>
        <p>Dues keep the lights on. Donations put more students on the trail.</p>
        <div className="actions">
          <Link className="button" href="/pay">Pay dues</Link>
          <Link className="button ghost" href="/pay?type=donate">Donate</Link>
        </div>
      </section>
    </>
  );
}
