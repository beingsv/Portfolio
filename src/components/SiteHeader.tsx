import LiveClock from "@/components/LiveClock";
import { nav, profile } from "@/data/portfolio";

export default function SiteHeader() {
  return (
    <header className="site-header shell">
      <a href="#top" className="brand" aria-label={`${profile.firstName} ${profile.lastName}, back to top`}>
        {profile.initials}
        <span className="text-accent">.</span>
      </a>
      <nav aria-label="Sections" className="site-nav">
        {nav.map((item, i) => (
          <a key={item.id} href={`#${item.id}`}>
            <span className="site-nav__num">{String(i + 1).padStart(2, "0")}</span> {item.label}
          </a>
        ))}
      </nav>
      <p className="site-clock">
        <span className="pulse-dot" aria-hidden="true" />
        {profile.city} · <LiveClock /> {profile.timeZoneLabel}
      </p>
    </header>
  );
}
