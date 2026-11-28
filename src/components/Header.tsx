import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';
import { CloseIcon, HeritageIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';

const navLinks = [
  { href: '#historia', label: 'História' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#atendimento', label: 'Atendimento' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="container header__inner">
          <a href="#topo" className="brand" aria-label="Restaurante Madurodam - Início">
            <span className="brand__mark" aria-hidden="true">
              <HeritageIcon />
            </span>
            <span className="brand__text">
              <span className="brand__name">{restaurantConfig.shortName}</span>
              <span className="brand__sub">
                {restaurantConfig.city} · Desde {restaurantConfig.foundedYear}
              </span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Navegação principal">
            <ul className="nav-desktop__list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav-desktop__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </nav>

          <button
            type="button"
            className="header__menu-btn"
            aria-label="Abrir menu de navegação"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {/* Menu móvel */}
      <div
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden={!drawerOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }}
      >
        <div className="mobile-drawer__panel" role="dialog" aria-label="Menu de navegação">
          <div>
            <div className="mobile-drawer__top">
              <span className="brand__name">{restaurantConfig.name}</span>
              <button
                type="button"
                className="mobile-drawer__close"
                aria-label="Fechar menu"
                onClick={() => setDrawerOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <ul className="mobile-drawer__links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="mobile-drawer__link"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mobile-drawer__actions">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <WhatsAppIcon />
              Falar pelo WhatsApp
            </a>
            <a href={restaurantConfig.contact.phones[0].href} className="btn btn--outline">
              <PhoneIcon />
              {restaurantConfig.contact.phones[0].display}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
