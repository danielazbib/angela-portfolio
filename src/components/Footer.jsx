import { contact } from "../data/siteContent";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__title">Let's connect</p>
          <a className="site-footer__email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
        <div className="site-footer__links">
          <a href={contact.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${contact.email}`}>Email</a>
        </div>
      </div>
      <div className="container">
        <p className="site-footer__copy muted">
          &copy; {year} {contact.name}. Built with React.
        </p>
      </div>
    </footer>
  );
}
