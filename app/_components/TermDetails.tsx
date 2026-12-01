import type { Term } from "../_content/types";

/**
 * A term's definition, example and lists, as <dd> rows inside a <dl>.
 * The guide shows the example in italics. A term page leaves the example out
 * (it has its own Examples section) and uses no italics.
 */
export default function TermDetails({
  item,
  onTermPage = false,
}: {
  item: Term;
  onTermPage?: boolean;
}) {
  const italic = onTermPage ? "" : "italic";
  return (
    <>
      <dd className="pl-6">{item.definition}</dd>
      {!onTermPage && <dd className="pl-6 italic opacity-80">{item.example}</dd>}
      {item.groups && (
        <dd className="pl-6 mt-2">
          <ul className="list-disc pl-5 flex flex-col gap-1">
            {item.groups.map(({ label, words }) => (
              <li key={label}>
                <span className="font-semibold">{label}:</span>{" "}
                <span className={italic}>{words}</span>
              </li>
            ))}
          </ul>
        </dd>
      )}
    </>
  );
}
