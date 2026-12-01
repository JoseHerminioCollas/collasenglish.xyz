import type { Dictionary } from "../en";
import { site, cta, nav, whatsapp } from "./site";
import { home, faqs } from "./home";
import { grammar } from "./grammar";
import { tutorials } from "./tutorials";
import { about } from "./about";
import { contact } from "./contact";

// Texto en español del sitio, un archivo por sección. Debe tener la misma forma que ../en/.

const es: Dictionary = { site, cta, nav, whatsapp, home, faqs, grammar, tutorials, about, contact };

export default es;
