import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="checker-divider" aria-hidden="true" />
      <div className="container footer__inner">
        <p className="footer__note">
          Made with <Heart size={14} aria-label="love" className="footer__heart" /> by fans.
          Not affiliated with the series or its creators.
        </p>
        <ul className="footer__links">
          <li><a href="#about">About</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#top">Back to top</a></li>
        </ul>
      </div>
    </footer>
  );
}
