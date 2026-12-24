import Link from "next/link";
import type { CSSProperties } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MapLink } from "@/components/MapLink";
import {
  ArrowRightIcon,
  DocumentIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/icons";
import { MAP_DIRECTIONS_URL, MAP_EMBED_URL } from "@/data/site";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata(
  "Contact Admissions | New Vibrant PU College, Moodubidire",
  "Call, WhatsApp or email New Vibrant PU College admissions, send an enquiry, find the campus on the map and plan a visit.",
);

export default function ContactPage() {
  return (
    <>
      <section id="top" data-dock="Talk to us">
        <div className="c-hero">
          <div className="c-hero-in">
            <div>
              <div className="crumb">
                <Link href="/">Home</Link> / Contact
              </div>
              <h1>Talk to our admissions team</h1>
              <p className="lead">Questions about courses, hostels or the scholarship exam? Reach us the way you prefer.</p>
              <div className="c-meta">
                <div>
                  <PinIcon />
                  <MapLink>Vidyapeetha Campus, Kallabettu, Moodubidire, Mangalore District, Karnataka – 574197</MapLink>
                </div>
                <div>
                  <DocumentIcon />
                  <span>College code SS0363</span>
                </div>
              </div>
            </div>
            <div className="c-actions">
              <a className="c-act" href="tel:+919108302269">
                <span className="ic">
                  <PhoneIcon />
                </span>
                <span>
                  <b>Call admissions</b>
                  <span>
                    <span className="nowrap">+91 91083 02269</span> · <span className="nowrap">+91 74116 49881</span>
                  </span>
                </span>
                <span className="arr">
                  <ArrowRightIcon />
                </span>
              </a>
              <a className="c-act wa" href="https://wa.me/917411417028">
                <span className="ic">
                  <WhatsAppIcon />
                </span>
                <span>
                  <b>WhatsApp us</b>
                  <span>+91 74114 17028</span>
                </span>
                <span className="arr">
                  <ArrowRightIcon />
                </span>
              </a>
              <a className="c-act" href="mailto:info@vibrantpucollege.com">
                <span className="ic">
                  <MailIcon />
                </span>
                <span>
                  <b>Email</b>
                  <span>info@vibrantpucollege.com</span>
                </span>
                <span className="arr">
                  <ArrowRightIcon />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="enquire" data-dock="Enquire">
        <div className="wrap">
          <div className="c-grid">
            <div className="card fcard rv">
              <EnquiryForm />
            </div>
            <div className="mapcard rv" style={{ "--d": ".1s" } as CSSProperties} id="map">
              <div className="fallback" />
              <div className="pin">
                <PinIcon />
              </div>
              <iframe
                title="Map to New Vibrant PU College"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={MAP_EMBED_URL}
              />
              <div className="map-over">
                <div>
                  <b>New Vibrant PU College</b>
                  <span>Kallabettu, Moodubidire 574197</span>
                </div>
                <a className="btn btn-sun" href={MAP_DIRECTIONS_URL}>
                  Get directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="visit" data-dock="Visit">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Visit the campus</h2>
              <p>See the classrooms, labs and hostels before you decide.</p>
            </div>
          </div>
          <div className="steps">
            <div className="step card rv">
              <b>Message us</b>
              <span>Tell us when you’d like to come.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <b>Talk to admissions</b>
              <span>We help you pick the right course.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <b>Tour &amp; counselling</b>
              <span>Meet faculty and see the hostels.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <b>Complete admission</b>
              <span>Formalities and hostel allotment.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="follow" data-dock="Follow">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Follow New Vibrant</h2>
            </div>
          </div>
          <div className="socials rv">
            <a href="https://www.instagram.com/vibrant_academy_vail">
              <InstagramIcon />
              Instagram
            </a>
            <a href="https://youtu.be/_DcmL-Ej5e8">
              <YouTubeIcon />
              YouTube
            </a>
            <a href="https://www.facebook.com/profile.php?id=100083067105526">
              <FacebookIcon />
              Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
