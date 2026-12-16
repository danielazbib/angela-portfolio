import { useState } from "react";
import { Link } from "react-router-dom";
import { showcase, filters } from "../data/showcase";

function Thumb({ project, className }) {
  if (project.slug === "lego-youtube-shorts") {
    return (
      <div className={`${className} thumb-type`} style={{ background: "#1F1A1C" }} aria-hidden="true">
        <span className="thumb-type__big">3M+</span>
        <span className="thumb-type__small">views on Shorts</span>
      </div>
    );
  }
  return <img className={className} src={project.cover} alt="" loading="lazy" />;
}

export default function Work() {
  const [current, setCurrent] = useState("All");
  const list = showcase.filter((p) => current === "All" || p.filters.includes(current));
  const feat = list.filter((p) => p.featured);
  const more = list.filter((p) => !p.featured);

  return (
    <section aria-labelledby="work-title" className="section">
      <div className="w">
        <span className="lbl">Work</span>
        <h1 id="work-title" className="page-title">
          Work that lives in the feed.
        </h1>
        <p className="page-lede">Social, paid and brand work for The LEGO Group, public health, education and nonprofits.</p>

        <div role="group" aria-label="Filter by skill" className="chips">
          {filters.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={f === current} onClick={() => setCurrent(f)}>
              {f}
            </button>
          ))}
        </div>

        {feat.length > 0 && (
          <>
            <h2 className="lbl list-head">Featured</h2>
            <div className="cards g">
              {feat.map((p) => (
                <Link key={p.slug} className="card" to={`/work/${p.slug}`} style={{ background: p.color }}>
                  <Thumb project={p} className="card__img" />
                  <span className="lbl c1">
                    {p.client} · {p.kind}
                  </span>
                  <h3 className="c2">{p.title.replace(/^"|"$/g, "")}</h3>
                  <p className="c3">{p.blurb}</p>
                </Link>
              ))}
            </div>
          </>
        )}

        {more.length > 0 && (
          <>
            <h2 className="lbl list-head list-head--rule">More work</h2>
            <ul className="rows">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link className="row" to={`/work/${p.slug}`}>
                    <Thumb project={p} className="row__img hm" />
                    <div className="row__title">
                      <span className="lbl c1">
                        {p.client} · {p.kind}
                      </span>
                      <h3 className="c1">{p.title.replace(/^"|"$/g, "")}</h3>
                    </div>
                    <p className="row__blurb c2">{p.blurb}</p>
                    <span className="row__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
