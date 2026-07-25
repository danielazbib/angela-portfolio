import { Link, useParams, Navigate } from "react-router-dom";
import projects from "../data/projects";
import ProjectSections from "../components/ProjectSections";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return <Navigate to="/work" replace />;
  }

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="project-detail">
      <section className="page-hero">
        <div className="container">
          <Link to="/work" className="project-detail__back">
            &larr; All Work
          </Link>
          <p className="eyebrow">{project.tagline}</p>
          <h1>{project.title}</h1>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <ProjectSections sections={project.sections} />
        </div>
      </section>

      <section className="project-detail__next">
        <div className="container project-detail__next-inner">
          <div>
            <p className="eyebrow">Next Project</p>
            <h2>{next.title}</h2>
          </div>
          <Link to={`/work/${next.slug}`} className="btn">
            View Project &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
