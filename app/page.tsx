import Link from 'next/link';
import { BumperSticker, MemberCard } from '@/components/Paper';
import { TearOff } from '@/components/TearOff';
import { events } from '@/content/events';
import { site } from '@/content/site';
import { expandEvents, today } from '@/lib/events';

export default function Home() {
  return (
    <>
      <section className="wall hero">
        <img className="poster" src="/poster.webp" width={960} height={1200} fetchPriority="high"
          alt="Red campaign-style poster of Thomas Jefferson in front of the word Hoos" />
        <div className="hero-copy">
          <h1 className="paint">The right side of Grounds</h1>
          <p>We’re the College Republicans at UVA. Come meet the conservatives everyone told you weren’t here.</p>
        </div>
        <div className="flyer">
          <h2>{site.meeting}</h2>
          <TearOff events={expandEvents(events)} builtOn={today()} />
        </div>
      </section>

      <section className="wall red coat">
        <h2 className="paint"><span>Less posting.</span> <span>More showing up.</span></h2>
        <div className="props">
          <div className="yard-sign">
            <div>
              <h3>Talk it out</h3>
              <p>Taxes, free speech, foreign policy. Bring an opinion and be ready to defend it.</p>
            </div>
          </div>
          <div className="door-hanger">
            <h3>Work a race</h3>
            <p>Knock doors and make calls for Republican candidates in Charlottesville and across Virginia.</p>
          </div>
          <div className="name-tag">
            <p className="hello">Hello</p>
            <h3>Find your people</h3>
            <p>Speakers, socials and friends who will still be around after the election.</p>
          </div>
        </div>
      </section>

      <section className="wall gold coat">
        <h2 className="paint">Get in the room</h2>
        <div className="give">
          <MemberCard href="/pay" action="Join the club" />
          <BumperSticker href="/pay#donate" action="Donate" />
        </div>
        <Link className="more" href="/calendar">See the full calendar</Link>
      </section>
    </>
  );
}
