import { Link } from '@remix-run/react';
import styles from './button-link.module.css';

/**
 * Enlace con forma de botón. `variant`: primary (rojo), ghost (borde claro) o dark (negro).
 * Las URL absolutas abren en otra pestaña; las rutas internas usan el router.
 */
export function ButtonLink({ href, variant = 'primary', size = 'md', className, children }) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  if (/^https?:/.test(href)) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} to={href}>
      {children}
    </Link>
  );
}

/** Mismo aspecto, sin ser enlace: para usar dentro de una tarjeta que ya lo es. */
export function ButtonLook({ variant = 'primary', size = 'md', className, children }) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');
  return <span className={classes}>{children}</span>;
}
