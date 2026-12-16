import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Curtain from "../components/Curtain";
import { about } from "../data/siteContent";
import { featured, proofPoints, brands, howIWork, portrait } from "../data/showcase";

const SEEN_KEY = "curtain-seen";

function useCurtain() {
  const location = useLocation();
  const encore = location.state?.encore;
  // Play on the first visit of the session, and again on "Curtain call".
  const [firstVisit] = useState(() => {
    try {
      return !sessionStorage.getItem(SEEN_KEY);
    } catch {
      return true;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode: ignore */
    }
  }, []);
  return { play: Boolean(encore) || firstVisit, key: encore || "first" };
}

function ShortsTiles() {
  const tiles = [
    { big: "30", small: "Shorts", tilt: -3 },
    { big: "9", small: "months", tilt: 0 },
    { big: "3M+", small: "views", tilt: 3 },
  ];
  return (
    <div className="act__media snap">
      {tiles.map((t) => (
        <div key={t.small} className="phone phone--type" style={{ "--tilt": `${t.tilt}deg` }}>
          <span className="phone__play" aria-hidden="true">
            ▶
          </span>
          <span className="phone__big">{t.big}</span>
          <span className="phone__small">{t.small}</span>
        </div>
      ))}
    </div>
  );
}

function ActMedia({ project }) {
  if (project.slug === "lego-youtube-shorts") return <ShortsTiles />;

  if (project.slug === "gabbys-dollhouse") {
    const frame = project.sections.find((s) => s.type === "gallery")?.images[0];
    return (
      <div className="act__media">
        <img className="act__main" src={project.cover} alt="LEGO Gabby’s Dollhouse key art" loading="lazy" style={{ aspectRatio: "16 / 10" }} />
        {frame && (
          <div className="phone">
            <img src={frame.src} alt="Gabby’s Dollhouse paid social ad" loading="lazy" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="act__media">
      <img className="act__main" src={project.cover} alt="Keep Playing, See What Happens campaign still" loading="lazy" style={{ aspectRatio: "4 / 5" }} />
      {project.extraImage && (
        <img className="act__side" src={project.extraImage} alt="The mural time-lapse reel on LEGO’s Instagram" loading="lazy" />
      )}
    </div>
  );
}

export default function Home() {
  const curtain = useCurtain();

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Curtain key={curtain.key} play={curtain.play} />
        <div className="w hero__inner stack">
          <div className="hero__copy">
            <span className="lbl">Creative lead &amp; social media strategist · Queens, NY</span>
            <h1 id="hero-title" className="hero__title">
              Turning brands into <em>culture</em>.
            </h1>
            <p className="hero__lede">
              I make inclusive, culture-forward social that moves numbers: doubled sales, millions of views and
              campaigns that went global.
            </p>
            <div className="hero__ctas">
              <Link className="btn btn--oxblood" to="/work">
                See featured work
              </Link>
              <a className="tl" href={about.resumeHref} target="_blank" rel="noreferrer">
                Download résumé (PDF)
              </a>
            </div>
          </div>
          <div className="hero__photo">
            <figure className="pol pol--hero">
              <span className="tape" aria-hidden="true" />
              <img src={portrait} alt="Portrait of Angela Fernanda Sanchez" width="700" height="728" />
              <figcaption className="script">hi, I’m Angela!</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="Proof points">
        <div className="bulbs" aria-hidden="true" />
        <div className="w marquee__grid g">
          {proofPoints.map((p) => (
            <div key={p.value}>
              <div className="marquee__value">{p.value}</div>
              <div className="marquee__label">{p.label}</div>
            </div>
          ))}
        </div>
        <div className="bulbs" aria-hidden="true" />
      </section>

      <section aria-labelledby="brands">
        <div className="w brands">
          <h2 id="brands" className="lbl">
            Brands I’ve worked with
          </h2>
          {brands.map((b) => (
            <span key={b.name} className="sticker" style={{ background: b.color, "--tilt": `${b.tilt}deg` }}>
              {b.name}
            </span>
          ))}
        </div>
      </section>

      <section aria-labelledby="acts" className="section">
        <div className="w">
          <div className="section__head">
            <div>
              <span className="lbl">Featured work</span>
              <h2 id="acts" className="h2">
                Three projects, three kinds of results
              </h2>
            </div>
            <Link className="tl" to="/work">
              All work →
            </Link>
          </div>
          {featured.map((p, i) => (
            <article key={p.slug} className={`act stage stack${i % 2 ? " act--flip" : ""}`} style={{ background: p.color }}>
              <div className="act__copy">
                <span className="ticket">
                  Act {String(i + 1).padStart(2, "0")} · {p.client}
                </span>
                <h3 className="act__title">
                  <Link to={`/work/${p.slug}`}>{p.title.replace(/^"|"$/g, "")}</Link>
                </h3>
                <div>
                  <span className="act__stat">{p.stat.value}</span> <span>{p.stat.label}</span>
                </div>
                <p>{p.blurb}</p>
                <Link className="tl" to={`/work/${p.slug}`}>
                  {p.slug === "lego-youtube-shorts" ? "See the Shorts →" : "Read the case study →"}
                </Link>
              </div>
              <ActMedia project={p} />
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="think" className="section section--sand">
        <div className="w">
          <div className="section__head">
            <div>
              <span className="lbl">How I work</span>
              <h2 id="think" className="h2">
                From a cultural moment to something people share
              </h2>
            </div>
          </div>
          <ol className="notes g g4">
            {howIWork.map((n, i) => (
              <li key={n.title} className="note" style={{ background: n.color, "--tilt": `${n.tilt}deg` }}>
                <span className="tape" aria-hidden="true" />
                <span className="lbl lbl--oxblood">{String(i + 1).padStart(2, "0")}</span>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="obs" className="section">
        <div className="w">
          <div className="section__head">
            <div>
              <span className="lbl">Off the clock</span>
              <h2 id="obs" className="h2">
                Queens-born, Ecuadorian and always collecting
              </h2>
            </div>
            <Link className="tl" to="/about">
              More about me →
            </Link>
          </div>
          <div className="polaroids">
            <figure className="pol" style={{ "--tilt": "-3deg" }}>
              <span className="tape" aria-hidden="true" />
              <img src={about.introImage} alt="Angela with Queens, Ecuador and pride stickers" loading="lazy" className="pol__contain" />
              <figcaption className="script">Made in Queens</figcaption>
            </figure>
            <figure className="pol" style={{ "--tilt": "2deg" }}>
              <span className="tape" aria-hidden="true" />
              <img src={about.funFactImage} alt="Angela at graduation in her decorated cap" loading="lazy" />
              <figcaption className="script">The degree I designed</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
