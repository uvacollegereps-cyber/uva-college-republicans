import Link from 'next/link';
import { Give } from '@/components/Give';
import { TearOff } from '@/components/TearOff';
import { events } from '@/content/events';
import { payments, site } from '@/content/site';
import { expandEvents, today } from '@/lib/events';

export default function Home() {
  return (
    <>
      <section className="hero">
        <img className="poster" src="/poster.webp" width={960} height={1200} fetchPriority="high"
          alt="Red campaign-style poster of Thomas Jefferson in front of the word Hoos" />
        <div className="hero-copy">
          <h1>The right side of Grounds</h1>
          <p>We’re the College Republicans at UVA. Come meet the conservatives everyone told you weren’t here.</p>
        </div>
      </section>

      <section className="flyer">
        <h2>{site.meeting}</h2>
        <TearOff events={expandEvents(events)} builtOn={today()} />
      </section>
      <p className="more"><Link href="/calendar">See the full calendar</Link></p>

      <section className="work">
        <div className="lawn">
          <h2>Less posting. <span>More showing up.</span></h2>
          <img src="/photos/white-house.webp" width={1800} height={1056} loading="lazy"
            alt="About twenty club members in suits and coats at the White House, with an American flag behind them" />
        </div>
        <div className="panels">
          <div>
            <img src="/photos/meeting.webp" width={1100} height={709} loading="lazy" alt="Students listening around a table at a club meeting" />
            <h3>Talk it out</h3>
            <p>Taxes, free speech, foreign policy. Bring an opinion and be ready to defend it.</p>
          </div>
          <div>
            <img src="/photos/campaign.webp" width={680} height={449} loading="lazy" alt="About thirty club members outdoors holding handmade campaign signs and Trump Vance 2024 signs" />
            <h3>Work a race</h3>
            <p>Knock doors and make calls for Republican candidates in Charlottesville and across Virginia.</p>
          </div>
          <div>
            <img src="/photos/black-tie.webp" width={1100} height={711} loading="lazy" alt="Four club members in formal wear between American flags" />
            <h3>Find your people</h3>
            <p>Speakers, socials and friends who will still be around after the election.</p>
          </div>
        </div>
      </section>

      <Give dues={payments.dues.link} donate={payments.donate.link} />
    </>
  );
}
