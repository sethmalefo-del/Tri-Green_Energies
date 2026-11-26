import { useEffect, useState } from 'react';
import Logo from './Logo';
import { navLinks } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu when a link is clicked on small screens.
  const closeOnMobile = () => {
    if (window.innerWidth <= 768) setMenuOpen(false);
  };

  const scrollTo = (e, href) => {
    const t = document.querySelector(href);
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth' });
    }
    closeOnMobile();
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <a
        href="#home"
        className="nav-logo"
        aria-label="Tri-Green Energies home"
        onClick={(e) => scrollTo(e, '#home')}
      >
        <Logo size={42} />
        <span className="logo-text">
          Tri-Green<span className="logo-sub">Energies</span>
        </span>
      </a>

      <ul
        className="nav-links"
        id="navLinks"
        style={menuOpen ? {
          display: 'flex',
          flexDirection: 'column',
          position: 'absolute',
          top: '70px',
          left: '0',
          right: '0',
          background: 'rgba(20,33,46,.98)',
          padding: '18px 5%',
          gap: '14px',
          borderTop: '1px solid rgba(255,255,255,.1)',
          borderBottom: '1px solid rgba(255,255,255,.1)',
        } : undefined}
      >
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={link.cta ? 'nav-cta' : undefined}
              onClick={(e) => scrollTo(e, link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <button
        className="hamburger"
        aria-label="Open menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
