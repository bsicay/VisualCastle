import { Link } from '@remix-run/react';
import { useRef, useState } from 'react';
import equipoToma from '~/assets/equipo-toma.jpg';
import grabacionChef from '~/assets/grabacion-chef.jpg';
import grabacionPlato from '~/assets/grabacion-plato.jpg';
import reelComensalPoster from '~/assets/reel-hwasanjung-comensal.jpg';
import reelComensal from '~/assets/reel-hwasanjung-comensal.mp4';
import reelMarcaPoster from '~/assets/reel-hwasanjung-marca.jpg';
import reelMarca from '~/assets/reel-hwasanjung-marca.mp4';
import reelPataNegraPoster from '~/assets/reel-pata-negra.jpg';
import reelPataNegra from '~/assets/reel-pata-negra.mp4';
import { AreaSwitch } from '~/components/area-switch';
import { ButtonLook } from '~/components/button-link';
import { ClosingCta } from '~/components/closing-cta';
import { SiteFooter } from '~/components/site-footer';
import { SiteHeader } from '~/components/site-header';
import { Tabs } from '~/components/tabs';
import layout from '~/styles/layout.module.css';
import { baseMeta } from '~/utils/meta';
import styles from './agencia.module.css';

export const meta = () =>
  baseMeta({
    title: 'Agencia',
    description:
      'Estrategia, producción audiovisual propia y pauta para que tu marca se vea a su nivel y genere consultas. Método C.A.S.T.L.E. y reporte mensual.',
    path: '/agencia',
  });

const servicios = [
  {
    title: 'Estrategia',
    text: 'Antes de publicar hacemos un diagnóstico y definimos qué tiene que lograr cada pieza.',
    img: grabacionChef,
    alt: 'Filmmaker grabando a un chef con estabilizador',
    position: '58% 50%',
  },
  {
    title: 'Producción propia',
    text: 'Foto, video y diseño hechos por nuestro equipo, con nuestro propio equipo técnico.',
    img: grabacionPlato,
    alt: 'Grabación de un plato en un restaurante',
  },
  {
    title: 'Pauta y medición',
    text: 'Campañas en Meta, Google Ads y programática para convertir la atención en consultas, con un reporte que dice qué funcionó y qué se ajusta.',
    img: equipoToma,
    alt: 'Equipo de Visual Castle preparando una toma',
    position: '34% 50%',
  },
];

const reels = [
  {
    client: 'Hwasanjung',
    kind: 'La experiencia de un comensal, contada por él mismo.',
    src: reelComensal,
    poster: reelComensalPoster,
  },
  {
    client: 'Hwasanjung',
    kind: 'Video de marca: el restaurante y su propuesta.',
    src: reelMarca,
    poster: reelMarcaPoster,
  },
  {
    client: 'Pata Negra',
    kind: 'Reel de servicio: corte de jamón en tu evento.',
    src: reelPataNegra,
    poster: reelPataNegraPoster,
  },
];

const fases = [
  {
    id: 'entender',
    n: '01',
    name: 'Entender',
    text: 'Diagnóstico de tu presencia digital, revisión de la marca y un moodboard para validar la dirección visual antes de producir.',
    steps: [
      ['C', 'Comprender el negocio'],
      ['A', 'Analizar oportunidades'],
    ],
  },
  {
    id: 'construir',
    n: '02',
    name: 'Construir',
    text: 'Plan de contenido y dirección visual aprobados por ti. Cada pieza tiene un objetivo antes de grabarse.',
    steps: [
      ['S', 'Sistematizar la estrategia'],
      ['T', 'Transformar la comunicación'],
    ],
  },
  {
    id: 'crecer',
    n: '03',
    name: 'Crecer',
    text: 'Producción, publicación y pauta, con ajustes mes a mes a partir del reporte.',
    steps: [
      ['L', 'Lanzar y optimizar'],
      ['E', 'Escalar resultados'],
    ],
  },
];

const metricasBase = [
  { label: 'Alcance', value: '24,500 personas', pct: 92 },
  { label: 'Interacciones', value: '1,860', pct: 64 },
  { label: 'Visitas al perfil', value: '920', pct: 48 },
  { label: 'Mensajes recibidos', value: '64', pct: 30 },
];

