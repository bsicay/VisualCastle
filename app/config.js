const whatsappNumber = '50248896134';

const whatsapp = text =>
  `https://wa.me/${whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const site = {
  name: 'Visual Castle',
  url: 'https://visualcastle.tech',
  description:
    'Agencia de crecimiento y producción digital en Guatemala, con un área de tecnología propia.',
  email: 'contacto@visualcastle.tech',
  whatsappDisplay: '+502 4889-6134',
  instagram: 'https://www.instagram.com/visual_castle',
  linkedin: 'https://www.linkedin.com/company/visual-castle',
  timetable: 'https://timetableteam.com',
};

export const links = {
  whatsapp: whatsapp(),
  diagnostico: whatsapp('Hola, quiero agendar un diagnóstico'),
  inmobiliaria: whatsapp('Hola, quiero solicitar una propuesta para mi proyecto inmobiliario'),
  tecnologia: whatsapp('Hola, quiero cotizar un proyecto de tecnología'),
};

export const navLinks = [
  { label: 'Agencia', to: '/agencia' },
  { label: 'Tecnología', to: '/tecnologia' },
  { label: 'Inmobiliarias', to: '/#inmobiliarias' },
  { label: 'Contacto', to: '#contacto' },
];
