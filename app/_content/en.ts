// English text for the site. Spanish (es.ts) must have the same shape.

const en = {
  site: {
    title: "English Classes in Cusco or Online with Jose Collas",
    description:
      "One-on-one English classes for adults, all levels, with Jose Collas, a native English teacher who specializes in Spanish speakers: business English and exam preparation, in the Cusco region or online. Free 15-minute assessment.",
    ogTitle: "Collas English - Learn English with Jose Collas",
    ogDescription:
      "One-on-one English classes for adults, all levels, specializing in Spanish speakers, in Cusco or online: business English and exam preparation. Free 15-minute assessment.",
    ogLocale: "en_US",
    keywords: [
      "learn English online",
      "English classes in Peru",
      "English classes in Cusco",
      "business English",
      "English exam preparation",
      "one-on-one English classes",
      "English for Spanish speakers",
      "English teacher",
      "Jose Collas",
      "TEFL",
      "ESL",
    ],
    tagline: "Learn English with Jose Collas",
    footer: "Collas English, Jose Collas, English Teacher. All rights reserved.",
  },
  nav: {
    home: "Home",
    grammar: "Grammar",
    about: "About Jose",
    contact: "Contact",
  },
  whatsapp: {
    message: "Hi Jose, I'd like a free 15-minute English starter assessment.",
    label: "WhatsApp",
  },
  home: {
    h1: "English classes with Jose Collas, in Cusco or online",
    intro:
      "One-on-one English for adults at every level, with a native, TEFL-certified teacher who specializes in Spanish speakers: business English and exam preparation. Start with a free 15-minute assessment.",
    ctaBook: "Book your free assessment",
    ctaWhatsapp: "Message Jose on WhatsApp",
    offersTitle: "What Jose offers",
    offers: [
      {
        title: "One-on-one classes",
        text: "Every class is just you and Jose, planned around your goals, your level and your schedule.",
      },
      {
        title: "Business English",
        text: "Meetings, emails, presentations and phone calls: the English you need at work.",
      },
      {
        title: "Exam preparation",
        text: "Practice and strategy for English exams, focused on the skills the exam tests.",
      },
      {
        title: "Specialist in Spanish speakers",
        text: "Jose knows the mistakes Spanish speakers make and how to fix them, and can explain in Spanish when you get stuck. Learners from every language background are welcome.",
      },
      {
        title: "All levels",
        text: "From complete beginner to advanced. The free assessment finds your level, and classes start from there.",
      },
      {
        title: "In Cusco or online",
        text: "Meet in person in the Cusco region, or take your classes online from anywhere.",
      },
    ],
    scheduleTitle: "Class times",
    schedule: [
      { days: "Monday – Friday", hours: "6:00 AM – 10:00 PM" },
      { days: "Saturday", hours: "9:00 AM – 3:00 PM" },
    ],
    scheduleNote:
      "All times are Peru time (PET, UTC−5). Online students in other time zones are welcome: message Jose to find a time that works for you.",
    teflTitle: "TEFL-certified teacher",
    teflText:
      "Jose holds a diploma in Teaching English as a Foreign Language (TEFL) from Máximo Nivel (September 2026), a 150-hour course with practical teaching experience.",
    teflLink: "More about Jose",
    stepsTitle: "How to start",
    steps: [
      {
        title: "Get in touch",
        text: "Send a message on WhatsApp or through the contact form.",
      },
      {
        title: "Free 15-minute assessment",
        text: "A short conversation to find your level and talk about your goals.",
      },
      {
        title: "Your plan",
        text: "Jose suggests a class plan and schedule that fits you.",
      },
    ],
    faqTitle: "Frequently asked questions",
    pricesTitle: "Prices",
    pricesText:
      "Prices depend on how often you take classes and whether they are in person or online. Ask Jose after your free assessment, or send a message any time.",
    ctaContact: "Contact Jose",
    ctaAbout: "About Jose",
  },
  faqs: [
    {
      question: "Are the classes online or in person?",
      answer:
        "Both. Jose teaches in person in the Cusco region, and online by video call for students anywhere in Peru or the world.",
    },
    {
      question: "Who are the classes for?",
      answer:
        "Adults at any level who want one-on-one English classes, especially English for work (meetings, emails, presentations, interviews) and preparation for English exams. Jose specializes in teaching Spanish speakers, and learners from every language background are welcome.",
    },
    {
      question: "What level do I need?",
      answer:
        "Any level, from complete beginner to advanced. The free assessment finds your level, and classes start from there.",
    },
    {
      question: "What happens in the free 15-minute assessment?",
      answer:
        "A short, relaxed conversation in English. Jose finds your level, asks about your goals, and suggests a class plan. It is free, with no obligation to sign up.",
    },
    {
      question: "Which English exams do you prepare students for?",
      answer:
        "Tell Jose which exam you are preparing for and your date. Classes focus on the skills that exam tests, with practice tasks and strategy.",
    },
    {
      question: "Does Jose speak Spanish?",
      answer:
        "Yes. Jose specializes in teaching Spanish speakers. Classes are in English, and when you get stuck Jose explains in Spanish. He knows the mistakes Spanish speakers often make and how to fix them.",
    },
    {
      question: "I don't speak Spanish. Can I still take classes?",
      answer:
        "Yes. Classes are in English, and Jose adapts them to each student's first language, goals and level.",
    },
    {
      question: "How much do classes cost?",
      answer:
        "Prices depend on how often you take classes and whether they are in person or online. Jose will tell you after your free assessment, or you can ask on WhatsApp any time.",
    },
    {
      question: "When can I take classes?",
      answer:
        "Monday to Friday 6:00 AM to 10:00 PM and Saturday 9:00 AM to 3:00 PM, Peru time (PET, UTC−5). Online students in other time zones can message Jose to find a time.",
    },
    {
      question: "How do I start?",
      answer:
        "Send Jose a message on WhatsApp or use the contact form to book your free 15-minute assessment.",
    },
  ],
  // Lesson sections: same shape for every section (see SECTIONS in app/_lib/i18n.ts).
  grammar: {
    metaTitle: "English Grammar Guide for Spanish Speakers | Collas English",
    metaDescription:
      "A free English grammar reference for Spanish speakers by Jose Collas: word classes, comparison, tenses, moods, phrases, clauses, sentences, and how English differs from Spanish, with short definitions and examples.",
    h1: "English grammar guide",
    intro:
      "Grammar is the set of rules for combining words into phrases and sentences that carry meaning. Below are the building blocks of English grammar, each with a short definition and an example.",
    outline: [
      {
        title: "Word classes",
        intro: "Every word in a sentence belongs to a class, also called a part of speech.",
        items: [
          { term: "Noun", definition: "A word for a person, place, thing or idea.", example: "teacher, Cusco, book, happiness" },
          { term: "Pronoun", definition: "A word that takes the place of a noun. English sentences always need a subject, so the pronoun can't be dropped as it often is in Spanish.", example: "I, you, she, it, them, mine, myself" },
          {
            term: "Grammatical person",
            definition: "Who a pronoun or verb refers to: the speaker (first person), the listener (second person), or anyone or anything else (third person). In the present simple, only the third person singular changes: it adds -s. English has one \"you\" for tú, usted, ustedes and vosotros.",
            example: "I work, you work, she works, they work",
            groups: [
              { label: "First person (the speaker)", words: "singular: I, me, my, mine · plural: we, us, our, ours" },
              { label: "Second person (the listener)", words: "singular and plural: you, your, yours" },
              { label: "Third person (anyone or anything else)", words: "singular: he, she, it, him, her, his, its · plural: they, them, their, theirs" },
            ],
          },
          { term: "Article", definition: "A, an or the, before a noun. It shows whether you mean something specific or not.", example: "a book, an apple, the teacher" },
          { term: "Determiner", definition: "A word before a noun that says which one or how much.", example: "this, my, some, every, many" },
          { term: "Adjective", definition: "A word that describes a noun. It usually goes before the noun and never changes for plural.", example: "a big house, two interesting books" },
          { term: "Adverb", definition: "A word that describes a verb, an adjective or another adverb: how, when, where or how often.", example: "quickly, very, often, here" },
          { term: "Verb", definition: "A word for an action or a state.", example: "work, go, be, know" },
          { term: "Auxiliary verb", definition: "Be, do or have, used with a main verb to make tenses, questions and negatives.", example: "She is working. Do you like it? I have finished." },
          {
            term: "Preposition",
            definition: "A word that shows a relationship of time, place, direction or another connection between words.",
            example: "in, on, at, to, from",
            groups: [
              { label: "Time", words: "at, on, in, before, after, during, since, until, for, by" },
              { label: "Place and location", words: "in, on, at, under, over, above, below, beside, between, among, behind, near, inside" },
              { label: "Direction and movement", words: "to, toward, into, onto, from, through, across, along, up, down, past" },
              { label: "Other relationships (agent, cause, connection)", words: "with, without, of, about, as, like, despite, except, regarding, via" },
              { label: "Multi-word (compound) prepositions", words: "according to, because of, in front of, instead of, next to, on top of, out of, in spite of" },
            ],
          },
          { term: "Conjunction", definition: "A word that joins words or parts of a sentence.", example: "and, but, or, because, although" },
          { term: "Interjection", definition: "A short word that expresses a feeling or reaction.", example: "oh, wow, ouch" },
        ],
      },
      {
        title: "Comparison",
        intro: "Adjectives and adverbs change form to compare two or more things.",
        items: [
          {
            term: "Comparative",
            definition: "Compares two things, usually with \"than\". Use -er or more, never both (not \"more taller\"), and \"than\", not \"that\".",
            example: "Lima is bigger than Cusco. This book is more interesting than that one.",
            groups: [
              { label: "One syllable: add -er", words: "tall → taller, cheap → cheaper, big → bigger (double the last consonant after a short vowel)" },
              { label: "Two syllables ending in -y: change y to -ier", words: "happy → happier, easy → easier, busy → busier" },
              { label: "Two or more syllables: more + adjective", words: "modern → more modern, expensive → more expensive" },
            ],
          },
          { term: "Superlative", definition: "Says that one thing is the most of a whole group. Use the + -est or the most.", example: "Lima is the biggest city in Peru. This is the most difficult exercise." },
          { term: "Irregular comparisons", definition: "A few common words have their own forms.", example: "good → better → the best, bad → worse → the worst, far → farther/further → the farthest/furthest, many/much → more → the most, little → less → the least" },
          { term: "Comparing equal things", definition: "As + adjective or adverb + as shows that two things are the same; not as … as shows that they are not.", example: "She is as tall as her brother. The bus isn't as fast as the train." },
          { term: "Less and least", definition: "The opposite of more and the most. They work with any adjective, short or long.", example: "This phone is less expensive than that one. It's the least expensive in the shop." },
          { term: "Comparing with adverbs", definition: "Adverbs ending in -ly use more and most; short adverbs like fast, hard and early add -er and -est.", example: "Please speak more slowly. She works harder than anyone." },
        ],
      },
      {
        title: "Tenses",
        intro: "English tenses combine a time (present, past or future) with an aspect (simple, continuous, perfect or perfect continuous).",
        items: [
          { term: "Present simple", definition: "Habits, routines, facts and timetables.", example: "I work in a hotel." },
          { term: "Present continuous", definition: "Actions happening now, temporary situations and fixed plans.", example: "I am working right now." },
          { term: "Present perfect", definition: "Past actions or experiences connected to the present.", example: "I have worked here for two years." },
          { term: "Present perfect continuous", definition: "An action that started in the past and is still going on, focusing on how long.", example: "I have been working since 8 a.m." },
          { term: "Past simple", definition: "A finished action at a specific time in the past.", example: "I worked yesterday." },
          { term: "Past continuous", definition: "An action in progress at a moment in the past.", example: "I was working when you called." },
          { term: "Past perfect", definition: "An action that happened before another past action.", example: "I had finished when she arrived." },
          { term: "Past perfect continuous", definition: "An ongoing action up to a moment in the past.", example: "I had been working for hours." },
          { term: "Future with will", definition: "Predictions, promises and decisions made at the moment of speaking.", example: "I will call you later." },
          { term: "Future with going to", definition: "Plans and intentions, and predictions based on what you can see now.", example: "I am going to study tonight." },
          { term: "Future continuous", definition: "An action that will be in progress at a moment in the future.", example: "I will be working at 9 tomorrow." },
          { term: "Future perfect", definition: "An action that will be finished before a moment in the future.", example: "I will have finished by Friday." },
          { term: "Future perfect continuous", definition: "How long an action will have been going on at a moment in the future.", example: "By June, I will have been working here for a year." },
        ],
      },
      {
        title: "Moods and modality",
        intro: "Mood shows the speaker's attitude: stating a fact, giving an order, or imagining something.",
        items: [
          { term: "Indicative", definition: "States facts and asks questions. Most sentences are indicative.", example: "She lives in Cusco. Do you speak English?" },
          { term: "Imperative", definition: "Gives orders, instructions, advice and requests.", example: "Open the door. Don't worry." },
          { term: "Subjunctive", definition: "Wishes, imaginary situations and formal suggestions. Much less common in English than in Spanish.", example: "If I were you… I suggest that he go." },
          { term: "Conditionals", definition: "If-sentences: zero (general facts), first (real future), second (imaginary present or future), third (imaginary past).", example: "If it rains, we will stay home." },
          { term: "Modal verbs", definition: "Verbs that add ability, permission, possibility, obligation or advice to a main verb.", example: "can, could, may, might, must, should, would" },
        ],
      },
      {
        title: "Phrases",
        intro: "A phrase is a group of words that works as one unit in a sentence, but has no subject and verb of its own.",
        items: [
          { term: "Noun phrase", definition: "A noun with the words around it: articles, determiners, adjectives and more. It can be a subject or an object.", example: "the new English teacher from Lima" },
          { term: "Verb phrase", definition: "The main verb with its auxiliaries and modals.", example: "She has been studying. You should call him." },
          { term: "Adjective phrase", definition: "An adjective with the words that describe or complete it.", example: "very tired, interested in music, good at English" },
          { term: "Adverb phrase", definition: "An adverb with the words that describe it.", example: "very quickly, quite often, as soon as possible" },
          { term: "Prepositional phrase", definition: "A preposition followed by a noun phrase. It tells you where, when, how or which one.", example: "in the morning, on the table, the girl with the red bag" },
          { term: "Phrasal verb", definition: "A verb plus a small word (up, out, on, off…) that together have a new meaning, often hard to guess. Very common in everyday English.", example: "give up (rendirse), look after (cuidar), turn on (encender), find out (averiguar)" },
        ],
      },
      {
        title: "Clauses",
        intro: "A clause is a group of words with a subject and a verb. A sentence has one or more clauses.",
        items: [
          { term: "Clause", definition: "A group of words with a subject and a verb. A main clause can stand alone; a subordinate clause can't.", example: "I stayed home (main) because it was raining (subordinate)." },
          { term: "Main clause", definition: "A clause that makes sense on its own. A simple sentence is one main clause; two main clauses can be joined with and, but or or.", example: "I like coffee, but my sister prefers tea." },
          { term: "Subordinate clause", definition: "A clause that depends on a main clause. It starts with a word like because, when, if, although, before or after.", example: "When I finish work, I'll call you." },
          { term: "Relative clause", definition: "A clause that gives information about a noun, starting with who, which, that or where. Without commas, it says which one you mean; with commas, it adds extra information.", example: "The teacher who helped me is from Lima. My sister, who lives in Lima, is a doctor." },
          { term: "Noun clause", definition: "A clause that works like a noun, as a subject or an object. It often starts with that, what, where or whether.", example: "I think (that) she's right. I don't know what he wants." },
        ],
      },
      {
        title: "Sentences",
        intro: "How the main parts of a sentence fit together.",
        items: [
          { term: "Subject", definition: "The person or thing that does the action of the verb. English always needs a subject, even when Spanish leaves it out.", example: "Ana reads. It is raining." },
          { term: "Direct object", definition: "The person or thing that receives the action of the verb. It answers \"what?\" or \"who?\" after the verb.", example: "Ana reads books. I called my mother." },
          { term: "Indirect object", definition: "The person who receives the direct object, or who the action is for. It goes before the direct object, or after it with \"to\" or \"for\". Some verbs, like explain, say and describe, always need \"to\".", example: "She gave me the book. / She gave the book to me. Explain it to me (not \"explain me\")." },
          { term: "Word order", definition: "English sentences usually follow subject, verb, object, and the order rarely changes.", example: "She speaks English very well." },
          { term: "Active and passive voice", definition: "Active: the subject does the action. Passive: the subject receives it.", example: "Jose corrected the test. / The test was corrected." },
          { term: "Direct and reported speech", definition: "Direct speech quotes someone's words; reported speech tells what they said.", example: "\"I'm tired,\" she said. / She said she was tired." },
        ],
      },
      {
        title: "English compared with Spanish",
        intro: "Where English grammar works differently from Spanish, and the mistakes that usually come from it.",
        items: [
          { term: "A subject is always needed", definition: "Spanish verbs show who is acting, so the subject is often left out. English verbs don't, so every sentence needs a subject, even \"it\" or \"there\" for weather, time and existence.", example: "It is raining. (Llueve.) It's late. (Es tarde.) There are two books. (Hay dos libros.)" },
          { term: "Nouns have no gender", definition: "English nouns have no gender, so there is one article for all of them, and things are \"it\", never he or she.", example: "the table, the book. Where's my phone? It's on the table." },
          { term: "Adjectives: position and agreement", definition: "Adjectives go before the noun and never change for plural or gender.", example: "red cars (not \"cars reds\"), two big houses" },
          { term: "His, her and their", definition: "Spanish \"su\" depends on the thing owned; English his, her and their depend on the owner.", example: "Juan and his sister. Ana and her brother. The students and their teacher." },
          { term: "Questions and negatives with do", definition: "In the present simple and past simple, questions and negatives need do, does or did. Spanish only changes the intonation or adds \"no\".", example: "Do you like coffee? (not \"You like coffee?\") I don't like it. (not \"I no like it.\")" },
          { term: "Be, not have", definition: "Some expressions that use tener in Spanish use be in English: age, hunger, thirst, cold, heat, being right and being afraid.", example: "I am 25 (not \"I have 25 years\"). I'm hungry. You're right. Are you cold?" },
          { term: "One negative only", definition: "Standard English uses only one negative in a clause; Spanish can use several.", example: "I don't have anything. / I have nothing. (not \"I don't have nothing\")" },
          { term: "-ing instead of the infinitive", definition: "After a preposition, and when a verb is the subject, English uses the -ing form where Spanish uses the infinitive.", example: "before going (antes de ir). Swimming is good exercise. (Nadar es buen ejercicio.)" },
          { term: "Present perfect for unfinished time", definition: "For something that started in the past and continues now, English uses the present perfect with for or since, not the present.", example: "I have lived here for two years. (Vivo aquí desde hace dos años.) Not \"I live here since 2024.\"" },
          { term: "Uncountable nouns", definition: "Some nouns that are countable in Spanish are uncountable in English: they have no plural and don't take a or an.", example: "information, advice, furniture, news, homework: some advice (not \"an advice\" or \"advices\")" },
          { term: "One Spanish verb, two English verbs", definition: "Some common Spanish verbs need different English verbs, depending on the meaning.", example: "hacer → make (a cake) / do (homework); decir → say (something) / tell (someone); llevar → take / bring / wear" },
          { term: "People is plural", definition: "People is plural in English, even without -s.", example: "People are friendly here. (not \"people is\")" },
        ],
      },
    ],
    contentsTitle: "Contents",
    backToContents: "↑ Contents",
    backToContentsTitle: "Back to the contents at the top of the page",
    copyLink: 'Copy link to "{term}"',
    linkCopied: "Link copied!",
    linkCopyFailed: "Copy the link from the address bar",
    // Topics group lesson pages, if a section has any (grammar has none yet).
    topics: {} as Record<string, string>,
    backToIndex: "← English grammar guide",
    updated: "Updated",
    otherLanguage: "Esta página en español",
    ctaTitle: "Want to practice this with a teacher?",
    ctaText:
      "Book a free 15-minute assessment with Jose: one-on-one classes for every level, in Cusco or online.",
    ctaButton: "Book your free assessment",
  },
  about: {
    metaTitle: "About Jose Collas, TEFL-Certified English Teacher in Peru",
    metaDescription:
      "Jose Collas is a TEFL-certified native English teacher, born in Lima and raised in Cleveland, teaching adults one on one in Cusco and online, specializing in Spanish speakers.",
    h1: "About Jose",
    lead: "Jose teaches English online and in Peru.",
    bio: "Born in Lima, Peru and raised in Cleveland, Ohio, Jose brings a unique bicultural perspective to his teaching. His journey has been shaped by both South American roots and years of living in the United States.",
    esperanzaBefore: "Jose taught at",
    esperanzaAfter:
      "in Cleveland, Ohio, where he supported students in developing their English skills and achieving academic success, including professional communication and English for the workplace. That experience deepened his commitment to education and inspired his current work teaching English online and in Peru, where he continues to help students build the English they need at work.",
    today:
      "Today, Jose teaches English in Peru, in person and online. He works with adults one on one, at every level from beginner to advanced, and specializes in teaching Spanish speakers. As a native English speaker who also speaks Spanish, he understands the challenges Spanish speakers face and tailors each class to the student's goals, whether that is English for work or preparing for an English exam.",
    teflBefore:
      "Jose earned his TEFL diploma (Teaching English as a Foreign Language) in September 2026 through",
    teflAfter:
      ", an intercultural institute with locations in Peru, Guatemala and Costa Rica. Its TEFL course is a 4-week, 150-hour program that includes practical teaching experience.",
    cta: "Book your free assessment",
  },
  contact: {
    metaTitle: "Contact Jose Collas: English Classes in Cusco or Online",
    metaDescription:
      "Book a free 15-minute English assessment with Jose Collas. One-on-one classes for adults in the Cusco region or online. Message on WhatsApp or use the contact form.",
    h1: "Contact Jose Collas at Collas English",
    intro:
      "Book your free 15-minute starter assessment, or ask about classes. The fastest way to reach Jose is WhatsApp.",
    formIntro: "Or send a message with this form:",
    formTitle: "Contact form for Collas English",
  },
};

export type Dictionary = typeof en;
export default en;
