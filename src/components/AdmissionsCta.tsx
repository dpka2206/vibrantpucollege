import Link from "next/link";

export function AdmissionsCta() {
  return (
    <section className="sec" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="cta rv">
          <div>
            <h2>Admissions for 2027-28 are open</h2>
            <p>Write the scholarship exam, visit the campus, or just ask us anything.</p>
          </div>
          <div className="row">
            <Link className="btn btn-sun" href="/scholarship#register">
              Register for the exam
            </Link>
            <Link className="btn btn-glass" href="/contact">
              Talk to admissions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
