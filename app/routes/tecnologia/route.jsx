import { Link } from '@remix-run/react';
import { useState } from 'react';
import grabacionChef from '~/assets/grabacion-chef.jpg';
import logoTimetable from '~/assets/logo-timetable.webp';
import panoramica from '~/assets/panoramica-restaurante.jpg';
import { AreaSwitch } from '~/components/area-switch';
import { ButtonLink, ButtonLook } from '~/components/button-link';
import { CastleMark } from '~/components/castle-mark';
import { SiteFooter } from '~/components/site-footer';
import { SiteHeader } from '~/components/site-header';
import { Tabs } from '~/components/tabs';
import { links, site } from '~/config';
import layout from '~/styles/layout.module.css';
import { baseMeta } from '~/utils/meta';
import styles from './tecnologia.module.css';

export const meta = () =>
  baseMeta({
    title: 'Tecnología',
    description:
      'Software propio, sitios web y recorridos 360°. Conoce Timetable, el sistema de reservaciones que construye el equipo de Visual Castle.',
    path: '/tecnologia',
  });

const vistas = [
  {
    id: 'agenda',
    header: 'Agenda',
    title: 'Agenda por colaborador',
    text: 'Cada persona tiene su columna y ves de un vistazo quién tiene espacio.',
  },
  {
    id: 'reserva',
    header: 'Nueva reservación',
    title: 'Varios servicios en una reservación',
    text: 'Sabes desde el inicio cuánto tiempo bloquear y cuánto cobrar.',
  },
  {
    id: 'ingresos',
    header: 'Ingresos',
    title: 'Ingresos del día',
    text: 'Cierras cada día sabiendo cuánto entró.',
  },
];

// Datos de ejemplo para la vista ilustrativa. `tone` elige el color del bloque.
const agenda = [
  {
    name: 'Lucía',
    slots: [
      ['9:00', 'Corte', 'blush', 72],
      ['10:30', 'Tinte', 'sand', 104],
      ['12:00', 'Peinado', 'blush', 72],
    ],
  },
  {
    name: 'Sofía',
    slots: [
      ['9:00', 'Manicure', 'green', 72],
      ['10:00', 'Libre', 'free', 72],
      ['11:30', 'Pedicura', 'green', 88],
    ],
  },
  {
    name: 'Marta',
    slots: [
      ['9:00', 'Pestañas', 'brown', 104],
      ['11:00', 'Cejas', 'blush', 64],
      ['12:00', 'Uñas', 'sand', 72],
    ],
  },
];

const combo = [
  ['Uñas', '60 min', 'blush'],
  ['Pestañas', '90 min', 'sand'],
  ['Pedicura', '45 min', 'mint'],
];

const semana = [
  ['L', 'Lunes', 45],
  ['M', 'Martes', 60],
  ['M', 'Miércoles', 52],
  ['J', 'Jueves', 70],
  ['V', 'Viernes', 88],
  ['S', 'Sábado', 96],
];

const sitios = [
  { name: 'hwasanjung.com', href: 'https://hwasanjung.com', kind: 'Restaurante' },
  { name: 'timetableteam.com', href: site.timetable, kind: 'Producto propio' },
  { name: 'Orange Home', kind: 'Inmobiliaria' },
];

