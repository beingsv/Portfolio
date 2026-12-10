"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import RichText from "@/components/RichText";
import type { Job } from "@/data/portfolio";

/** Company tabs on the left, role details on the right. Arrow keys, Home and End move between tabs. */
export default function ExperienceTabs({ jobs }: { jobs: Job[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const job = jobs[active];

  const select = (index: number) => {
    const next = (index + jobs.length) % jobs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: jobs.length - 1,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    select(moves[e.key]);
  };

  return (
    <div className="jobs reveal">
      <div className="jobs__tabs" role="tablist" aria-label="Companies" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {jobs.map((j, i) => (
          <button
            key={j.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${j.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${j.id}`}
            tabIndex={i === active ? 0 : -1}
            className="job-tab"
            onClick={() => setActive(i)}
          >
            <span className="job-tab__company">{j.company}</span>
            <span className="job-tab__period">{j.period}</span>
          </button>
        ))}
      </div>

      <div
        key={job.id}
        className="jobs__panel"
        role="tabpanel"
        id={`panel-${job.id}`}
        aria-labelledby={`tab-${job.id}`}
        tabIndex={0}
      >
        <h3 className="jobs__title">
          {job.title} <span className="text-accent">@ {job.company}</span>
        </h3>
        <p className="jobs__meta">
          {job.period} · {job.location}
        </p>
        <ul className="bullets">
          {job.bullets.map((b) => (
            <li key={b}>
              <span className="bullets__arrow" aria-hidden="true">
                →
              </span>
              <span>
                <RichText text={b} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
