import { certifications, education } from "@/data/portfolio";

export default function Credentials() {
  return (
    <section className="section shell credentials" aria-label="Education and certifications">
      <div className="reveal">
        <h2 className="credentials__title">
          <span className="section-index">(05)</span>Education
        </h2>
        <ul className="entries">
          {education.map((e) => (
            <li key={e.school} className="entry">
              <div>
                <p className="entry__name">{e.school}</p>
                <p className="entry__detail">{e.degree}</p>
              </div>
              <p className="entry__meta">
                {e.years}
                <br />
                {e.place}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="reveal">
        <h2 className="credentials__title">
          <span className="section-index">(06)</span>Certifications
        </h2>
        <ul className="entries">
          {certifications.map((c) => (
            <li key={c.name} className="entry">
              <div>
                <p className="entry__name">{c.name}</p>
                <p className="entry__detail">{c.issuer}</p>
              </div>
              <p className="entry__meta">{c.date}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
