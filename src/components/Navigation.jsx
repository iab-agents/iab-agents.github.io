import { useEffect, useRef, useState } from 'react';
import logo from '../../img/iab-icon.svg';
import neuripsLogo from '../../img/neurips-logo.svg';
import { navLinks } from '../data/siteData';

function TrackMenu({ title, mainHref, competitionHref, onNavigate }) {
  return (
    <details
      className="nav-track-menu"
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next?.matches(':focus-visible') && !event.currentTarget.contains(next)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector('summary').focus();
        }
      }}
    >
      <summary>{title}</summary>
      <div className="nav-track-links">
        <a href={mainHref} onClick={onNavigate}>Main Track</a>
        <a href={competitionHref} onClick={onNavigate}>Competition Track</a>
      </div>
    </details>
  );
}

// `currentPage` is the path of the sub page being shown, or undefined on the main page.
export default function Navigation({ currentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const navLinksRef = useRef(null);

  useEffect(() => {
    // On direct visits, the section may mount after the browser looks up the fragment.
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    const disclosure = target.closest('details');
    if (disclosure) disclosure.open = true;
    target.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      const menu = navLinksRef.current.querySelector('details[open]');
      if (menu && !menu.contains(event.target)) menu.open = false;
    }
    document.addEventListener('click', closeOnOutsideClick);
    return () => document.removeEventListener('click', closeOnOutsideClick);
  }, []);

  const close = () => {
    setIsOpen(false);
    const menu = navLinksRef.current.querySelector('details[open]');
    if (menu) menu.open = false;
  };
  const home = currentPage ? '/' : '';

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="container">
        <a className="nav-logo" href={`${home}#top`} onClick={close}>
          <img className="logo-mark" src={logo} alt="" />
          IAB
          <img className="neurips-mark" src={neuripsLogo} alt="Workshop at NeurIPS 2026" title="Workshop @ NeurIPS 2026" />
        </a>
        <button
          className={`nav-toggle${isOpen ? ' open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="main-navigation-links"
          onClick={() => isOpen ? close() : setIsOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
        <div id="main-navigation-links" ref={navLinksRef} className={`nav-links${isOpen ? ' open' : ''}`}>
          <TrackMenu
            title="Call for Papers"
            mainHref={`${home}#cfp`}
            competitionHref={`${home}#competition`}
            onNavigate={close}
          />
          <a
            href="/accepted-papers/"
            aria-current={currentPage === '/accepted-papers/' ? 'page' : undefined}
            onClick={close}
          >
            Accepted Papers
          </a>
          {navLinks.map(([label, id]) => (
            <a key={id} href={`${home}#${id}`} onClick={close}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
