import type { Dictionary } from "../en";

// Texto en español del sitio: lista de tutoriales y páginas de tutorial. Debe tener la misma forma que ../en/tutorials.ts.

export const tutorials: Dictionary["tutorials"] = {
  metaTitle: "Tutoriales de inglés para hispanohablantes, de A1 a C2 | Collas English",
  metaDescription:
    "Lecciones de inglés gratuitas para hispanohablantes, por José Collas, marcadas por nivel de A1 a C2: la gramática explicada paso a paso y lecciones para practicar inglés en situaciones reales.",
  h1: "Tutoriales",
  intro:
    "Lecciones cortas de inglés para hispanohablantes, cada una marcada con su nivel (mira «Niveles: por dónde empezar» más abajo). Algunas explican la gramática paso a paso; otras son lecciones completas, con un objetivo de gramática y uno de conversación: conecta con una situación real, practica con ejercicios cortos, activa el idioma hablando de ti y repasa al final. Cada tutorial enlaza con los términos de la guía de gramática que usa.",
  covers: "Trata sobre",
  backToIndex: "← Tutoriales",
  levelsLabel: "Nivel",
  levels: {
    a1: {
      name: "A1 Principiante",
      title: "Puedes usar frases de todos los días, presentarte y hacer preguntas sencillas.",
      start: "Empieza aquí si eres nuevo en el inglés o solo conoces algunas palabras y frases.",
    },
    a2: {
      name: "A2 Básico",
      title: "Puedes hablar de tu vida diaria, tu familia y dónde vives con oraciones sencillas.",
      start: "Empieza aquí si puedes presentarte y responder preguntas sencillas, pero las conversaciones largas te cuestan.",
    },
    b1: {
      name: "B1 Intermedio",
      title: "Te defiendes en la mayoría de situaciones diarias y puedes hablar de tus experiencias y planes.",
      start: "Empieza aquí si puedes hablar de tu día, tu trabajo y tus planes, pero a menudo te detienes a buscar palabras.",
    },
    b2: {
      name: "B2 Intermedio alto",
      title: "Puedes conversar con hablantes nativos con cierta soltura y dar tu opinión sobre muchos temas.",
      start: "Empieza aquí si entiendes la mayoría de las conversaciones y quieres sonar más natural y cometer menos errores.",
    },
    c1: {
      name: "C1 Avanzado",
      title: "Te expresas con fluidez en el trabajo y los estudios, y entiendes textos largos y difíciles.",
      start: "Empieza aquí si hablas con soltura y quieres pulir tu inglés para el trabajo, los estudios o un examen.",
    },
    c2: {
      name: "C2 Dominio",
      title: "Entiendes casi todo lo que oyes o lees y puedes expresar matices finos.",
      start: "Empieza aquí si tu inglés está cerca del de un hablante nativo y quieres trabajar los detalles finos.",
    },
  },
  timeLabel: "Tiempo",
  targetLabel: "Lenguaje",
  watchLabel: "Cuidado con",
  topicsLabel: "Tema",
  topics: {
    "daily-life": { name: "Vida diaria", title: "Rutinas, costumbres y lo que haces todos los días." },
    "home-and-neighborhood": { name: "Casa y barrio", title: "Donde vives: tu casa, tu calle y tu ciudad." },
    "free-time": { name: "Tiempo libre", title: "Fines de semana, pasatiempos, deportes y salidas." },
    "travel-and-vacations": { name: "Viajes y vacaciones", title: "Viajes, tours, hoteles y cómo moverse." },
    "restaurants-and-food": { name: "Restaurantes y comida", title: "Pedir, cocinar y hablar de comida." },
    "shopping-and-selling": { name: "Compras y ventas", title: "Comprar y vender: ropa, precios, tallas y atender a clientes." },
    work: { name: "Trabajo", title: "Empleos, el lugar de trabajo, reuniones y hablar con colegas." },
  },
  levelsTitle: "Niveles: por dónde empezar",
  levelsToggle: "Mostrar u ocultar qué significa cada nivel y por cuál empezar",
  levelsIntro:
    "Cada tutorial está marcado con su nivel. Los niveles van de A1 (principiante) a C2 (dominio); son los niveles del MCER (Marco Común Europeo de Referencia) que usan la mayoría de cursos y exámenes de inglés. Busca el nivel que se parece a ti:",
  levelsNotSure:
    "¿No estás seguro? Empieza un nivel por debajo del que crees tener: las lecciones fáciles te dan confianza y puedes subir rápido. O pregúntale a José:",
  levelsNotSureLink: "reserva una evaluación de nivel gratuita",
  quizTitle: "Cuestionario",
  quizInvite:
    "Comprueba lo que aprendiste en este tutorial: completa los espacios, elige las respuestas correctas y luego mira tu puntaje y las explicaciones.",
  quizLink: "Haz el cuestionario",
  quizLinkTitle: "Abrir el cuestionario de este tutorial: completa los espacios y elige las respuestas correctas",
  quizBack: "← Volver al tutorial",
  quizTutorialLabel: "Tutorial",
  quizCheck: "Revisar respuestas",
  quizCheckTitle: "Revisar todas tus respuestas, ver tu puntaje y leer por qué cada respuesta es la correcta",
  quizRetry: "Intentar de nuevo",
  quizRetryTitle: "Borrar todas tus respuestas y empezar el cuestionario de nuevo",
  quizChooseTitle: "Elegir «{option}» como tu respuesta",
  quizGapLabel: "Tu respuesta a la pregunta {item}",
  quizCorrect: "¡Correcto!",
  quizAnswerIs: "La respuesta es:",
  quizCapitals: "Revisa las mayúsculas: en inglés se usa mayúscula solo al inicio de la oración (y en nombres y en I).",
  quizScore: "Respondiste correctamente {score} de {total} preguntas.",
  quizzesMetaTitle: "Cuestionarios de inglés para hispanohablantes, de A1 a C2 | Collas English",
  quizzesMetaDescription:
    "Cuestionarios de inglés gratuitos para hispanohablantes, por José Collas: completa los espacios y elige las respuestas correctas, y luego mira tu puntaje con una explicación para cada respuesta. Un cuestionario por cada tutorial.",
  quizzesH1: "Cuestionarios",
  quizzesIntro:
    "Pon a prueba tu inglés con un cuestionario corto. Cada uno acompaña a un tutorial: completa los espacios, elige las respuestas correctas y luego mira tu puntaje y por qué cada respuesta es la correcta. Haz primero el tutorial, o prueba el cuestionario para ver si lo necesitas.",
  quizQuestions: "{count} preguntas",
  quizUnanswered: "Preguntas sin respuesta: {count}. Igual puedes revisar: cuentan como incorrectas.",
};
