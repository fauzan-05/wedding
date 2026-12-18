import "@fontsource/great-vibes/latin-400.css";
import {
  CalendarPlus,
  ChevronDown,
  MapPin,
  Flower2,
  Heart,
} from "lucide-react";
import Image from "next/image";
import { wedding as w, names, start } from "@/config/wedding";
import { format } from "@/lib/date";
import { calendarLink } from "@/lib/calendar";
import { Countdown, Reveal } from "@/components/Motion";
import Gallery from "@/components/Gallery";
import Envelope from "@/components/Envelope";
import DateReveal from "@/components/DateReveal";
import VenueMap from "@/components/VenueMap";
import "./invitation.css";

const address = w.venue.name + ", " + w.venue.address;
function Portrait() {
  return (
    <section className="sky" id="home">
      <Image
        {...w.hero}
        alt={w.hero.alt}
        fill
        preload
        sizes="(max-width:540px) 100vw,540px"
        className="object-cover object-[center_18%] grayscale"
      />
      <div className="signature">
        <p className="label">Our wedding</p>
        <h1 className="script">
          {w.partners[0].name}
          <br />
          &amp; {w.partners[1].name}
        </h1>
        <p className="display">{format(start, w.timeZone)}</p>
      </div>
      <a href="#day" aria-label="Scroll to save the date">
        <ChevronDown />
      </a>
    </section>
  );
}
function Schedule() {
  return (
    <section id="events" className="leaf">
      <p className="label">Join us</p>
      <h2 className="script">Event Timeline</h2>
      {w.events.map((event) => (
        <div className="schedule" key={event.start}>
          <time dateTime={event.start}>
            {format(event.start, w.timeZone, true).toUpperCase()}
            <small>{format(event.start, w.timeZone)}</small>
          </time>
          <Flower2 size={24} />
          <i>{event.name}</i>
        </div>
      ))}
      <Countdown start={start} />
      <a
        className="invitation-link"
        target="_blank"
        rel="noopener noreferrer"
        href={calendarLink(names + " | Wedding", start, address)}
      >
        <CalendarPlus size={15} />
        Add to calendar
      </a>
    </section>
  );
}
function Venue() {
  return (
    <section className="leaf" id="venue">
      <p className="label">Getting there</p>
      <h2 className="script">The Venue</h2>
      <h3>{w.venue.name}</h3>
      <address>{w.venue.address}</address>
      <VenueMap venue={w.venue} />
      <a
        className="invitation-link"
        target="_blank"
        rel="noopener noreferrer"
        href={w.venue.maps}
      >
        <MapPin size={15} />
        Open in Maps
      </a>
    </section>
  );
}
export default function Home() {
  return (
    <div className="album" id="album">
      <div className="stationery">
        <Envelope>
          <main className="inside">
            <Portrait />
            <section className="leaf floral" id="day">
              <p className="label">Mark your calendar</p>
              <h2 className="script">Save the Date</h2>
              <DateReveal date={start} zone={w.timeZone} />
            </section>
            <section className="leaf" id="invitation">
              <p lang="ar" dir="rtl">
                {w.invitation.opening}
              </p>
              <Reveal>
                <blockquote>{w.invitation.verse}</blockquote>
                <p className="label">{w.invitation.source}</p>
              </Reveal>
              <p>{w.invitation.message}</p>
            </section>
            <section className="leaf floral" id="gallery">
              <p className="label">Our memories</p>
              <h2 className="script">Little Moments</h2>
              <Gallery photos={w.gallery} />
            </section>
            <section className="leaf" id="couple">
              <p className="label">Together with our families</p>
              {w.partners.map((p, i) => (
                <Reveal key={p.name}>
                  {i === 1 && <Heart className="mx-auto mb-6" size={18} />}
                  <h2 className="script">{p.name}</h2>
                  <p className="label">{p.role}</p>
                </Reveal>
              ))}
              <p>
                {format(start, w.timeZone)}
                <br />
                {format(start, w.timeZone, true).toUpperCase()}
                <br />
                {address}
              </p>
            </section>
            {w.partners.some((partner) => partner.parents) && (
              <section className="leaf" id="families">
                <h2 className="script">Our Families</h2>
                {w.partners.map(({ name, role, parents }) =>
                  parents ? (
                    <Reveal key={name}>
                      <h3 className="label text-bronze">{role}&rsquo;s parents</h3>
                      <p className="display mt-3 text-[7cqw]">
                        {parents.father} <i className="text-bronze">&amp;</i>{" "}
                        {parents.mother}
                      </p>
                    </Reveal>
                  ) : null,
                )}
                <p className="mt-2 max-w-[72cqw] text-balance italic">
                  With joyful hearts, we invite you to celebrate the wedding of
                  our children, {names}.
                </p>
              </section>
            )}
            <Schedule />
            <Venue />
          </main>
          <footer className="closing">
            <h2 className="script">A Little Note</h2>
            <div className="note">
              <p>{w.thanks}</p>
              <p className="script">{names}</p>
            </div>
            <a href="#album" className="label inline-block p-4">
              Back to top
            </a>
          </footer>
        </Envelope>
      </div>
    </div>
  );
}
