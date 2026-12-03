"use client";

import { useRef, useState } from "react";
import type { QuizPart } from "../_lib/sectionPages";

type Labels = {
  check: string;
  checkTitle: string;
  retry: string;
  retryTitle: string;
  chooseTitle: string;
  gapLabel: string;
  correct: string;
  answerIs: string;
  capitals: string;
  score: string;
  unanswered: string;
};

const LETTERS = "abcdefghijklmnopqrstuvwxyz";

/**
 * Compare answers: capital letters must be right (Have at the start of a
 * sentence, cities in the middle), but extra spaces, curly apostrophes and
 * end punctuation don't matter.
 */
const normalize = (text: string) =>
  text
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?,;:]+$/, "")
    .trim();

/**
 * A tutorial's quiz: gaps to type in and choices as buttons. Nothing is marked
 * until "Check answers"; then each question shows right or wrong, the answer
 * and its explanation, and the score shows at the end. Records a GA4
 * `quiz_complete` event.
 */
export default function Quiz({ slug, parts, labels }: { slug: string; parts: QuizPart[]; labels: Labels }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const scoreRef = useRef<HTMLParagraphElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const all = parts.flatMap((part, i) => part.questions.map((q, j) => ({ q, key: `${i}-${j}` })));
  const isRight = (key: string, accepted: string[]) =>
    accepted.some((a) => normalize(a) === normalize(answers[key] ?? ""));
  /** Wrong only because of capital letters, e.g. "Cities" for "cities". */
  const onlyCapitals = (key: string, accepted: string[]) =>
    accepted.some((a) => normalize(a).toLowerCase() === normalize(answers[key] ?? "").toLowerCase());
  const score = all.filter(({ q, key }) => isRight(key, q.answers)).length;
  const unanswered = all.filter(({ key }) => !answers[key]?.trim()).length;

  const set = (key: string, value: string) => setAnswers((prev) => ({ ...prev, [key]: value }));

  function check() {
    setChecked(true);
    window.gtag?.("event", "quiz_complete", { quiz: slug, score, total: all.length });
    // Wait for the score to render, then bring it into view.
    requestAnimationFrame(() => scoreRef.current?.focus());
  }

  function retry() {
    setAnswers({});
    setChecked(false);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div ref={topRef} className="flex flex-col gap-10">
      {parts.map((part, i) => (
        <section key={i}>
          <h2 className="text-xl font-semibold mb-4">
            {i + 1}. <span dangerouslySetInnerHTML={{ __html: part.instruction }} />
          </h2>
          <ol className="flex flex-col gap-6 text-lg">
            {part.questions.map((q, j) => {
              const key = `${i}-${j}`;
              const letter = LETTERS[j];
              const value = answers[key] ?? "";
              const right = checked && isRight(key, q.answers);
              const gapWidth = Math.max(...q.answers.map((a) => a.length), 6) + 2;
              return (
                <li key={key}>
                  <p className="leading-loose">
                    <span className="font-semibold">{letter})</span>{" "}
                    {/* Prompt HTML comes from our own front matter (inline Markdown). */}
                    <span dangerouslySetInnerHTML={{ __html: q.before }} />
                    {q.after !== undefined &&
                      (q.options ? (
                        // A choice question shows the chosen option in its gap.
                        <span className="inline-block min-w-16 border-b-2 border-foreground/50 px-1 text-center font-semibold">
                          {value || " "}
                        </span>
                      ) : (
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => set(key, e.target.value)}
                          readOnly={checked}
                          aria-label={labels.gapLabel.replace("{item}", letter)}
                          autoComplete="off"
                          autoCapitalize="off"
                          spellCheck={false}
                          size={gapWidth}
                          className="mx-1 border-b-2 border-foreground/50 bg-transparent px-1 font-semibold focus:outline-none focus:border-foreground"
                        />
                      ))}
                    {q.after !== undefined && <span dangerouslySetInnerHTML={{ __html: q.after }} />}
                  </p>

                  {q.options && (
                    <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={letter}>
                      {q.options.map((option) => {
                        const chosen = value === option;
                        const isAnswer = checked && option === q.answers[0];
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => !checked && set(key, option)}
                            aria-pressed={chosen}
                            disabled={checked && !chosen && !isAnswer}
                            title={labels.chooseTitle.replace("{option}", option)}
                            className={`rounded-lg border px-4 py-1.5 transition ${
                              chosen
                                ? "border-foreground bg-foreground text-background"
                                : "border-foreground/30 hover:border-foreground"
                            } ${isAnswer && !chosen ? "border-foreground border-dashed" : ""} disabled:opacity-40`}
                          >
                            {option}
                            {checked && chosen && (right ? " ✓" : " ✗")}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {checked && (
                    <div className="mt-2 text-base">
                      <p className="font-semibold">
                        {right ? (
                          `✓ ${labels.correct}`
                        ) : (
                          <>
                            ✗ {labels.answerIs} {q.answers[0]}
                            {!q.options && onlyCapitals(key, q.answers) && (
                              <span className="block font-normal">{labels.capitals}</span>
                            )}
                          </>
                        )}
                      </p>
                      <p className="opacity-80" dangerouslySetInnerHTML={{ __html: q.explain }} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <div className="flex flex-col items-start gap-3 border-t border-foreground/20 pt-6">
        {checked ? (
          <>
            <p ref={scoreRef} tabIndex={-1} role="status" className="text-2xl font-bold focus:outline-none">
              {labels.score.replace("{score}", String(score)).replace("{total}", String(all.length))}
            </p>
            <button
              type="button"
              onClick={retry}
              title={labels.retryTitle}
              className="rounded-lg border border-foreground px-5 py-2 font-semibold hover:opacity-80"
            >
              {labels.retry}
            </button>
          </>
        ) : (
          <>
            {unanswered > 0 && unanswered < all.length && (
              <p className="text-sm opacity-80">{labels.unanswered.replace("{count}", String(unanswered))}</p>
            )}
            <button
              type="button"
              onClick={check}
              title={labels.checkTitle}
              className="rounded-lg bg-foreground text-background px-5 py-2 font-semibold hover:opacity-80"
            >
              {labels.check}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
