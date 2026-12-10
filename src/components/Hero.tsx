import { ArrowDown } from "@/components/icons";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="hero shell" aria-labelledby="hero-name">
      <p className="eyebrow hero__eyebrow">[ {profile.role} ]</p>

      <h1 className="hero__name" id="hero-name">
        <span className="hero__line">
          <span>{profile.firstName}</span>
        </span>
        <span className="hero__line">
          <span>
            {profile.lastName}
            <span className="text-accent">.</span>
          </span>
        </span>
      </h1>

      <div className="hero__foot">
        <p className="hero__lede">
          I design and ship production web apps end-to-end — from{" "}
          <em className="serif-accent">React &amp; Next.js</em> interfaces to Node.js services,
          real-time APIs and the data underneath.
        </p>

        <dl className="hero__meta">
          <dt>Currently</dt>
          <dd>{profile.current}</dd>
          <dt>Experience</dt>
          <dd>{profile.experience}</dd>
          <dt>Based in</dt>
          <dd>{profile.location}</dd>
        </dl>

        <a href="#work" className="hero__badge" aria-label="Scroll to work">
          <svg aria-hidden="true" viewBox="0 0 132 132" width="132" height="132" className="hero__badge-ring">
            <defs>
              <path id="badge-circle" d="M66,66 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
            </defs>
            <text>
              <textPath href="#badge-circle">FULL-STACK ENGINEER · REACT · NODE · </textPath>
            </text>
          </svg>
          <span className="hero__badge-core">
            <ArrowDown />
          </span>
        </a>
      </div>
    </section>
  );
}
