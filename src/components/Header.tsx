import { useState } from 'react';
import './Header.css';

const NAV_LINKS = ['Home', 'Menu', 'Blog', 'Media', 'Contact'];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__logo" href="#home" aria-label="Lofty Solutions home">
          <svg width="26" height="18" viewBox="0 0 26 18" fill="none" aria-hidden="true">
            <path d="M2 17c1-3 1-6 0-9M8 17c1-4 1-8 0-13M14 17c1-5 1-10 0-16" stroke="var(--color-text)" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span>
            <strong>ofty</strong> solutions
          </span>
        </a>

        <nav className={`site-header__nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`}>{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button className="site-header__icon-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" />
              <line x1="12.5" y1="12.5" x2="17" y2="17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button
            className="site-header__menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
