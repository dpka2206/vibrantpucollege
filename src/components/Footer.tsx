import Link from "next/link";
import { MapLink } from "./MapLink";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./icons";

export function Footer() {
  return (
    <footer>
      <div className="foot">
        <div>
          <div className="fb">
            <img src="/img/logo.png" alt="" />
            <b>
              New Vibrant
              <br />
              PU College
            </b>
          </div>
          <p>
            A unit of Vibrant Educational and Charitable Trust®.
            <br />
            <MapLink>Vidyapeetha Campus, Kallabettu, Moodubidire – 574197</MapLink>
          </p>
          <div className="soc">
            <a href="https://youtu.be/_DcmL-Ej5e8" aria-label="YouTube">
              <YouTubeIcon />
            </a>
            <a href="https://www.facebook.com/profile.php?id=100083067105526" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="https://www.instagram.com/vibrant_academy_vail" aria-label="Instagram">
              <InstagramIcon />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/achievements">Achievements</Link>
          <Link href="/academics">Academics</Link>
          <Link href="/campus-life">Campus life</Link>
          <Link href="/scholarship">Scholarship exam</Link>
        </div>
        <div>
          <h4>Admissions</h4>
          <Link href="/scholarship#register">Register for the exam</Link>
          <Link href="/academics#courses">Courses</Link>
          <Link href="/#faq">FAQs</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Reach us</h4>
          <a href="tel:+919108302269">+91 91083 02269</a>
          <a href="tel:+917411649881">+91 74116 49881</a>
          <a href="https://wa.me/917411417028">WhatsApp 74114 17028</a>
          <a href="mailto:info@vibrantpucollege.com">info@vibrantpucollege.com</a>
        </div>
      </div>
      <div className="legal-wrap">
        <div className="legal">
          <span className="craft">
            Crafted by <a href="https://editcomedia.com">EditCo Media</a>
          </span>
          <span>© 2026 New Vibrant PU College, Moodubidire. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
