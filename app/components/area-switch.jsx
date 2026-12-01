import { Link } from '@remix-run/react';
import styles from './area-switch.module.css';

const areas = [
  { id: 'agencia', label: 'Agencia', to: '/agencia' },
  { id: 'tecnologia', label: 'Tecnología', to: '/tecnologia' },
];

/** Interruptor Agencia / Tecnología bajo la cabecera de cada área. */
export function AreaSwitch({ current }) {
  return (
    <div className={styles.wrap}>
      <nav className={styles.switch} aria-label="Áreas de Visual Castle">
        {areas.map(area => (
          <Link
            key={area.id}
            to={area.to}
            className={styles.option}
            data-area={area.id}
            aria-current={area.id === current ? 'page' : undefined}
          >
            {area.label}
          </Link>
        ))}
      </nav>
      <span className={styles.note}>Dos áreas, un mismo equipo.</span>
    </div>
  );
}
