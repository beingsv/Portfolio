import { Fragment } from "react";
import { marquee } from "@/data/portfolio";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee__row" aria-hidden={hidden || undefined}>
      {marquee.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <span className="marquee__sep" aria-hidden="true">
            /
          </span>
        </Fragment>
      ))}
    </div>
  );
}

/** Endless tech-stack strip. Two identical rows slide by -50% for a seamless loop; hover pauses it. */
export default function StackMarquee() {
  return (
    <div className="marquee" role="region" aria-label="Tech stack">
      <div className="marquee__track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
