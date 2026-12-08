export default function Footer() {
  const links = ['About Us', 'Contact', 'Privacy Policy', 'Terms of Use'];
  const socials = [['f', 'Facebook'], ['𝕏', 'X'], ['in', 'LinkedIn'], ['▶', 'YouTube'], ['◎', 'Instagram']];
  return (
    <footer className="footer">
      <div className="container">
        <div className="logo small"><span>N</span><span>E</span><span>W</span><span>S</span><strong>Daily</strong></div>
        <ul className="footer-links">{links.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul>
        <div className="socials">{socials.map(([i, n]) => <a key={n} href="#" title={n} aria-label={n}>{i}</a>)}</div>
        <p className="copy">© {new Date().getFullYear()} News Daily. All rights reserved.</p>
      </div>
    </footer>
  );
}
