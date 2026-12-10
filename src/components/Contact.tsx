import { ArrowUpRight } from "@/components/icons";
import LiveClock from "@/components/LiveClock";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="contact shell" aria-labelledby="contact-title">
      <p className="eyebrow reveal">( Contact )</p>
      <h2 className="contact__title reveal" id="contact-title">
        Let&apos;s build something <em className="serif-accent text-accent">that ships.</em>
      </h2>

      <div className="contact__actions reveal">
        <a className="btn btn--solid" href={`mailto:${profile.email}`}>
          {profile.email} <ArrowUpRight size={18} strokeWidth={2.2} />
        </a>
        <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
      </div>

      <div className="contact__bar">
        <span>
          © {year} {profile.firstName} {profile.lastName}
        </span>
        <span>
          {profile.location} · <LiveClock /> {profile.timeZoneLabel}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
