import Link from 'next/link';
import { Upcoming } from '@/components/Upcoming';
import { events } from '@/content/events';
import { site } from '@/content/site';
import { expandEvents, today } from '@/lib/events';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>The right side <span>of Grounds.</span></h1>
          <p>We’re the College Republicans at UVA. Come meet the conservatives everyone told you weren’t here.</p>
          <div className="actions">
            <Link className="button" href="/pay">Join the club</Link>
            <Link className="button ghost" href="/calendar">Come to a meeting</Link>
          </div>
        </div>
        <img className="poster" src="/poster.webp" width={960} height={1200} fetchPriority="high"
          alt="Red campaign-style poster of Thomas Jefferson in front of the word Hoos" />
      </section>

      <div className="ticker">
        <p className="sr">{site.meeting}</p>
        <div aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <span key={i}>{site.meeting}</span>)}
        </div>
      </div>

      <section className="section coming">
        <h2>Coming up</h2>
        <div>
          <Upcoming events={expandEvents(events)} builtOn={today()} />
          <Link className="more" href="/calendar">See the full calendar</Link>
        </div>
      </section>

      <section className="section about">
        <h2>Less posting. <br />More showing up.</h2>
        <dl>
          <div><dt>Talk it out</dt><dd>Taxes, free speech, foreign policy. Bring an opinion and be ready to defend it.</dd></div>
          <div><dt>Work a race</dt><dd>Knock doors and make calls for Republican candidates in Charlottesville and across Virginia.</dd></div>
          <div><dt>Find your people</dt><dd>Speakers, socials and friends who will still be around after the election.</dd></div>
        </dl>
      </section>

      <section className="section join">
        <h2>Get in the room.</h2>
        <div>
          <p>Dues keep the lights on. Donations put more students on the trail.</p>
          <div className="actions">
            <Link className="button" href="/pay">Pay dues</Link>
            <Link className="button ghost" href="/pay#donate">Donate</Link>
          </div>
        </div>
      </section>
    </>
  );
}