function VistaAgenda() {
  return (
    <div className={styles.agenda}>
      {agenda.map(col => (
        <div key={col.name} className={styles.agendaCol}>
          <span className={styles.agendaName}>{col.name}</span>
          {col.slots.map(([time, label, tone, h]) => (
            <div
              key={time}
              className={`${styles.slot} ${styles.pop}`}
              data-tone={tone}
              style={{ minHeight: h }}
            >
              <strong>{time}</strong>
              {label}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function VistaReserva() {
  return (
    <div className={styles.booking}>
      <span className={styles.mockMuted}>Una reservación · Carla</span>
      {combo.map(([name, min, tone]) => (
        <div key={name} className={`${styles.bookingItem} ${styles.pop}`} data-tone={tone}>
          <span>{name}</span>
          <span>{min}</span>
        </div>
      ))}
      <div className={styles.bookingTotal}>
        <span className={styles.mockMuted}>Tiempo que se bloquea</span>
        <span className={styles.bookingTime}>3 h 15 min</span>
      </div>
      <div className={styles.bookingNote}>Después: 15 min de aire antes del siguiente cliente</div>
    </div>
  );
}

function VistaIngresos() {
  return (
    <div className={styles.income}>
      <span className={styles.mockMuted}>Ingresos de la semana</span>
      <div className={styles.bars}>
        {semana.map(([day, dayName, h], i) => (
          <div key={dayName} className={styles.barCol} data-peak={i === 4 || undefined}>
            <div className={styles.bar} style={{ height: `${h}%` }} />
            <abbr title={dayName}>{day}</abbr>
          </div>
        ))}
      </div>
    </div>
  );
}

function Timetable() {
  const [vista, setVista] = useState('agenda');
  const activa = vistas.find(v => v.id === vista);

  return (
    <div className={styles.timetable}>
      <div className={styles.ttLeft}>
        <img className={styles.ttLogo} src={logoTimetable} alt="Timetable" width="220" />
        <p className={styles.ttLead}>
          Agenda, reservaciones y control del día en un solo lugar, para salones, estudios y
          negocios que trabajan con citas.
        </p>
        <Tabs
          label="Funciones de Timetable"
          idPrefix="tt"
          items={vistas}
          value={vista}
          onChange={setVista}
          listClassName={styles.ttTabs}
          tabClassName={styles.ttTab}
          renderTab={v => (
            <>
              <span className={styles.ttTabTitle}>{v.title}</span>
              <span className={styles.ttTabText}>{v.text}</span>
            </>
          )}
        />
        <a
          className={styles.ttLink}
          href={site.timetable}
          target="_blank"
          rel="noopener noreferrer"
        >
          Conoce Timetable en timetableteam.com
        </a>
      </div>

      <figure className={styles.mockFigure}>
        <div
          role="tabpanel"
          id={`tt-panel-${activa.id}`}
          aria-labelledby={`tt-tab-${activa.id}`}
          className={styles.mock}
        >
          <div className={styles.mockBar}>
            <span>{activa.header}</span>
            <span className={styles.mockDate}>Viernes 19 de diciembre</span>
          </div>
          <div className={styles.mockBody} key={vista}>
            {vista === 'agenda' && <VistaAgenda />}
            {vista === 'reserva' && <VistaReserva />}
            {vista === 'ingresos' && <VistaIngresos />}
          </div>
        </div>
        <figcaption>Vista ilustrativa de la interfaz. Nombres y datos de ejemplo.</figcaption>
      </figure>
    </div>
  );
}

function Recorrido360() {
  const [pan, setPan] = useState(35);

  return (
    <article className={styles.card}>
      <h3>Fotografía y recorridos 360°</h3>
      <div className={styles.pano}>
        <img
          src={panoramica}
          alt="Vista panorámica de un restaurante durante una grabación"
          loading="lazy"
          style={{ transform: `translateX(-${(pan * 0.4118).toFixed(2)}%)` }}
        />
        <span className={styles.panoBadge}>Demostración 360°</span>
      </div>
      <div className={styles.panControl}>
        <label htmlFor="vc-pan">Gira la vista</label>
        <input
          id="vc-pan"
          type="range"
          min="0"
          max="100"
          value={pan}
          onChange={event => setPan(Number(event.target.value))}
        />
      </div>
      <p>
        Para proyectos inmobiliarios y espacios que tu cliente necesita conocer antes de visitarlos.
        Proyecto realizado: Orange Home.
      </p>
    </article>
  );
}

function SitiosWeb() {
  return (
    <article className={styles.card}>
      <h3>Sitios web</h3>
      <p className={styles.grow}>
        Diseño y desarrollo de sitios para presentar tu negocio y recibir contactos, con la misma
        dirección visual de tu marca.
      </p>
      <ul className={styles.sites}>
        {sitios.map(s => (
          <li key={s.name}>
            {s.href ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                <span className={styles.siteName}>{s.name}</span>
                <span className={styles.siteKind}>{s.kind}</span>
              </a>
            ) : (
              <span className={styles.siteRow}>
                <span className={styles.siteName}>{s.name}</span>
                <span className={styles.siteKind}>{s.kind}</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

function SiguienteArea() {
  return (
    <Link className={styles.door} to="/agencia">
      <img className={styles.doorImg} src={grabacionChef} alt="" loading="lazy" />
      <div className={styles.doorInner}>
        <div className={styles.doorText}>
          <span className={styles.doorKicker}>Sigue con la otra área</span>
          <span className={styles.doorTitle}>Agencia: cómo posicionamos tu marca.</span>
          <span className={styles.doorLead}>
            Estrategia, producción propia, el método C.A.S.T.L.E. y lo que recibes cada mes.
          </span>
        </div>
        <ButtonLook size="lg">Entrar a Agencia</ButtonLook>
      </div>
    </Link>
  );
}

export default function Tecnologia() {
  return (
    <div className={styles.page}>
      <SiteHeader current="tecnologia" />
      <AreaSwitch current="tecnologia" />
      <main id="contenido">
        <section id="tecnologia" className={styles.tech} aria-labelledby="tech-titulo">
          <div className={`${layout.container} ${styles.techInner}`}>
            <div className={styles.kicker}>
              <CastleMark className={styles.kickerMark} />
              <span>Visual Castle Tech</span>
            </div>
            <div className={styles.intro}>
              <h1 id="tech-titulo" className={styles.title}>
                Construimos software que usan negocios reales.
              </h1>
              <p>
                Nuestro producto más avanzado es Timetable, un sistema de reservaciones para
                negocios de servicios. Lo diseñamos, lo programamos y lo seguimos mejorando con
                nuestro propio equipo.
              </p>
            </div>

            <Timetable />

            <div className={styles.cards}>
              <Recorrido360 />
              <SitiosWeb />
            </div>

            <div className={styles.quote}>
              <p>
                ¿Tienes un proyecto de software, sitio web o recorrido 360°? Cuéntanos y te
                enviamos una cotización.
              </p>
              <ButtonLink href={links.tecnologia} variant="dark">
                Cotiza tu proyecto
              </ButtonLink>
            </div>
          </div>
        </section>
        <SiguienteArea />
      </main>
      <SiteFooter />
    </div>
  );
}
