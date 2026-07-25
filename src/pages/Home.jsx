import { Link } from "react-router-dom";
import { home, about } from "../data/siteContent";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import "./Home.css";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Creative &middot; Social &middot; Brand Strategy</p>
            <h1>{home.heading}</h1>
            <p className="hero__subheading">{home.subheading}</p>
            <div className="hero__actions">
              <Link to={home.ctaHref} className="btn">
                {home.ctaLabel}
              </Link>
              <Link to="/work" className="btn btn-outline">
                See My Work
              </Link>
            </div>
          </div>
          <div className="hero__media">
            <img src={home.heroImage} alt="Angela Fernanda Sanchez" />
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="section-heading">
            <h2>Selected Work</h2>
            <Link to="/work" className="section-heading__link">
              View all projects &rarr;
            </Link>
          </div>
          <div className="card-grid">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="resume-band">
        <div className="container resume-band__inner">
          <div>
            <h2>Want the full story?</h2>
            <p className="muted">
              Check out my resume for a complete look at my experience and background.
            </p>
          </div>
          <a
            className="btn"
            href={about.resumeHref}
            target="_blank"
            rel="noreferrer"
          >
            {home.resumeLabel} &rarr;
          </a>
        </div>
      </section>
    </>
  );
}
