import Link from "next/link";
import type { CSSProperties } from "react";
import { AdmissionsCta } from "@/components/AdmissionsCta";
import { Counter } from "@/components/Counter";
import { CurriculumStory } from "@/components/CurriculumStory";
import { HeroVideo } from "@/components/HeroVideo";
import { Marquee } from "@/components/Marquee";
import { RegisterLink } from "@/components/RegisterLink";
import { ScrollQuote } from "@/components/ScrollQuote";
import { ArrowRightIcon, CheckIcon, PhoneIcon, PlayIcon, QuoteIcon, WhatsAppIcon } from "@/components/icons";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata(
  "New Vibrant PU College, Moodubidire | Integrated NEET, JEE & K-CET Coaching",
  "Residential science PU college in Kallabettu, Moodubidire with integrated NEET, JEE, K-CET and NATA coaching. Scholarship exam registrations open for 2027-28.",
);

export default function HomePage() {
  return (
    <>
      <section id="highlights" data-dock="Highlights">
        <div className="hero-shell">
          <div className="hero hv">
            <HeroVideo />
            <div className="hero-in">
              <div className="pre fade">New Vibrant PU College, Moodubidire</div>
              <h1>
                <span className="ln">
                  <span>Together we will</span>
                </span>
                <span className="ln">
                  <span>make a difference</span>
                </span>
              </h1>
              <p className="lead fade d1">A residential science PU college with NEET, JEE and K-CET coaching built into every day.</p>
              <div className="hero-cta fade d2">
                <RegisterLink className="btn btn-sun">Register for the scholarship exam</RegisterLink>
                <a className="btn btn-glass" href="https://youtu.be/_DcmL-Ej5e8" target="_blank" rel="noopener">
                  <PlayIcon />
                  Watch the campus film
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="stats">
          <div className="stats-in seven rv">
            <div>
              <Counter end={598} suffix="/600" />
              <span>Highest II PUC 2026 score</span>
            </div>
            <div>
              <Counter end={99.8} />
              <span>Top JEE Main 2026 percentile</span>
            </div>
            <div>
              <Counter end={99.97} />
              <span>Top NEET 2026 percentile</span>
            </div>
            <div>
              <Counter end={70} suffix="+" />
              <span>Faculty members</span>
            </div>
            <div>
              <Counter end={29} />
              <span>Years of teaching experience, our Principal</span>
            </div>
            <div>
              <Counter end={12} suffix="+" />
              <span>Hours a day with faculty on campus</span>
            </div>
            <div>
              <b>24×7</b>
              <span>CCTV on campus</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="leadership" data-dock="Leadership">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>The Board of Directors</h2>
              <p>Teachers first. Each director has taught NEET, JEE or AIIMS aspirants for over a decade.</p>
            </div>
          </div>
          <div className="board">
            <article className="member card lift rv">
              <div className="ph">
                <img src="/img/t_nayak.jpg" alt="Dr. S. N. Venkatesh Nayak" loading="lazy" />
              </div>
              <h3>Dr. S. N. Venkatesh Nayak</h3>
              <div className="deg">M.Sc., Ph.D.</div>
              <span className="role">President &amp; Principal</span>
            </article>
            <article className="member card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <div className="ph">
                <img src="/img/t_jha.jpg" alt="Mr. Subhash Kashyap Jha" loading="lazy" />
              </div>
              <h3>Mr. Subhash Kashyap Jha</h3>
              <div className="deg">M.Sc.</div>
              <span className="role">Secretary</span>
            </article>
            <article className="member card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <div className="ph">
                <img src="/img/t_gore.jpg" alt="Dr. Sharath Gore" loading="lazy" />
              </div>
              <h3>Dr. Sharath Gore</h3>
              <div className="deg">M.Sc., Ph.D.</div>
              <span className="role">Treasurer</span>
            </article>
            <article className="member card lift rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <div className="ph">
                <img src="/img/t_basha.jpg" alt="Mr. Shaik Mahaboob Basha" loading="lazy" />
              </div>
              <h3>Mr. Shaik Mahaboob Basha</h3>
              <div className="deg">M.Sc.</div>
              <span className="role">Trustee</span>
            </article>
            <article className="member card lift rv" style={{ "--d": "0.28s" } as CSSProperties}>
              <div className="ph">
                <img src="/img/t_urs.jpg" alt="Mr. Chandrashekara Raje Urs" loading="lazy" />
              </div>
              <h3>Mr. Chandrashekara Raje Urs</h3>
              <div className="deg">M.Sc.</div>
              <span className="role">Trustee</span>
            </article>
            <article className="member card lift rv" style={{ "--d": "0.35s" } as CSSProperties}>
              <div className="ph">
                <img src="/img/t_bedekar.jpg" alt="Mr. Yogesh P. Bedekar" loading="lazy" />
              </div>
              <h3>Mr. Yogesh P. Bedekar</h3>
              <div className="deg">M.Sc.</div>
              <span className="role">Trustee</span>
            </article>
          </div>

          <div className="principal" style={{ marginTop: "clamp(40px,5vw,64px)" }}>
            <figure className="rv">
              <img src="/img/principal.jpg" alt="Dr. S. N. Venkatesh Nayak at his desk" loading="lazy" />
              <figcaption>
                Dr. S. N. Venkatesh Nayak<span>Principal · Biology, 29 years</span>
              </figcaption>
            </figure>
            <div className="rv" style={{ "--d": ".1s" } as CSSProperties}>
              <h2 style={{ fontSize: "clamp(1.55rem,2.5vw,2.1rem)" }}>Principal’s message</h2>
              <ScrollQuote>“Every student deserves the opportunity to dream big and achieve greater heights.”</ScrollQuote>
              <p>
                New Vibrant was established to guide aspiring NEET, JEE, IIT and KCET students with quality education, expert guidance and
                unwavering support. We nurture students of every learning ability, build their confidence and help them reach their true
                potential.
              </p>
              <p>
                Beyond academics, motivational talks, human values, soft skills, AI and Robotics sessions and co-curricular activities
                prepare students for exams and for life.
              </p>
              <div className="pr-points">
                <div>
                  <b>Guided</b>study hours every day
                </div>
                <div>
                  <b>Mentoring</b>and counselling
                </div>
                <div>
                  <b>Score</b>improvement programme
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="curriculum" data-dock="Curriculum">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Integrated curriculum for NEET, JEE, K-CET &amp; NATA</h2>
              <p>PUC board syllabus and entrance coaching, taught together by the same faculty from the first week of I PUC.</p>
            </div>
            <Link className="more-link" href="/academics#courses">
              See courses
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="exam-row">
            <article className="exam card lift rv">
              <div className="tag">NEET</div>
              <div className="for">Medical entrance</div>
              <p>Vistaara (PCMB). NEET-pattern weekly tests, NCERT depth.</p>
            </article>
            <article className="exam card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <div className="tag">JEE</div>
              <div className="for">IIT · NIT entrance</div>
              <p>Akanksha (PCMC). JEE Main &amp; Advanced test series.</p>
            </article>
            <article className="exam card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <div className="tag">K-CET</div>
              <div className="for">Karnataka CET</div>
              <p>Covered in both streams. Rank 1 in Agriculture (Practical), 2026.</p>
            </article>
            <article className="exam card lift rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <div className="tag">NATA</div>
              <div className="for">Architecture &amp; NDA</div>
              <p>Special coaching alongside PUC.</p>
            </article>
          </div>
        </div>
        <CurriculumStory />
      </section>

      <section className="sec" id="scholarship" data-dock="Scholarship">
        <div className="wrap">
          <div className="sband rv">
            <div>
              <span className="flag">
                <i />
                Registrations open for 2027-28
              </span>
              <h2 style={{ marginTop: "14px" }}>Scholarship Exam</h2>
              <p>For Class 10 students. Score well and win a scholarship or fee concession for I PUC.</p>
              <div className="hero-cta">
                <Link className="btn btn-sun" href="/scholarship#register">
                  Register now
                </Link>
                <Link className="btn btn-glass" href="/scholarship">
                  Exam details
                </Link>
              </div>
            </div>
            <ul>
              <li>
                <CheckIcon />
                Scholarships &amp; fee concessions for top scorers
              </li>
              <li>
                <CheckIcon />
                Open to State, CBSE &amp; ICSE students
              </li>
              <li>
                <CheckIcon />
                Cash prizes for strong I &amp; II PUC results
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec alt" id="results" data-dock="Results">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>II PUC 2026 state rank holders</h2>
              <p>Five of our students are in the state top 10.</p>
            </div>
            <Link className="more-link" href="/achievements">
              All results
              <ArrowRightIcon />
            </Link>
          </div>
          <div className="ranks">
            <article className="rank card lift rv">
              <div className="im">
                <img src="/img/r_dhanush.jpg" alt="Dhanush Gutti" loading="lazy" />
              </div>
              <div className="badge">
                2nd State Rank<small>598 / 600</small>
              </div>
              <h3>Dhanush Gutti</h3>
            </article>
            <article className="rank card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <div className="im">
                <img src="/img/r_saraswathi.jpg" alt="Saraswathi M S" loading="lazy" />
              </div>
              <div className="badge">
                5th Rank<small>595 / 600</small>
              </div>
              <h3>Saraswathi M S</h3>
            </article>
            <article className="rank card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <div className="im">
                <img src="/img/r_ravitej.jpg" alt="Ravitej S" loading="lazy" />
              </div>
              <div className="badge">
                6th Rank<small>594 / 600</small>
              </div>
              <h3>Ravitej S</h3>
            </article>
            <article className="rank card lift rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <div className="im">
                <img src="/img/r_tasneem.jpg" alt="Tasneem S M" loading="lazy" />
              </div>
              <div className="badge">
                8th Rank<small>592 / 600</small>
              </div>
              <h3>Tasneem S M</h3>
            </article>
            <article className="rank card lift rv" style={{ "--d": "0.28s" } as CSSProperties}>
              <div className="im">
                <img src="/img/r_kishan.jpg" alt="Kishan S Mathad" loading="lazy" />
              </div>
              <div className="badge">
                10th Rank<small>590 / 600</small>
              </div>
              <h3>Kishan S Mathad</h3>
            </article>
          </div>
        </div>
      </section>

      <section className="sec" id="explore" data-dock="Explore">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Explore New Vibrant</h2>
            </div>
          </div>
          <div className="tiles">
            <Link className="tile rv" href="/campus-life">
              <img src="/img/hostel.jpg" alt="" loading="lazy" />
              <div>
                <span>
                  <b>Campus &amp; hostels</b>
                  <small>Labs, hostels, safety</small>
                </span>
                <span className="go">
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
            <Link className="tile rv" style={{ "--d": "0.07s" } as CSSProperties} href="/academics">
              <img src="/img/classroom.jpg" alt="" loading="lazy" />
              <div>
                <span>
                  <b>Courses &amp; faculty</b>
                  <small>PCMB, PCMC, Medical Excel</small>
                </span>
                <span className="go">
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
            <Link className="tile rv" style={{ "--d": "0.14s" } as CSSProperties} href="/campus-life#events">
              <img src="/img/ev_cultural.jpg" alt="" loading="lazy" />
              <div>
                <span>
                  <b>Events &amp; life</b>
                  <small>Vibrant Day, sports, festivals</small>
                </span>
                <span className="go">
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec" id="life" data-dock="Campus life" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Life at New Vibrant</h2>
              <p>Festivals, sports, labs and the moments in between.</p>
            </div>
            <Link className="more-link" href="/campus-life#events">
              See campus life
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        <Marquee duration="60s">
          <figure className="mq-photo">
            <img src="/img/ev_cultural.jpg" alt="Vibrant Day" loading="lazy" />
            <span>Vibrant Day</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_sports.jpg" alt="Sports Day" loading="lazy" />
            <span>Sports Day</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_yoga.jpg" alt="Yoga Day" loading="lazy" />
            <span>Yoga Day</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_ranks.jpg" alt="State rank holders" loading="lazy" />
            <span>State rank holders</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_career.jpg" alt="Career guidance" loading="lazy" />
            <span>Career guidance</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_independence.jpg" alt="Independence Day" loading="lazy" />
            <span>Independence Day</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_rajyotsava.jpg" alt="Kannada Rajyotsava" loading="lazy" />
            <span>Kannada Rajyotsava</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_environment.jpg" alt="Environment Day" loading="lazy" />
            <span>Environment Day</span>
          </figure>
        </Marquee>
        <div className="mq-gap" />
        <Marquee duration="70s">
          <figure className="mq-photo">
            <img src="/img/ev_environment.jpg" alt="Environment Day" loading="lazy" />
            <span>Environment Day</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_orientation.jpg" alt="Orientation" loading="lazy" />
            <span>Orientation</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_hindi.jpg" alt="Hindi Divas" loading="lazy" />
            <span>Hindi Divas</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_dance.jpg" alt="Cultural evening" loading="lazy" />
            <span>Cultural evening</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_meditation.jpg" alt="Meditation session" loading="lazy" />
            <span>Meditation session</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/lab1.jpg" alt="Physics lab" loading="lazy" />
            <span>Physics lab</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/lab3.jpg" alt="Biology lab" loading="lazy" />
            <span>Biology lab</span>
          </figure>
          <figure className="mq-photo">
            <img src="/img/ev_goal.jpg" alt="Goal setting" loading="lazy" />
            <span>Goal setting</span>
          </figure>
        </Marquee>
      </section>

      <section className="sec alt" id="testimonials" data-dock="Testimonials">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>What students and parents say</h2>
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

      <section className="sec" id="partners" data-dock="Partners">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Our academic partners</h2>
            </div>
          </div>
          <div className="partners">
            <article className="partner card lift rv">
              <div className="im">
                <img src="/img/pt_cnm.jpg" alt="CNM Vibrant PU College building" loading="lazy" />
              </div>
              <div className="t">
                <b>CNM Vibrant PU College</b>
                <span>Mysore</span>
              </div>
            </article>
            <article className="partner card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <div className="im">
                <img src="/img/pt_aurobindo.jpg" alt="Sri Aurobindo PU College campus" loading="lazy" />
              </div>
              <div className="t">
                <b>Sri Aurobindo PU College</b>
                <span>Shivamogga</span>
              </div>
            </article>
            <article className="partner card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <div className="im">
                <img src="/img/pt_sapient.jpg" alt="Sapient PU College building" loading="lazy" />
              </div>
              <div className="t">
                <b>Sapient PU College</b>
                <span>Mysore</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec alt" id="faq" data-dock="FAQs">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Questions parents ask</h2>
            </div>
          </div>
          <div className="faq-grid">
            <div className="faq-side rv">
              <div className="helpcard">
                <img src="/img/classroom.jpg" alt="" loading="lazy" />
                <div className="in">
                  <b>Still have a question?</b>
                  <p>Talk to our admissions team. We usually reply within the day.</p>
                  <div className="row">
                    <a className="btn btn-sun" href="https://wa.me/917411417028">
                      <WhatsAppIcon />
                      Chat with admissions
                    </a>
                    <a className="btn btn-glass" href="tel:+919108302269">
                      <PhoneIcon />
                      Call
                    </a>
                  </div>
                  <span className="tiny">
                    <span className="nowrap">+91 91083 02269</span> · <span className="nowrap">+91 74116 49881</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="faq rv" style={{ "--d": ".1s" } as CSSProperties}>
              <div className="qa">
                <details name="faq">
                  <summary>Who can write the scholarship exam?</summary>
                  <p>
                    Students currently in Class 10 under the Karnataka State board, CBSE or ICSE. Register on the scholarship exam page or
                    call the admissions desk.
                  </p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>What is the difference between Vistaara and Akanksha?</summary>
                  <p>
                    Vistaara is a 2-year integrated NEET and K-CET path for PCMB students. Akanksha is a 2-year integrated JEE (IIT) and
                    K-CET path, usually for PCMC students.
                  </p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>When does competitive exam coaching start?</summary>
                  <p>On day one. Coaching runs inside the PUC timetable, not later in the year.</p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>Is a hostel available?</summary>
                  <p>
                    Yes. Separate boys’ and girls’ hostels inside the campus have wardens, food, laundry, 24×7 hot water and a doctor on
                    call.
                  </p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>How do admissions work?</summary>
                  <p>
                    Share the student’s details by form or WhatsApp, talk to admissions about the right course, visit for counselling, then
                    complete formalities and hostel allotment if needed.
                  </p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>How will parents stay updated?</summary>
                  <p>Through regular progress reports, attendance and test updates, parent-teacher meetings and counselling.</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div style={{ height: "clamp(48px,6vw,84px)" }} />
      <AdmissionsCta />
    </>
  );
}
