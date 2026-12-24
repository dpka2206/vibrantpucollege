import Link from "next/link";
import type { CSSProperties } from "react";
import { RegisterLink } from "@/components/RegisterLink";
import { ScholarshipForm } from "@/components/ScholarshipForm";
import { Tabs } from "@/components/Tabs";
import { DetailList, FactList } from "@/components/DetailLists";
import { CalendarIcon, CheckIcon, DocumentIcon, PhoneIcon, PinOutlineIcon, ScreenIcon, WhatsAppIcon } from "@/components/icons";
import { FACTS, CENTRES, DATES } from "@/data/scholarship";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata(
  "Scholarship Exam 2027-28 | New Vibrant PU College",
  "Register for the Vibrant scholarship exam for Class 10 students: exam details, centres, dates and online registration.",
);

export default function ScholarshipPage() {
  return (
    <>
      <section id="top" data-dock="Overview">
        <div className="phero">
          <div className="phero-in">
            <img src="/img/ev_award.jpg" alt="" />
            <div className="crumb">
              <Link href="/">Home</Link> / Scholarship exam
            </div>
            <h1>Vibrant Scholarship Exam 2027-28</h1>
            <p>For Class 10 students. Win a scholarship or fee concession for I PUC.</p>
          </div>
        </div>
      </section>

      <section className="sec" id="exam" data-dock="Exam details">
        <div className="wrap">
          <div className="ticket rv">
            <div className="t-main">
              <span className="flag">
                <i />
                Registrations open for 2027-28
              </span>
              <h2>Scholarship Exams</h2>
              <p className="sub">Everything you need to know, in one place.</p>
              <Tabs
                label="Scholarship exam information"
                listClassName="t-tabs"
                paneClassName="t-pane"
                tabs={[
                  {
                    id: "details",
                    label: (
                      <>
                        <DocumentIcon />
                        Exam details
                      </>
                    ),
                    content: (
                      <>
                        <h3>About the exam</h3>
                        <FactList items={FACTS} />
                      </>
                    ),
                  },
                  {
                    id: "centres",
                    label: (
                      <>
                        <PinOutlineIcon />
                        Exam centres
                      </>
                    ),
                    content: (
                      <>
                        <h3>Where you can write the exam</h3>
                        <DetailList className="centres" items={CENTRES} />
                      </>
                    ),
                  },
                  {
                    id: "dates",
                    label: (
                      <>
                        <CalendarIcon />
                        Important dates
                      </>
                    ),
                    content: (
                      <>
                        <h3>Dates to keep in mind</h3>
                        <DetailList className="dates" items={DATES} />
                      </>
                    ),
                  },
                  {
                    id: "registration",
                    label: (
                      <>
                        <ScreenIcon />
                        Online registration
                      </>
                    ),
                    content: (
                      <>
                        <div className="reg-cta">
                          <h3>Online registration</h3>
                          <p>Takes about a minute. You’ll need the student’s name, a parent’s mobile number and the Class 10 board.</p>
                          <RegisterLink className="btn btn-navy">Open the registration form</RegisterLink>
                        </div>
                      </>
                    ),
                  },
                ]}
              />
            </div>
            <aside className="t-stub" aria-label="Scholarship benefits">
              <div>
                <div className="stub-label">Who can apply</div>
                <div className="stub-big">Class 10</div>
                <div className="stub-label">State, CBSE &amp; ICSE students</div>
              </div>
              <ul className="stub-list">
                <li>
                  <CheckIcon />
                  Scholarships and fee concessions for top scorers and SSLC toppers
                </li>
                <li>
                  <CheckIcon />
                  Cash prizes for strong I &amp; II PUC results
                </li>
                <li>
                  <CheckIcon />
                  Priority admission and counselling
                </li>
              </ul>
              <RegisterLink className="btn btn-sun">Register now</RegisterLink>
            </aside>
          </div>
        </div>
      </section>

      <section className="sec alt" id="register" data-dock="Register">
        <div className="wrap">
          <div className="regwrap">
            <div className="rv">
              <h2>Register for the scholarship exam</h2>
              <p style={{ color: "var(--muted)", marginTop: "10px" }}>Free to register. About a minute to fill.</p>
              <ol className="next">
                <li>
                  <b>Fill the form</b>
                  <span>Basic details only. No documents needed now.</span>
                </li>
                <li>
                  <b>Send it on WhatsApp</b>
                  <span>Your details go straight to our admissions desk.</span>
                </li>
                <li>
                  <b>Get your exam slot</b>
                  <span>We confirm the centre and date with you by phone.</span>
                </li>
              </ol>
            </div>
            <div className="card fcard rv" style={{ "--d": ".1s" } as CSSProperties}>
              <ScholarshipForm />
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="how" data-dock="How it works">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>How it works</h2>
            </div>
          </div>
          <div className="steps">
            <div className="step card rv">
              <b>Register</b>
              <span>Fill the form above or message us on WhatsApp.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <b>Write the exam</b>
              <span>At your chosen centre on the exam date.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <b>See your result</b>
              <span>Scholarship slab based on your score.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <b>Join I PUC</b>
              <span>Counselling, admission and hostel allotment.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="faq" data-dock="FAQs">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Scholarship questions</h2>
            </div>
          </div>
          <div className="faq-grid">
            <div className="faq-side rv">
              <div className="helpcard">
                <img src="/img/classroom.jpg" alt="" loading="lazy" />
                <div className="in">
                  <b>Need help registering?</b>
                  <p>Call or message us and we’ll register you over the phone.</p>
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
                  <summary>Who can write the exam?</summary>
                  <p>Students currently in Class 10 under the Karnataka State board, CBSE or ICSE.</p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>What can I win?</summary>
                  <p>Scholarships and fee concessions for I PUC based on your score, with extra recognition for SSLC toppers.</p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>When are the exam and results?</summary>
                  <p>Dates will be announced here soon. Register now and we’ll inform you.</p>
                </details>
              </div>
              <div className="qa">
                <details name="faq">
                  <summary>Which programmes does the scholarship apply to?</summary>
                  <p>Vistaara (PCMB, NEET + K-CET) and Akanksha (PCMC, JEE + K-CET).</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
