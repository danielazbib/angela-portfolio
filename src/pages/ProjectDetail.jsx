import { Link, useParams, Navigate } from "react-router-dom";
import { showcase } from "../data/showcase";
import ProjectSections from "../components/ProjectSections";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = showcase.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return <Navigate to="/work" replace />;
  }

  const project = showcase[index];
  const next = showcase[(index + 1) % showcase.length];
  const title = project.title.replace(/^"|"$/g, "");

  return (
    <article aria-labelledby="case-title">
      <section className="case-head">
        <div className="w">
          <Link to="/work" className="tl">
            ← All work
          </Link>
          <span className="lbl case-head__kicker">{project.tagline}</span>
          <h1 id="case-title" className="page-title">
            {title}
          </h1>
          {project.facts && (
            <dl className="facts g4">
              {project.facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="lbl">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="case-body">
        <div className="w">
          <ProjectSections sections={project.sections} />
        </div>
      </section>

      {project.results && (
        <section className="results" aria-labelledby="results-title">
          <div className="bulbs" aria-hidden="true" />
          <div className="w results__inner">
            <h2 id="results-title" className="lbl lbl--lime">
              Results
            </h2>
            <div className="results__grid g">
              {project.results.map((r) => (
                <div key={r.label}>
                  <div className="results__value">{r.value}</div>
                  <p className="results__label">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-label="Next project" className="next">
        <div className="w">
          <Link to={`/work/${next.slug}`} className="next__card" style={{ background: next.color === "#E9E2D4" ? "#DCDA7F" : next.color }}>
            <div>
              <span className="lbl">Next project</span>
              <div className="next__title">{next.title.replace(/^"|"$/g, "")} →</div>
              <div className="next__blurb">{next.blurb}</div>
            </div>
          </Link>
        </div>
      </section>
    </article>
  );
}
