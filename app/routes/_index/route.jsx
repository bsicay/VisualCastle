import { Link } from '@remix-run/react';
import { useEffect, useRef, useState } from 'react';
import equipoToma from '~/assets/equipo-toma.jpg';
import heroPoster from '~/assets/hero-poster.jpg';
import heroVideo from '~/assets/hero.mp4';
import logosClientes from '~/assets/logos-clientes.png';
import movilHwasanjung from '~/assets/movil-hwasanjung.jpg';
import movilTimetablePortada from '~/assets/movil-timetable-portada.jpg';
import movilTimetableVideo from '~/assets/movil-timetable-video.jpg';
import fondo from '~/assets/produccion-fondo.jpg';
import { ButtonLink, ButtonLook } from '~/components/button-link';
import { ClosingCta } from '~/components/closing-cta';
import { SiteFooter } from '~/components/site-footer';
import { SiteHeader } from '~/components/site-header';
import { links } from '~/config';
import layout from '~/styles/layout.module.css';
import { baseMeta } from '~/utils/meta';
import styles from './home.module.css';

export const meta = () =>
  baseMeta({
    title: 'No publicamos, posicionamos',
    path: '/',
  });

const historia = [
  {
    title: 'La idea',
    text: 'Un castillo para todo lo visual: un lugar donde viven la imagen, el contenido y, a futuro, la tecnología de una marca.',
  },
  {
    title: '2024',
    text: 'Nos dedicamos de lleno a producir y posicionar marcas en Guatemala, con equipo propio de foto, video, diseño y pauta.',
  },
  {
    title: 'Relaciones de largo plazo',
    text: 'A lo largo del camino hemos trabajado de cerca con restaurantes y comercios como Hwasanjung, Kimbab de Seo, Pata Negra y El Punto.',
  },
  {
    title: 'Timetable',
    text: 'Nuestro primer software propio: un sistema de reservaciones para negocios de servicios, construido por nuestro equipo.',
  },
  {
    title: 'Hoy',
    text: 'Dos áreas, Agencia y Tecnología, con un mismo equipo y una misma dirección.',
  },
];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </svg>
  );
}

function Hero() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React no siempre refleja `muted` como atributo; sin él el navegador bloquea el autoplay.
    video.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      setPaused(true);
    } else {
      video.play().catch(() => setPaused(true));
    }
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <section className={styles.hero} aria-labelledby="hero-titulo">
      <video
        ref={videoRef}
        className={styles.heroVideo}
        src={heroVideo}
        poster={heroPoster}
        autoPlay
        muted
        loop
        playsInline
        aria-label="Detrás de cámaras: el equipo de Visual Castle grabando con clientes"
      />
      <div className={styles.heroScrim} aria-hidden="true" />

      <div className={styles.heroContent}>
        <h1 id="hero-titulo" className={styles.heroTitle}>
          <span className={styles.rise}>
            No{' '}
            <span className={styles.struck}>
              publicamos,
              <span className={styles.strike} aria-hidden="true" />
            </span>
          </span>
          <span className={styles.rise} style={{ animationDelay: '.15s' }}>
            posicionamos.
          </span>
        </h1>
        <p className={`${styles.rise} ${styles.heroLead}`} style={{ animationDelay: '.3s' }}>
          Agencia de crecimiento y producción digital en Guatemala, con un área de tecnología
          propia.
        </p>
        <div className={`${styles.rise} ${styles.heroActions}`} style={{ animationDelay: '.45s' }}>
          <ButtonLink href={links.diagnostico}>Agenda tu diagnóstico</ButtonLink>
          <ButtonLink href="#areas" variant="ghost">
            Conoce nuestras áreas
          </ButtonLink>
          <button
            type="button"
            className={styles.videoToggle}
            onClick={toggleVideo}
            aria-label={paused ? 'Reproducir video' : 'Pausar video'}
          >
            {paused ? <PlayIcon /> : <PauseIcon />}
          </button>
        </div>
        <p className={`${styles.rise} ${styles.heroNote}`} style={{ animationDelay: '.6s' }}>
          El diagnóstico es gratuito. Ciudad de Guatemala, desde 2024.
        </p>
      </div>
    </section>
  );
}

