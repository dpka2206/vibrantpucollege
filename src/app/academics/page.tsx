import Link from "next/link";
import type { CSSProperties } from "react";
import { AdmissionsCta } from "@/components/AdmissionsCta";
import { BookIcon, ClockIcon, PaperIcon } from "@/components/icons";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata(
  "Academics: Courses, Curriculum & Faculty | New Vibrant PU College",
  "Vistaara, Akanksha and Medical Excel programmes, PCMB and PCMC combinations, integrated curriculum and faculty.",
);

export default function AcademicsPage() {
  return (
    <>
      <section id="top" data-dock="Overview">
        <div className="phero">
          <div className="phero-in">
            <img src="/img/classroom.jpg" alt="" />
            <div className="crumb">
              <Link href="/">Home</Link> / Academics
            </div>
            <h1>PUC and entrance prep, in one plan</h1>
            <p>Three programmes, four combinations, nine departments.</p>
          </div>
        </div>
      </section>

      <section className="sec" id="courses" data-dock="Courses">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Courses &amp; combinations</h2>
            </div>
          </div>
          <div className="progs">
            <article className="prog card lift rv">
              <span className="stream">PCMB</span>
              <h3>Vistaara</h3>
              <div className="for">NEET + K-CET · 2 years</div>
              <div className="chips">
                <span>Daily coaching</span>
                <span>Weekly NEET tests</span>
                <span>Score improvement</span>
                <span>NCERT depth</span>
              </div>
            </article>
            <article className="prog card lift rv">
              <span className="stream">PCMC</span>
              <h3>Akanksha</h3>
              <div className="for">JEE Main &amp; Adv + K-CET · 2 years</div>
              <div className="chips">
                <span>IIT faculty</span>
                <span>JEE test series</span>
                <span>Guided problem solving</span>
              </div>
            </article>
            <article className="prog card lift rv feature">
              <span className="stream">Long term</span>
              <h3>Medical Excel</h3>
              <div className="for">NEET &amp; JEE repeaters</div>
              <div className="chips">
                <span>Daily practice sheets</span>
                <span>NTA papers</span>
                <span>All India tests</span>
              </div>
            </article>
          </div>
          <div className="combos">
            <div className="card rv">
              <b>PCMB</b>
              <span>Physics, Chemistry, Maths, Biology</span>
            </div>
            <div className="card rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <b>PCMC</b>
              <span>Physics, Chemistry, Maths, Computer Science</span>
            </div>
            <div className="card rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <b>Languages</b>
              <span>English with Kannada, Hindi or Sanskrit</span>
            </div>
            <div className="card rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <b>Also</b>
              <span>NATA &amp; NDA coaching</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="curriculum" data-dock="Curriculum">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>How the integrated curriculum works</h2>
            </div>
          </div>
          <div className="steps">
            <div className="step card rv">
              <b>Learn</b>
              <span>Each class teaches the PUC concept and the entrance angle together.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <b>Practise</b>
              <span>Guided study hours with faculty on hand to clear doubts.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <b>Test</b>
              <span>Weekly, monthly and All India test series with analysis.</span>
            </div>
            <div className="step card rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <b>Improve</b>
              <span>Mentoring and a score improvement programme.</span>
            </div>
          </div>
          <div className="why" style={{ marginTop: "16px" }}>
            <div className="card rv">
              <BookIcon />
              <b>One timetable</b>
              <span>No separate coaching centre</span>
            </div>
            <div className="card rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <ClockIcon />
              <b>Faculty 12+ hours</b>
              <span>On campus every day</span>
            </div>
            <div className="card rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <PaperIcon />
              <b>Beyond exams</b>
              <span>AI, Robotics, soft skills, values</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="faculty" data-dock="Faculty">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>V-Team: our faculty</h2>
              <p>70+ teachers across nine departments, led by faculty with up to 29 years’ experience.</p>
            </div>
          </div>
          <div className="depts">
            <div className="dept card lift rv">
              <b>Physics</b>
              <span className="n">16</span>
              <span>HOD: Mr. Vinayaka Shenoy B</span>
            </div>
            <div className="dept card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <b>Chemistry</b>
              <span className="n">15</span>
              <span>HOD: Mrs. Pavithra</span>
            </div>
            <div className="dept card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <b>Biology</b>
              <span className="n">12</span>
              <span>HOD: Mrs. Dhanashree Kudva</span>
            </div>
            <div className="dept card lift rv">
              <b>Mathematics</b>
              <span className="n">11</span>
              <span>HOD: Mr. Yogesh Shetty</span>
            </div>
            <div className="dept card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <b>English</b>
              <span className="n">6</span>
              <span>HOD: Mr. Harish Nambiar</span>
            </div>
            <div className="dept card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <b>Kannada</b>
              <span className="n">4</span>
              <span>HOD: Mr. Nithin P S</span>
            </div>
            <div className="dept card lift rv">
              <b>Computer Science</b>
              <span className="n">3</span>
              <span>HOD: Mrs. Shambhavi B N</span>
            </div>
            <div className="dept card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <b>Hindi</b>
              <span className="n">2</span>
              <span>HOD: Dr. V Rashmi Urs</span>
            </div>
            <div className="dept card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <b>Sanskrit</b>
              <span className="n">1</span>
              <span>Mr. Shreenidhi Abhyankar</span>
            </div>
          </div>
        </div>
      </section>
      <AdmissionsCta />
    </>
  );
}
