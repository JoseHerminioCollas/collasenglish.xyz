import type { Dictionary } from "../en";

// Texto en español del sitio: datos del sitio, navegación y WhatsApp. Debe tener la misma forma que ../en/site.ts.

export const site: Dictionary["site"] = {
  title: "Clases de inglés en Cusco o en línea con José Collas",
  description:
    "Clases de inglés personalizadas, uno a uno, para adultos de todos los niveles, con José Collas, profesor nativo de inglés especializado en hispanohablantes: inglés para el trabajo y preparación para exámenes, en la región Cusco o en línea. Evaluación gratuita de 15 minutos.",
  ogTitle: "Collas English - Aprende inglés con José Collas",
  ogDescription:
    "Clases de inglés uno a uno para adultos de todos los niveles, especializadas en hispanohablantes, en Cusco o en línea: inglés para el trabajo y preparación para exámenes. Evaluación gratuita de 15 minutos.",
  ogLocale: "es_PE",
  keywords: [
    "clases de inglés",
    "clases de inglés en Cusco",
    "clases de inglés en Perú",
    "clases de inglés en línea",
    "clases de inglés online",
    "profesor de inglés",
    "profesor de inglés nativo",
    "inglés para negocios",
    "inglés para el trabajo",
    "preparación para exámenes de inglés",
    "clases de inglés personalizadas",
    "José Collas",
    "TEFL",
  ],
  tagline: "Aprende inglés con José Collas",
  footer:
    "Collas English, José Collas, profesor de inglés. Todos los derechos reservados.",
};

// Recuadro «Reserva tu evaluación gratuita» en el pie de todas las páginas, menos la de contacto.
export const cta: Dictionary["cta"] = {
  text: "Reserva una evaluación gratuita de 15 minutos con José: clases uno a uno para todos los niveles, en Cusco o en línea.",
  button: "Reserva tu evaluación gratuita",
};

export const nav: Dictionary["nav"] = {
  home: "Inicio",
  grammar: "Gramática",
  tutorials: "Tutoriales",
  quizzes: "Cuestionarios",
  about: "Sobre José",
  contact: "Contacto",
};

export const whatsapp: Dictionary["whatsapp"] = {
  message:
    "Hola José, me gustaría una evaluación gratuita de inglés de 15 minutos.",
  label: "WhatsApp",
};
