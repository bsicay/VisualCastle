import fondo from '~/assets/produccion-fondo.jpg';
import { links } from '~/config';
import { ButtonLink } from './button-link';
import styles from './closing-cta.module.css';

/** Cierre común: invitación al diagnóstico gratuito. */
export function ClosingCta() {
  return (
    <section className={styles.section} aria-labelledby="cierre-titulo">
      <img className={styles.backdrop} src={fondo} alt="" loading="lazy" />
      <div className={styles.inner}>
        <h2 id="cierre-titulo" className={styles.title}>
          ¿Qué está diciendo hoy tu marca?
        </h2>
        <p className={styles.text}>
          Revisamos contigo cómo te ven tus clientes y qué necesitas para posicionarte. El
          diagnóstico es gratuito.
        </p>
        <ButtonLink href={links.diagnostico} size="lg">
          Agenda tu diagnóstico
        </ButtonLink>
      </div>
    </section>
  );
}
