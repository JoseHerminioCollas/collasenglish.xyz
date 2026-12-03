// English text for the site: tutorials list and tutorial pages. Spanish (../es/tutorials.ts) must have the same shape.

import type { TutorialsContent } from "../types";

export const tutorials: TutorialsContent = {
  metaTitle: "English Tutorials for Spanish Speakers, A1 to C2 | Collas English",
  metaDescription:
    "Free English lessons for Spanish speakers by Jose Collas, marked by level from A1 to C2: grammar explained step by step, and lessons that practice English in real situations.",
  h1: "Tutorials",
  intro:
    "Short English lessons for Spanish speakers, each marked with its level (see \"Levels: where to start\" below). Some explain grammar step by step; others are full lessons with a grammar goal and a conversation goal: engage with a real situation, practice with short drills, activate the language by talking about yourself, then wrap up with a quick review. Every tutorial links to the grammar terms it uses in the grammar guide.",
  covers: "Covers",
  backToIndex: "← Tutorials",
  levelsLabel: "Level",
  levels: {
    a1: {
      name: "A1 Beginner",
      title: "You can use everyday phrases, introduce yourself and ask simple questions.",
      start: "Start here if you are new to English, or you only know a few words and phrases.",
    },
    a2: {
      name: "A2 Elementary",
      title: "You can talk about your daily life, your family and where you live in simple sentences.",
      start: "Start here if you can introduce yourself and answer simple questions, but longer conversations are hard.",
    },
    b1: {
      name: "B1 Intermediate",
      title: "You can handle most everyday situations and talk about your experiences and plans.",
      start: "Start here if you can talk about your day, your work and your plans, but you often stop to look for words.",
    },
    b2: {
      name: "B2 Upper intermediate",
      title: "You can talk with native speakers with some ease and give your opinion on many topics.",
      start: "Start here if you follow most conversations and want to sound more natural and make fewer mistakes.",
    },
    c1: {
      name: "C1 Advanced",
      title: "You can express yourself fluently at work and in study, and understand longer, harder texts.",
      start: "Start here if you speak with ease and want to polish your English for work, study or exams.",
    },
    c2: {
      name: "C2 Proficient",
      title: "You understand almost everything you hear or read and can express fine shades of meaning.",
      start: "Start here if your English is close to a native speaker's and you want to work on the fine details.",
    },
  },
  timeLabel: "Time",
  targetLabel: "Target language",
  watchLabel: "Watch out for",
  topicsLabel: "Topic",
  topics: {
    "daily-life": { name: "Daily life", title: "Routines, habits and the things you do every day." },
    "home-and-neighborhood": { name: "Home and neighborhood", title: "Where you live: your home, your street and your city." },
    "free-time": { name: "Free time", title: "Weekends, hobbies, sports and going out." },
    "travel-and-vacations": { name: "Travel and vacations", title: "Trips, tours, hotels and getting around." },
    "restaurants-and-food": { name: "Restaurants and food", title: "Ordering, cooking and talking about food." },
    "shopping-and-selling": { name: "Shopping and selling", title: "Buying and selling: clothes, prices, sizes and helping customers." },
    work: { name: "Work", title: "Jobs, the workplace, meetings and talking with colleagues." },
  },
  levelsTitle: "Levels: where to start",
  levelsToggle: "Show or hide what each level means and which one to start with",
  levelsIntro:
    "Each tutorial is marked with its level. The levels go from A1 (beginner) to C2 (proficient); they are the CEFR levels (Common European Framework of Reference) used by most English courses and exams. Find the level that sounds like you:",
  levelsNotSure:
    "Not sure? Start one level below the one you think you are: easy lessons build confidence, and you can move up quickly. Or ask Jose:",
  levelsNotSureLink: "book a free level assessment",
  quizTitle: "Quiz",
  quizInvite:
    "Check what you learned in this tutorial: fill in the gaps, choose the right answers, then see your score and the explanations.",
  quizLink: "Take the quiz",
  quizLinkTitle: "Open the quiz for this tutorial: fill in the gaps and choose the right answers",
  quizBack: "← Back to the tutorial",
  quizTutorialLabel: "Tutorial",
  quizCheck: "Check answers",
  quizCheckTitle: "Check all your answers, see your score and read why each answer is right",
  quizRetry: "Try again",
  quizRetryTitle: "Clear all your answers and start the quiz again",
  quizChooseTitle: "Choose \"{option}\" as your answer",
  quizGapLabel: "Your answer to question {item}",
  quizCorrect: "Correct!",
  quizAnswerIs: "The answer is:",
  quizCapitals: "Check the capital letters: use a capital only at the start of a sentence (and for names and I).",
  quizScore: "You answered {score} of {total} questions correctly.",
  quizzesMetaTitle: "English Quizzes for Spanish Speakers, A1 to C2 | Collas English",
  quizzesMetaDescription:
    "Free English quizzes for Spanish speakers by Jose Collas: fill in the gaps and choose the right answers, then see your score with an explanation for every answer. One quiz for each tutorial.",
  quizzesH1: "Quizzes",
  quizzesIntro:
    "Check your English with a short quiz. Each one goes with a tutorial: fill in the gaps, choose the right answers, then see your score and why each answer is right. Do the tutorial first, or try the quiz to see if you need it.",
  quizQuestions: "{count} questions",
  quizUnanswered: "Questions without an answer: {count}. You can still check: they count as wrong.",
};
