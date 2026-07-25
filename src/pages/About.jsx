import { about } from "../data/siteContent";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>{about.heading}</h1>
        </div>
      </section>

      <section className="section-tight">
        <div className="container about-intro">
          <div className="about-intro__copy">
            {about.intro.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <div className="about-intro__media">
            <img src={about.introImage} alt="Angela Fernanda Sanchez at work" />
          </div>
        </div>
      </section>

      <section className="section-tight about-degree">
        <div className="container about-degree__inner">
          <div className="about-degree__media">
            <img src={about.funFactImage} alt="Angela Fernanda Sanchez" />
          </div>
          <div className="about-degree__copy">
            <h2>{about.funFactHeading}</h2>
            <h3>{about.degreeHeading}</h3>
            <p className="muted">{about.degreeBody}</p>
          </div>
        </div>
      </section>

      <section className="resume-cta">
        <div className="container resume-cta__inner">
          <h2>{about.resumeIntro}</h2>
          <a className="btn" href={about.resumeHref} target="_blank" rel="noreferrer">
            {about.resumeLabel} &rarr;
          </a>
        </div>
      </section>
    </div>
  );
}
