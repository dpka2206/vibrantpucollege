import Link from "next/link";
import type { CSSProperties } from "react";
import { AdmissionsCta } from "@/components/AdmissionsCta";
import { Marquee } from "@/components/Marquee";
import {
  BoltIcon,
  BookIcon,
  ClockIcon,
  DropIcon,
  HouseIcon,
  PaperIcon,
  PeopleIcon,
  QuoteIcon,
  ShieldIcon,
  SunIcon,
} from "@/components/icons";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata(
  "Campus Life, Hostels & Facilities | New Vibrant PU College",
  "Hostels, labs, safety, green campus and events at New Vibrant PU College, Moodubidire.",
);

export default function CampusLifePage() {
  return (
    <>
      <section id="top" data-dock="Overview">
        <div className="phero">
          <div className="phero-in">
            <img src="/img/aerial.jpg" alt="" />
            <div className="crumb">
              <Link href="/">Home</Link> / Campus life
            </div>
            <h1>A green, safe campus to grow in</h1>
            <p>Hostels, labs and life at Vidyapeetha Campus, Kallabettu.</p>
          </div>
        </div>
      </section>

      <section className="sec" id="why" data-dock="Why Vibrant">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Why parents choose New Vibrant</h2>
            </div>
          </div>
          <div className="why">
            <div className="card lift rv">
              <BookIcon />
              <b>One timetable</b>
              <span>PUC + entrance from day one</span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <ClockIcon />
              <b>Guided study hours</b>
              <span>Doubts cleared on the spot</span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <PaperIcon />
              <b>Weekly tests</b>
              <span>All India test series</span>
            </div>
            <div className="card lift rv">
              <PeopleIcon />
              <b>Faculty 12+ hours</b>
              <span>On campus every day</span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <HouseIcon />
              <b>Hostels on campus</b>
              <span>Separate boys’ &amp; girls’</span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <ShieldIcon />
              <b>Safe &amp; monitored</b>
              <span>24×7 CCTV, ex-military security</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="facilities" data-dock="Facilities">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Facilities</h2>
            </div>
          </div>
          <div className="facil">
            <figure className="card rv">
              <div className="im">
                <img src="/img/lab2.jpg" alt="Students in the chemistry lab" loading="lazy" />
              </div>
              <figcaption>
                <b>Laboratories</b>
                <span>Physics, Chemistry, Biology, CS</span>
              </figcaption>
            </figure>
            <figure className="card rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <div className="im">
                <img src="/img/hostel.jpg" alt="Hostel building" loading="lazy" />
              </div>
              <figcaption>
                <b>Homely hostels</b>
                <span>Meals, laundry, 24×7 hot water</span>
              </figcaption>
            </figure>
            <figure className="card rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <div className="im">
                <img src="/img/safety.jpg" alt="Fire safety drill" loading="lazy" />
              </div>
              <figcaption>
                <b>Safety first</b>
                <span>Drills, CCTV, on-campus doctors</span>
              </figcaption>
            </figure>
          </div>
          <div className="green">
            <div className="card rv">
              <SunIcon />
              Solar-powered campus
            </div>
            <div className="card rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <DropIcon />
              Sewage treatment &amp; reuse
            </div>
            <div className="card rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <BoltIcon />
              EV charging station
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="events" data-dock="Events">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Events &amp; campus life</h2>
            </div>
          </div>
          <div className="gallery">
            <figure className="rv big">
              <img src="/img/ev_cultural.jpg" alt="Students performing at Vibrant Day" loading="lazy" />
              <figcaption>Vibrant Day</figcaption>
            </figure>
            <figure className="rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <img src="/img/ev_sports.jpg" alt="Students racing on the ground" loading="lazy" />
              <figcaption>Sports Day</figcaption>
            </figure>
            <figure className="rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <img src="/img/ev_yoga.jpg" alt="Yoga session in the hall" loading="lazy" />
              <figcaption>Yoga Day</figcaption>
            </figure>
            <figure className="rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <img src="/img/ev_ranks.jpg" alt="Rank holders felicitated" loading="lazy" />
              <figcaption>State rank holders</figcaption>
            </figure>
            <figure className="rv">
              <img src="/img/ev_career.jpg" alt="Career guidance session" loading="lazy" />
              <figcaption>Career guidance</figcaption>
            </figure>
            <figure className="rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <img src="/img/ev_independence.jpg" alt="Independence Day assembly" loading="lazy" />
              <figcaption>Independence Day</figcaption>
            </figure>
            <figure className="rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <img src="/img/ev_rajyotsava.jpg" alt="Kannada Rajyotsava" loading="lazy" />
              <figcaption>Kannada Rajyotsava</figcaption>
            </figure>
            <figure className="rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <img src="/img/ev_environment.jpg" alt="Planting saplings" loading="lazy" />
              <figcaption>Environment Day</figcaption>
            </figure>
            <figure className="rv">
              <img src="/img/ev_orientation.jpg" alt="Lamp lighting at orientation" loading="lazy" />
              <figcaption>Orientation</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sec alt" id="voices" data-dock="Testimonials">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Life here, in their words</h2>
            </div>
          </div>
        </div>
        <Marquee duration="42s">
          <blockquote className="quote card">
            <QuoteIcon />
            <p>
              Vibrant Academy wasn’t just a coaching institute for me; it was my ladder to success in the competitive world of JEE exams.
            </p>
            <small>
              <cite>Pranathi Dongre</cite>Student
            </small>
          </blockquote>
          <blockquote className="quote card">
            <QuoteIcon />
            <p>The hostel care and daily study hours gave us peace of mind.</p>
            <small>
              <cite>Parent, Vistaara</cite>Moodbidri
            </small>
          </blockquote>
          <blockquote className="quote card">
            <QuoteIcon />
            <p>Weekly tests and clear communication helped us track progress.</p>
            <small>
              <cite>Parent, Akanksha</cite>Mangalore
            </small>
          </blockquote>
          <blockquote className="quote card">
            <QuoteIcon />
            <p>Safety, discipline, and results mattered most to us.</p>
            <small>
              <cite>Parent of a board ranker</cite>Dakshina Kannada
            </small>
          </blockquote>
          <blockquote className="quote card">
            <QuoteIcon />
            <p>
              Vibrant Academy wasn’t just a coaching institute for me; it was my ladder to success in the competitive world of JEE exams.
            </p>
            <small>
              <cite>Pranathi Dongre</cite>Student
            </small>
          </blockquote>
          <blockquote className="quote card">
            <QuoteIcon />
            <p>The hostel care and daily study hours gave us peace of mind.</p>
            <small>
              <cite>Parent, Vistaara</cite>Moodbidri
            </small>
          </blockquote>
          <blockquote className="quote card">
            <QuoteIcon />
            <p>Weekly tests and clear communication helped us track progress.</p>
            <small>
              <cite>Parent, Akanksha</cite>Mangalore
            </small>
          </blockquote>
          <blockquote className="quote card">
            <QuoteIcon />
            <p>Safety, discipline, and results mattered most to us.</p>
            <small>
              <cite>Parent of a board ranker</cite>Dakshina Kannada
            </small>
          </blockquote>
        </Marquee>
      </section>
      <div style={{ height: "clamp(48px,6vw,84px)" }} />
      <AdmissionsCta />
    </>
  );
}
