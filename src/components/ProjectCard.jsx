import { Link } from "react-router-dom";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  return (
    <Link to={`/work/${project.slug}`} className="project-card">
      <div className="project-card__media">
        <img src={project.cover} alt={project.title} loading="lazy" />
      </div>
      <div className="project-card__body">
        <p className="project-card__tagline">{project.tagline}</p>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary muted">{project.summary}</p>
        <span className="project-card__cta">View project &rarr;</span>
      </div>
    </Link>
  );
}