const metricasPauta = [
  { label: 'Consultas por pauta', value: '140', pct: 70, paid: true },
  { label: 'Costo por consulta', value: 'Q7.10', pct: 22, paid: true },
];

const planes = {
  organico: {
    label: 'Solo orgánico',
    sub: 'Plan de contenido orgánico',
    metrics: metricasBase,
    next: 'repetir el formato de reel con más visitas al perfil y probar un horario de publicación distinto.',
  },
  pauta: {
    label: 'Orgánico + pauta',
    sub: 'Plan con pauta en Meta',
    metrics: [...metricasBase, ...metricasPauta],
    next: 'mover presupuesto al anuncio con menor costo por consulta y grabar dos reels nuevos con el formato que más mensajes generó.',
  },
};

function Problema() {
  return (
    <section id="agencia" className={styles.problem} aria-labelledby="problema-titulo">
      <div className={`${layout.container} ${styles.problemGrid}`}>
        <h1 id="problema-titulo" className={`${layout.display} ${styles.problemTitle}`}>
          Publicar no es lo mismo que posicionar.
        </h1>
        <div className={styles.problemText}>
          <div className={layout.accentBar} />
          <p>
            Muchas empresas publican todos los días y su marca sigue sin distinguirse. Posicionar es
            lograr que la gente correcta te reconozca, entienda lo que ofreces y piense en ti cuando
            lo necesita.
          </p>
        </div>
      </div>
    </section>
  );
}

