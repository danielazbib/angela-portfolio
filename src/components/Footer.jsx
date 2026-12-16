import { useNavigate } from "react-router-dom";
import { contact, about } from "../data/siteContent";

export default function Footer() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const encore = () => {
    navigate("/", { state: { encore: Date.now() } });
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <footer className="site-footer">
      <div className="bulbs bulbs--dark" aria-hidden="true" />
      <div className="w site-footer__inner">
        <span className="lbl lbl--lime">Contact</span>
        <h2 className="h2 site-footer__title">
          Let’s make something people <em>screenshot</em>.
        </h2>
        <a className="btn btn--paper site-footer__email" href={`mailto:${contact.email}`}>
          Email {contact.email}
        </a>
        <div className="site-footer__bar">
          <div className="site-footer__links">
            <a className="tl" href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="tl" href={about.resumeHref} target="_blank" rel="noreferrer">
              Résumé (PDF)
            </a>
            <button type="button" className="tl encore" onClick={encore}>
              Curtain call <span aria-hidden="true">↺</span>
            </button>
          </div>
          <span className="site-footer__copy">
            © {year} {contact.name} · Queens, NY
          </span>
        </div>
      </div>
    </footer>
  );
}
