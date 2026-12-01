// English text for the site, one file per section. Spanish (../es/) must have the same shape.

import { site, cta, nav, whatsapp } from "./site";
import { home, faqs } from "./home";
import { grammar } from "./grammar";
import { tutorials } from "./tutorials";
import { about } from "./about";
import { contact } from "./contact";

const en = { site, cta, nav, whatsapp, home, faqs, grammar, tutorials, about, contact };

export type Dictionary = typeof en;
export default en;
