export function SectionHeading({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return <div className="section-heading" data-reveal><span className="eyebrow">{kicker}</span><h2>{title}</h2>{body && <p>{body}</p>}</div>;
}
