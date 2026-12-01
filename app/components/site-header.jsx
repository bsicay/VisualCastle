import { Link } from '@remix-run/react';
import { useRef } from 'react';
import { links, navLinks } from '~/config';
import { ButtonLink } from './button-link';
import { CastleMark } from './castle-mark';
import styles from './site-header.module.css';

function NavItem({ item, className, current, onClick }) {
  const isCurrent = current && item.to === `/${current}`;

  if (item.to.startsWith('#')) {
    return (
      <a className={className} href={item.to} onClick={onClick}>
        {item.label}
      </a>
    );
  }

  return (
    <Link
      className={className}
      to={item.to}
      aria-current={isCurrent ? 'page' : undefined}
      onClick={onClick}
    >
      {item.label}
    </Link>
  );
}

/**
 * Cabecera del sitio.
 * - `overlay`: versión flotante sobre el video de portada (inicio).
 * - `current`: 'agencia' | 'tecnologia' para marcar la página activa.
 */
export function SiteHeader({ overlay = false, current }) {
  const menuRef = useRef(null);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  const handleMenuKey = event => {
    if (event.key === 'Escape' && menuRef.current?.open) {
      closeMenu();
      menuRef.current.querySelector('summary')?.focus();
    }
  };

  return (
    <header className={overlay ? styles.overlay : styles.solid}>
    <div className={styles.bar}>
      <Link className={styles.brand} to="/" aria-label="Visual Castle, inicio">
        <CastleMark className={styles.mark} />
        <span className={styles.wordmark}>VISUAL CASTLE</span>
      </Link>

      <nav className={styles.nav} aria-label="Principal">
        {navLinks.map(item => (
          <NavItem key={item.label} item={item} className={styles.navLink} current={current} />
        ))}
      </nav>

      <ButtonLink href={links.diagnostico} size="sm" className={styles.cta}>
        Agenda tu diagnóstico
      </ButtonLink>

      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <details ref={menuRef} className={styles.menu} onKeyDown={handleMenuKey}>
        <summary className={styles.menuButton}>
          <span className={styles.burger} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Menú
        </summary>
        <div className={styles.menuPanel}>
          <NavItem
            item={{ label: 'Inicio', to: '/' }}
            className={styles.menuLink}
            onClick={closeMenu}
          />
          {navLinks.map(item => (
            <NavItem
              key={item.label}
              item={item}
              className={styles.menuLink}
              current={current}
              onClick={closeMenu}
            />
          ))}
          <ButtonLink href={links.diagnostico} className={styles.menuCta}>
            Agenda tu diagnóstico
          </ButtonLink>
        </div>
      </details>
    </div>
    </header>
  );
}
