import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">JN</span>
            <p>Building digital foundations<br />for ambitious professionals.</p>
          </div>
          <div className="footer-links">
            <Link href="#work">Work</Link>
            <Link href="#process">Process</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
          </div>
          <div className="footer-social">
            <Link href="#">LinkedIn</Link>
            <Link href="#">Twitter</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Joshua Nelson</span>
        </div>
      </div>
    </footer>
  );
}
