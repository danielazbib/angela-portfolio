import { about } from "../data/siteContent";

const experience = [
  {
    when: "Now",
    title: "LEGO Graduate Program, The LEGO Group",
    body: "Rotations in Global Social and Brand Management: content, creator and agency partnerships, paid and earned launches.",
  },
  {
    when: "Agency",
    title: "Publicis Groupe, Vanguard",
  },
  {
    when: "Clients",
    title: "NYC Dept. of Health and Education, UBS, Blue Cross Blue Shield",
  },
];

export default function About() {
  return (
    <>
      <section aria-labelledby="about-title" className="section">
        <div className="w stack about-hero">
          <div className="about-hero__copy">
            <span className="lbl">About</span>
            <h1 id="about-title" className="page-title">
              Hi, I’m Angela. Ecuadorian, and born in Queens.
            </h1>
            <p className="page-lede">
              Growing up multicultural, I rarely saw myself on screen. Now I make work where everyone can see themselves
              in the stories brands tell.
            </p>
          </div>
          <div className="about-hero__photo">
            <figure className="pol" style={{ "--tilt": "2deg" }}>
              <span className="tape" aria-hidden="true" />
              <img src={about.introImage} alt="Angela with Queens, Ecuador and pride stickers" className="pol__contain" />
              <figcaption className="script">Made in Queens</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="story" className="section section--petal">
        <div className="w story">
          <div>
            <span className="lbl">Meet me</span>
            <h2 id="story" className="h2">
              Why I do this
            </h2>
            <a className="btn btn--oxblood story__cta" href={about.resumeHref} target="_blank" rel="noreferrer">
              Read my résumé (PDF)
            </a>
          </div>
          <div className="story__body">
            {about.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="exp" className="section">
        <div className="w">
          <h2 id="exp" className="h2 exp__title">
            Experience
          </h2>
          {experience.map((e) => (
            <div key={e.when} className="exp stack">
              <span className="lbl exp__when">{e.when}</span>
              <div>
                <h3>{e.title}</h3>
                {e.body && <p>{e.body}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="edu" className="section section--lime">
        <div className="w stack edu">
          <img src={about.funFactImage} alt="Angela at graduation in her decorated cap" className="edu__img" loading="lazy" />
          <div>
            <span className="lbl">Education · Fun fact</span>
            <h2 id="edu" className="h2">
              I designed my own degree
            </h2>
            <p className="edu__degree">Strategic Marketing · Cultural and Media Insights</p>
            <p>{about.degreeBody}</p>
          </div>
        </div>
      </section>
    </>
  );
}
