import { ArrowUpRight } from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";
import { logLines, profile, projects, type Project } from "@/data/portfolio";

/** Endless error-log feed: the list is rendered twice and scrolls by -50%. */
function LogVisual() {
  const lines = [...logLines, ...logLines];
  return (
    <div className="project__visual project__visual--logs" aria-hidden="true">
      <div className="logs">
        {lines.map((line, i) => (
          <div key={i} className="logs__line">
            <span className={`logs__level logs__level--${line.level.toLowerCase()}`}>{line.level}</span>
            <span>{line.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A miniature admin catalog showing the publish / approval lifecycle. */
function CatalogVisual() {
  const rows = [
    { status: "Published", tone: "on" },
    { status: "Pending approval", tone: "pending" },
    { status: "Unpublished", tone: "off" },
  ];
  return (
    <div className="project__visual project__visual--catalog" aria-hidden="true">
      {rows.map((row) => (
        <div key={row.status} className="catalog-row">
          <span className="catalog-row__thumb" />
          <span className="catalog-row__bar" />
          <span className={`status-pill status-pill--${row.tone}`}>{row.status}</span>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="reveal">
      <article className="project" aria-labelledby={`project-${project.id}`}>
        {project.id === "logger" ? <LogVisual /> : <CatalogVisual />}
        <div className="project__body">
          <p className="eyebrow">
            {project.number} — {project.category}
          </p>
          <h3 className="project__name" id={`project-${project.id}`}>
            {project.name}
          </h3>
          <ul className="bullets bullets--compact">
            {project.bullets.map((b) => (
              <li key={b}>
                <span className="bullets__arrow" aria-hidden="true">
                  →
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <ul className="tags" aria-label="Built with">
            {project.stack.map((tech) => (
              <li key={tech} className="tag tag--mono">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section shell" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        index="03"
        title="Selected"
        emphasis="projects"
        aside={
          <a href={profile.github} className="text-link" target="_blank" rel="noreferrer">
            More on GitHub <ArrowUpRight />
          </a>
        }
      />
      <ul className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </section>
  );
}
