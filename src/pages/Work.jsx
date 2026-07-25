import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import "./Work.css";

export default function Work() {
  return (
    <div className="work-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Work</p>
          <h1>Selected Projects</h1>
          <p className="muted work-intro">
            A collection of campaigns and content across brand, social, and community
            work &mdash; spanning The LEGO Group, NYC Department of Health, nonprofits, and
            fellowship programs.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="card-grid work-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