function Historia() {
  return (
    <section id="historia" className={layout.dark} aria-labelledby="historia-titulo">
      <div className={`${layout.container} ${styles.historia}`}>
        <div className={styles.historiaText}>
          <h2 id="historia-titulo" className={layout.display}>
            Por qué existe Visual Castle
          </h2>
          <div className={layout.accentBar} />
          <p className={styles.historiaLead}>
            El nombre lo dice: un castillo para todo lo visual. Empezamos produciendo foto, video y
            contenido para negocios con un gran producto y una imagen digital que no estaba a su
            nivel.
          </p>
          <p className={styles.historiaBody}>
            Con los años el castillo creció. Sus fundadores, Raul Pizzati y Brandon Sicay,
            empezaron a construir software propio. Así nació Timetable, y con él nuestra área de
            tecnología.
          </p>
          <div className={`${layout.photo} ${styles.historiaPhoto}`}>
            <img src={equipoToma} alt="Equipo de Visual Castle preparando una toma" loading="lazy" />
          </div>
        </div>
        <ol className={styles.timeline}>
          {historia.map(item => (
            <li key={item.title} className={styles.milestone}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section id="areas" className={layout.ruled} aria-labelledby="areas-titulo">
      <div className={`${layout.head} ${styles.areasHead}`}>
        <h2 id="areas-titulo" className={layout.display}>
          Dos áreas.
          <br />
          Un mismo equipo.
        </h2>
        <p className={styles.areasLead}>
          Recorre las dos antes de decidir. En proyectos como los inmobiliarios, trabajan juntas.
        </p>
      </div>
      <div className={styles.areas}>
        <Link className={`${styles.area} ${styles.areaAgencia}`} to="/agencia">
          <img className={styles.areaImg} src={fondo} alt="" loading="lazy" />
          <div className={styles.areaBody}>
            <div className={styles.areaBar} />
            <span className={styles.areaName}>Agencia</span>
            <span className={styles.areaText}>
              Estrategia, producción audiovisual y pauta para que tu marca se vea a su nivel y
              genere consultas.
            </span>
            <span className={styles.tags}>
              <span>Método C.A.S.T.L.E.</span>
              <span>Producción propia</span>
              <span>Reporte mensual</span>
            </span>
            <ButtonLook className={styles.areaButton}>Entrar a Agencia</ButtonLook>
          </div>
        </Link>

        <Link className={`${styles.area} ${styles.areaTecnologia}`} to="/tecnologia">
          <figure className={styles.phonesFigure}>
            <div className={styles.phones}>
              <div className={`${styles.phone} ${styles.phoneLeft}`}>
                <img src={movilHwasanjung} alt="Sitio de Hwasanjung en un teléfono" loading="lazy" />
              </div>
              <div className={`${styles.phone} ${styles.phoneRight}`}>
                <img
                  src={movilTimetableVideo}
                  alt="Sección de video explicativo del sitio de Timetable en un teléfono"
                  loading="lazy"
                />
              </div>
              <div className={`${styles.phone} ${styles.phoneCenter}`}>
                <img
                  src={movilTimetablePortada}
                  alt="Portada del sitio de Timetable en un teléfono"
                  loading="lazy"
                />
              </div>
            </div>
            <figcaption>Timetable y Hwasanjung, hechos por nuestro equipo.</figcaption>
          </figure>
          <div className={styles.areaBody}>
            <div className={styles.areaBar} />
            <span className={`${styles.areaName} ${styles.areaNameTech}`}>Tecnología</span>
            <span className={styles.areaText}>
              Software propio, sitios web y recorridos 360°, construidos por el mismo equipo que
              cuida tu imagen.
            </span>
            <span className={styles.tags}>
              <span>Timetable</span>
              <span>Sitios web</span>
              <span>Recorridos 360°</span>
            </span>
            <ButtonLook variant="dark" className={styles.areaButton}>
              Entrar a Tecnología
            </ButtonLook>
          </div>
        </Link>
      </div>
    </section>
  );
}

function ParaQuien() {
  return (
    <section id="inmobiliarias" className={layout.dark} aria-labelledby="para-quien-titulo">
      <div className={`${layout.container} ${styles.audience}`}>
        <h2 id="para-quien-titulo" className={layout.title}>
          Para quién trabajamos
        </h2>
        <div className={styles.audienceGrid}>
          <article className={styles.audienceCard}>
            <h3>Negocios en crecimiento</h3>
            <p>
              Restaurantes, comercios y servicios que ya venden y ya publican, y quieren que su
              marca se vea al nivel de su negocio y saber qué les está funcionando.
            </p>
            <a href={links.diagnostico} target="_blank" rel="noopener noreferrer">
              Agenda tu diagnóstico
            </a>
          </article>
          <article className={`${styles.audienceCard} ${styles.audienceFeatured}`}>
            <h3>Inmobiliarias y desarrolladoras</h3>
            <p>
              Aquí trabajan juntas las dos áreas: video, fotografía, recorrido 360°, sitio del
              proyecto y campañas de consultas para tu equipo de ventas.
            </p>
            <a href={links.inmobiliaria} target="_blank" rel="noopener noreferrer">
              Solicita una propuesta
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Clientes() {
  return (
    <section className={styles.clients} aria-labelledby="clientes-titulo">
      <div className={styles.clientsInner}>
        <h2 id="clientes-titulo" className={styles.clientsTitle}>
          Marcas con las que hemos trabajado
        </h2>
        <div className={styles.logos}>
          <div className={styles.logosTrack}>
            <img
              src={logosClientes}
              alt="Logos de El Punto, Orange Home, Hwasanjung, Pata Negra, Kimbab de Seo y Serblinda"
              loading="lazy"
            />
            <img className={styles.logosDup} src={logosClientes} alt="" aria-hidden="true" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className={styles.page}>
      <SiteHeader overlay />
      <main id="contenido">
        <Hero />
        <Historia />
        <Areas />
        <ParaQuien />
        <Clientes />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
