// The body of a legal document (Privacy, Terms or Refunds).
// The words come from content.js, copied word for word from apex-consulting.co.
import { Fragment } from 'react';

// Split the blocks into sections: text before the first heading, then one section per heading.
function toSections(blocks) {
  const out = [{ h: null, body: [] }];
  blocks.forEach((b) => {
    if (b.t === 'h') out.push({ h: b.x, body: [] });
    else out[out.length - 1].body.push(b);
  });
  return out.filter((s) => s.h || s.body.length);
}

// Turn [text](href) in the copy into a link: #privacy / #terms / #refunds switch the pop-up,
// anything else opens in a new tab.
function withLinks(text) {
  const parts = String(text).split(/\[([^\]]+)\]\(([^)\s]+)\)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (i % 3 === 0) return part;
    if (i % 3 === 2) return null;
    const href = parts[i + 1];
    const external = !href.startsWith('#');
    return (
      <a key={i} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{part}</a>
    );
  });
}

function Block({ b }) {
  if (b.t === 'ul') {
    return (
      <ul>
        {b.items.map((it, i) => (
          <li key={i}>{it.b && <strong>{it.b} </strong>}{withLinks(it.x)}</li>
        ))}
      </ul>
    );
  }
  return <p>{withLinks(b.x)}</p>;
}

export default function LegalDoc({ doc }) {
  const first = doc.blocks[0];
  const hasDate = first && first.t === 'p' && /^Last updated:/i.test(first.x);
  const blocks = hasDate ? doc.blocks.slice(1) : doc.blocks;
  return (
    <article className="lg-doc">
      <p className="lg-kicker">Legal</p>
      <h2 className="lg-title" id="lg-title">{doc.title}</h2>
      {hasDate && <p className="lg-updated">{first.x}</p>}
      {toSections(blocks).map((s, i) => (
        <section key={i} className="lg-sec">
          {s.h && <h3>{s.h}</h3>}
          {s.body.map((b, j) => <Fragment key={j}><Block b={b} /></Fragment>)}
        </section>
      ))}
    </article>
  );
}