function QueHacemos() {
  return (
    <section
      id="que-hacemos"
      className={`${layout.container} ${styles.stack}`}
      aria-labelledby="que-hacemos-titulo"
    >
      <div className={layout.head}>
        <h2 id="que-hacemos-titulo" className={`${layout.title} ${styles.narrowTitle}`}>
          Hacemos que tu marca se vea, se entienda y se recuerde.
        </h2>
        <p className={layout.lead}>
          Estrategia, producción y pauta bajo una misma dirección visual y narrativa.
        </p>
      </div>
      <div className={styles.services}>
        {servicios.map((s, i) => (
          <article key={s.title} className={styles.service}>
            <div className={`${layout.photo} ${styles.servicePhoto}`}>
              <img src={s.img} alt={s.alt} loading="lazy" style={{ objectPosition: s.position }} />
            </div>
            <div className={styles.serviceText} data-first={i === 0 || undefined}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Resultados() {
  const videos = useRef([]);
  const [active, setActive] = useState(-1);

  // Solo un video suena a la vez.
  const handlePlay = index => {
    videos.current.forEach((video, i) => {
      if (video && i !== index && !video.paused) video.pause();
    });
    setActive(index);
  };

  return (
    <section id="resultados" className={layout.ruled} aria-labelledby="resultados-titulo">
      <div className={`${layout.container} ${styles.stack} ${styles.results}`}>
        <div className={layout.head}>
          <h2 id="resultados-titulo" className={layout.title}>
            El resultado final
          </h2>
          <p className={layout.lead}>
            Videos que planificamos, grabamos y editamos para nuestros clientes. Dale play con
            sonido.
          </p>
        </div>
        <div className={styles.reels}>
          {reels.map((reel, i) => (
            <article key={reel.src} className={styles.reel} data-active={active === i || undefined}>
              <div className={styles.reelFrame}>
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <video
                  ref={el => (videos.current[i] = el)}
                  src={reel.src}
                  poster={reel.poster}
                  controls
                  preload="none"
                  playsInline
                  onPlay={() => handlePlay(i)}
                  aria-label={`Video para ${reel.client}: ${reel.kind}`}
                />
              </div>
              <div className={styles.reelCaption}>
                <h3>{reel.client}</h3>
                <p>{reel.kind}</p>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.reelsHint}>Desliza para ver más videos.</p>
      </div>
    </section>
  );
}

function Metodo() {
  const [fase, setFase] = useState(fases[0].id);
  const activa = fases.find(f => f.id === fase);

  return (
    <section id="metodo" className={layout.dark} aria-labelledby="metodo-titulo">
      <div className={`${layout.container} ${styles.method}`}>
        <div className={layout.head}>
          <h2 id="metodo-titulo" className={layout.title}>
            Método C.A.S.T.L.E.
          </h2>
          <p className={layout.lead}>
            Seis pasos en tres fases. Así sabes qué pasa primero, qué después y cuándo ves
            resultados.
          </p>
        </div>

        <Tabs
          label="Fases del método"
          idPrefix="fase"
          items={fases}
          value={fase}
          onChange={setFase}
          listClassName={styles.phaseTabs}
          tabClassName={styles.phaseTab}
          renderTab={f => (
            <>
              <span className={styles.phaseNumber}>Fase {f.n}</span>
              <span className={styles.phaseName}>{f.name}</span>
            </>
          )}
        />

        <div className={styles.letters} aria-hidden="true">
          {fases.flatMap(f =>
            f.steps.map(([letter]) => (
              <div key={letter} className={styles.letter} data-on={f.id === fase || undefined}>
                <span>{letter}</span>
              </div>
            ))
          )}
        </div>

        <div
          role="tabpanel"
          id={`fase-panel-${activa.id}`}
          aria-labelledby={`fase-tab-${activa.id}`}
          className={styles.phasePanel}
        >
          {activa.steps.map(([letter, word]) => (
            <div key={letter} className={styles.step}>
              <span className={styles.stepLetter}>{letter}</span>
              <span className={styles.stepWord}>{word}</span>
            </div>
          ))}
          <p className={styles.phaseText}>{activa.text}</p>
        </div>
      </div>
    </section>
  );
}

function Reporte() {
  const [modo, setModo] = useState('pauta');
  const plan = planes[modo];

  return (
    <section id="reporte" className={`${layout.container} ${styles.report}`} aria-labelledby="reporte-titulo">
      <div className={styles.reportIntro}>
        <h2 id="reporte-titulo" className={layout.title}>
          Qué recibes cada mes
        </h2>
        <p>
          Un reporte con la métrica que acordamos desde el inicio: qué se hizo, qué se logró y qué
          se ajusta el próximo mes.
        </p>
        <p>
          Nosotros generamos atención y consultas. Tu equipo comercial las convierte en ventas. Lo
          dejamos claro desde la propuesta.
        </p>
        <div role="group" aria-label="Tipo de plan" className={styles.modes}>
          {Object.entries(planes).map(([id, p]) => (
            <button
              key={id}
              type="button"
              className={`${layout.plainButton} ${styles.mode}`}
              aria-pressed={modo === id}
              onClick={() => setModo(id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.reportCard}>
        <div className={styles.reportHead}>
          <div className={styles.reportTitle}>
            <h3>Reporte mensual</h3>
            <span>{plan.sub}</span>
          </div>
          <span className={styles.sampleBadge}>Datos de ejemplo</span>
        </div>
        <dl className={styles.metrics} key={modo}>
          {plan.metrics.map((m, i) => (
            <div key={m.label} className={styles.metric}>
              <div className={styles.metricRow}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
              <div className={styles.metricTrack} aria-hidden="true">
                <div
                  className={styles.metricBar}
                  data-paid={m.paid || undefined}
                  style={{ width: `${m.pct}%`, animationDelay: `${i * 0.08}s` }}
                />
              </div>
            </div>
          ))}
        </dl>
        <p className={styles.nextStep}>
          <strong>Próximo mes:</strong> {plan.next}
        </p>
      </div>
    </section>
  );
}

function SiguienteArea() {
  return (
    <Link className={styles.door} to="/tecnologia">
      <div className={styles.doorInner}>
        <div className={styles.doorText}>
          <span className={styles.doorKicker}>Sigue con la otra área</span>
          <span className={styles.doorTitle}>Tecnología: el software que construimos.</span>
          <span className={styles.doorLead}>
            Conoce Timetable, nuestros sitios web y los recorridos 360°.
          </span>
        </div>
        <ButtonLook variant="dark" size="lg">
          Entrar a Tecnología
        </ButtonLook>
      </div>
    </Link>
  );
}

export default function Agencia() {
  return (
    <div className={styles.page}>
      <SiteHeader current="agencia" />
      <AreaSwitch current="agencia" />
      <main id="contenido">
        <Problema />
        <QueHacemos />
        <Resultados />
        <Metodo />
        <Reporte />
        <ClosingCta />
        <SiguienteArea />
      </main>
      <SiteFooter />
    </div>
  );
}
