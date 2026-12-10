import SectionHeading from "@/components/SectionHeading";
import { stats } from "@/data/portfolio";

export default function ImpactStats() {
  return (
    <section id="work" className="section shell" aria-labelledby="work-title">
      <SectionHeading
        id="work-title"
        index="01"
        title="Impact,"
        emphasis="in numbers"
        aside={<p className="section-aside">Measured outcomes from shipping in production across three teams.</p>}
      />
      <ul className="stats">
        {stats.map((stat) => (
          <li key={stat.label} className="reveal">
            <div className="stat">
              <p className="stat__value">{stat.value}</p>
              <p className="stat__label">{stat.label}</p>
              <p className="stat__source">{stat.source}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
