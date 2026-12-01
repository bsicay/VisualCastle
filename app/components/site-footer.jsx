import logo from '~/assets/logo-visual-castle.png';
import { links, site } from '~/config';
import styles from './site-footer.module.css';

export function SiteFooter() {
  return (
    <footer id="contacto" className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.about}>
          <img
            className={styles.logo}
            src={logo}
            alt="Visual Castle"
            width="96"
            height="96"
            loading="lazy"
          />
          <p>
            Agencia de crecimiento y producción digital, con tecnología propia. Ciudad de
            Guatemala.
          </p>
        </div>
        <div className={styles.column}>
          <h2 className={styles.heading}>Contacto</h2>
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp {site.whatsappDisplay}
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className={styles.column}>
          <h2 className={styles.heading}>Síguenos</h2>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <p className={styles.legal}>© {new Date().getFullYear()} Visual Castle</p>
    </footer>
  );
}
