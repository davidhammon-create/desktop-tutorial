import { Figure } from "@/components/Figures";
import type { Block } from "@/lib/types";

function calloutLabel(kind: "tip" | "warn" | "info" | "pitfall" | "try"): string {
  switch (kind) {
    case "tip":
      return "Tipp";
    case "warn":
      return "Achtung";
    case "info":
      return "Hintergrund";
    case "pitfall":
      return "Häufiger Fehler";
    case "try":
      return "Jetzt selbst";
    default: {
      const _never: never = kind;
      return _never;
    }
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <BlockView key={`${block.type}-${index}`} block={block} />
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2 id={block.id}>{block.text}</h2>;
    case "h3":
      return <h3 id={block.id}>{block.text}</h3>;
    case "steps":
      return (
        <div className="steps">
          {block.items.map((item, i) => (
            <div className="step" key={item.title}>
              <div className="step-n">{i + 1}</div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      );
    case "example":
      return (
        <article className="example">
          <div className="example-head">{block.title}</div>
          {block.scene ? <div className="example-scene">{block.scene}</div> : null}
          {block.prompt ? <pre className="prompt">{block.prompt}</pre> : null}
          {block.result ? <pre className="result">{block.result}</pre> : null}
          {block.code ? <pre className="code">{block.code}</pre> : null}
          {block.caption ? <div className="caption">{block.caption}</div> : null}
        </article>
      );
    case "callout":
      return (
        <aside className={`callout ${block.kind}`}>
          <strong>
            {calloutLabel(block.kind)}: {block.title}
          </strong>
          {block.text}
        </aside>
      );
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {block.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "figure":
      return (
        <figure className="figure">
          <Figure name={block.name} />
          <figcaption>{block.caption}</figcaption>
        </figure>
      );
    case "quote":
      return (
        <blockquote className="quote">
          {block.text}
          {block.cite ? <cite> — {block.cite}</cite> : null}
        </blockquote>
      );
    case "kvs":
      return (
        <div className="kvs">
          {block.items.map((item) => (
            <div className="kv" key={item.key}>
              <dt>{item.key}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </div>
      );
    default: {
      const _never: never = block;
      return _never;
    }
  }
}
