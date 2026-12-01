import type { Dictionary } from "../en";
import { site, nav, whatsapp } from "./site";
import { home, faqs } from "./home";
import { grammar } from "./grammar";
import { about } from "./about";
import { contact } from "./contact";

// Texto en español del sitio, un archivo por sección. Debe tener la misma forma que ../en/.

const es: Dictionary = { site, nav, whatsapp, home, faqs, grammar, about, contact };

export default es;
