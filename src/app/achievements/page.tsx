import Link from "next/link";
import type { CSSProperties } from "react";
import { AdmissionsCta } from "@/components/AdmissionsCta";
import { Counter } from "@/components/Counter";
import { Tabs } from "@/components/Tabs";
import { StarIcon, TrophyIcon } from "@/components/icons";
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata(
  "Achievements & Results 2026 | New Vibrant PU College",
  "II PUC 2026 state ranks, NEET, JEE and K-CET results, IIT and NIT toppers, and awards.",
);

export default function AchievementsPage() {
  return (
    <>
      <section id="top" data-dock="Overview">
        <div className="phero">
          <div className="phero-in">
            <img src="/img/ev_ranks.jpg" alt="" />
            <div className="crumb">
              <Link href="/">Home</Link> / Achievements
            </div>
            <h1>Results that speak for our students</h1>
            <p>II PUC 2026: 100% pass, 6 state ranks, NEET 99.97 percentile, KCET Rank 1.</p>
          </div>
        </div>
        <div className="stats">
          <div className="stats-in rv">
            <div>
              <Counter end={100} suffix="%" />
              <span>II PUC pass result</span>
            </div>
            <div>
              <Counter end={6} />
              <span>State ranks</span>
            </div>
            <div>
              <Counter end={18} />
              <span>JEE Main 95+ percentile</span>
            </div>
            <div>
              <Counter end={95} />
              <span>JEE Advanced AIR (category)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="results" data-dock="Results 2026">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Results 2026</h2>
            </div>
          </div>
          <Tabs
            label="Result type"
            listClassName="tabs-pill"
            paneClassName="res-pane"
            tabs={[
              {
                id: "puc",
                label: <>II PUC Board</>,
                content: (
                  <>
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
                    <div className="puc-sum">
                      <div>
                        <b>613</b>
                        <span>Appeared</span>
                      </div>
                      <div>
                        <b>388</b>
                        <span>Distinctions</span>
                      </div>
                      <div>
                        <b>219</b>
                        <span>First class</span>
                      </div>
                      <div>
                        <b>06</b>
                        <span>State ranks</span>
                      </div>
                      <div>
                        <b>100%</b>
                        <span>Pass result</span>
                      </div>
                    </div>
                  </>
                ),
              },
              {
                id: "neet",
                label: <>NEET</>,
                content: (
                  <>
                    <div className="stars">
                      <div className="star card">
                        <img src="/img/n_akshay.jpg" alt="" loading="lazy" />
                        <div>
                          <b>Akshay D</b>
                          <span className="score">672</span>
                          <span>99.97 percentile</span>
                        </div>
                      </div>
                      <div className="star card">
                        <img src="/img/n_shamith.jpg" alt="" loading="lazy" />
                        <div>
                          <b>Shamith P Gowda</b>
                          <span className="score">632</span>
                          <span>99.83 percentile</span>
                        </div>
                      </div>
                      <div className="star card">
                        <img src="/img/n_preetham.jpg" alt="" loading="lazy" />
                        <div>
                          <b>Preetham H M</b>
                          <span className="score">615</span>
                          <span>99.69 percentile</span>
                        </div>
                      </div>
                      <div className="star card">
                        <img src="/img/n_vinay.jpg" alt="" loading="lazy" />
                        <div>
                          <b>B Vinay</b>
                          <span className="score">602</span>
                          <span>99.52 percentile</span>
                        </div>
                      </div>
                    </div>
                    <ul className="tlist">
                      <li className="card">
                        Manvith Padmashali <em>99.26</em>
                      </li>
                      <li className="card">
                        Shobitha K C <em>99.18</em>
                      </li>
                      <li className="card">
                        Harshitha C <em>98.59</em>
                      </li>
                      <li className="card">
                        Kishan S Mathad <em>98.53</em>
                      </li>
                      <li className="card">
                        Mithun K P <em>98.48</em>
                      </li>
                      <li className="card">
                        Shreyas U Shanubhog <em>98.45</em>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                id: "jee",
                label: <>JEE Main &amp; Advanced</>,
                content: (
                  <>
                    <div className="stars">
                      <div className="star card">
                        <img src="/img/j_aditya.jpg" alt="" loading="lazy" />
                        <div>
                          <b>Aditya Anil Kenchannavar</b>
                          <span className="score">99.80</span>
                          <span>JEE Main · Adv. AIR 1803</span>
                        </div>
                      </div>
                      <div className="star card">
                        <img src="/img/j_dhanush.jpg" alt="" loading="lazy" />
                        <div>
                          <b>Dhanush Gutti</b>
                          <span className="score">AIR 95</span>
                          <span>JEE Advanced (category)</span>
                        </div>
                      </div>
                      <div className="star card">
                        <div>
                          <b>Prakruthi Shridhar</b>
                          <span className="score">AIR 1814</span>
                          <span>JEE Advanced</span>
                        </div>
                      </div>
                      <div className="star card">
                        <div>
                          <b>Gowtham A N</b>
                          <span className="score">AIR 3125</span>
                          <span>JEE Advanced</span>
                        </div>
                      </div>
                    </div>
                    <div className="bands">
                      <div className="card">
                        <b>6</b>
                        <span>at 98+ percentile</span>
                      </div>
                      <div className="card">
                        <b>18</b>
                        <span>at 95+ percentile</span>
                      </div>
                      <div className="card">
                        <b>32</b>
                        <span>at 93+ percentile</span>
                      </div>
                      <div className="card">
                        <b>32</b>
                        <span>at 90+ percentile</span>
                      </div>
                    </div>
                  </>
                ),
              },
              {
                id: "kcet",
                label: <>K-CET</>,
                content: (
                  <>
                    <div className="stars">
                      <div className="star card">
                        <img src="/img/k_pavan.jpg" alt="" loading="lazy" />
                        <div>
                          <b>Pavan Gowda T K</b>
                          <span className="score">Rank 1</span>
                          <span>Agriculture &amp; Food Science (Practical)</span>
                        </div>
                      </div>
                    </div>
                    <ul className="tlist">
                      <li className="card">
                        Manvith S Padmashali <em>Rank 347</em>
                      </li>
                      <li className="card">
                        Bharadwaj P U <em>Rank 681</em>
                      </li>
                      <li className="card">
                        Anusha Omana <em>Rank 835</em>
                      </li>
                      <li className="card">
                        Ravitej S <em>Rank 851</em>
                      </li>
                      <li className="card">
                        Tejas D M <em>Rank 879</em>
                      </li>
                      <li className="card">
                        Shree Navaneetha <em>Rank 887</em>
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="sec alt" id="stars" data-dock="IITs &amp; NITs">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Vibrant stars of 2026</h2>
              <p>Where our toppers are studying now.</p>
            </div>
          </div>
          <div className="placed">
            <div className="card lift rv">
              <span className="ins">
                IIT
                <br />M
              </span>
              <span>
                <b>Dhanush Gutti</b>
                <span>IIT Madras · Electrical Engg.</span>
              </span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <span className="ins">
                IIT
                <br />
                BHU
              </span>
              <span>
                <b>Adithya Anil Kenchannavar</b>
                <span>IIT (BHU) · Maths &amp; Computing</span>
              </span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <span className="ins">
                IIT
                <br />
                BPL
              </span>
              <span>
                <b>Jhenkar M</b>
                <span>IIT Bhopal · Computer Science</span>
              </span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <span className="ins">
                IIT
                <br />P
              </span>
              <span>
                <b>Gowtham A N</b>
                <span>IIT Patna · Economics</span>
              </span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.28s" } as CSSProperties}>
              <span className="ins">
                NIT
                <br />K
              </span>
              <span>
                <b>Prakruthi Shridhar</b>
                <span>NITK Surathkal · Computational &amp; Data Sc.</span>
              </span>
            </div>
            <div className="card lift rv" style={{ "--d": "0.35s" } as CSSProperties}>
              <span className="ins">
                NIT
                <br />K
              </span>
              <span>
                <b>Sammith H S</b>
                <span>NITK Surathkal · Mechanical Engg.</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="awards" data-dock="Awards">
        <div className="wrap">
          <div className="sec-h rv">
            <div>
              <h2>Awards &amp; recognition</h2>
            </div>
          </div>
          <div className="awards">
            <div className="award card lift rv">
              <TrophyIcon />
              <div>
                <b>Emerging Centre of Academic Excellence &amp; Future Leaders Award</b>
                <span>Times Business Awards 2026</span>
              </div>
            </div>
            <div className="award card lift rv" style={{ "--d": "0.07s" } as CSSProperties}>
              <TrophyIcon />
              <div>
                <b>Best Educational Institute Award 2025</b>
                <span>Mangalore Productivity Council</span>
              </div>
            </div>
            <div className="award card lift rv" style={{ "--d": "0.14s" } as CSSProperties}>
              <StarIcon />
              <div>
                <b>Indian Education Excellence Award 2026</b>
                <span>Mr. S. M. Basha, Director &amp; Trustee</span>
              </div>
            </div>
            <div className="award card lift rv" style={{ "--d": "0.21s" } as CSSProperties}>
              <StarIcon />
              <div>
                <b>Karnataka Shikshana Rathna Award 2025</b>
                <span>Dr. Sharath Gore, Treasurer</span>
              </div>
            </div>
          </div>
          <div className="press rv">
            <img src="/img/aerial.jpg" alt="Aerial view of the New Vibrant campus" loading="lazy" />
            <div>
              <h3 style={{ fontSize: "1.35rem" }}>As featured in The Times of India</h3>
              <p style={{ color: "var(--muted)", marginTop: "8px" }}>
                March 2026 — recognised as a premier science PU college in Karnataka.
              </p>
            </div>
          </div>
        </div>
      </section>
      <AdmissionsCta />
    </>
  );
}
