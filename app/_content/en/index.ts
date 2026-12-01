// English text for the site, one file per section. Spanish (../es/) must have the same shape.

import { site, nav, whatsapp } from "./site";
import { home, faqs } from "./home";
import { grammar } from "./grammar";
import { about } from "./about";
import { contact } from "./contact";

const en = { site, nav, whatsapp, home, faqs, grammar, about, contact };

export type Dictionary = typeof en;
export default en;
