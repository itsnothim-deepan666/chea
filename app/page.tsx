import Link from 'next/link';
import { PlaceholderVisual } from '@/components/placeholder-visual';
import { SectionHeading } from '@/components/section-heading';

const focus = [
  { title: 'Learn by doing', text: 'Workshops, peer learning and hands-on experiences that connect concepts to practice.' },
  { title: 'Make things matter', text: 'A place to explore ideas, build projects and share the process behind the work.' },
  { title: 'Connect disciplines', text: 'Conversations across campus, research and industry.' },
];
const updates = [
  { type: 'EVENT / PLACEHOLDER', title: 'A space for the next big idea.', date: 'DATE TO BE ANNOUNCED', variant: 'event' as const },
  { type: 'PROJECT / PLACEHOLDER', title: 'Work in progress. Ideas in motion.', date: 'PROJECT FEATURE', variant: 'molecule' as const },
];
export default function Home() {
  return <main>
    <section className="hero section-shell">
      <div className="hero-layout">
        <div className="hero-copy"><h1>Curiosity<br/>into creation.</h1><div className="hero-actions"><Link className="button button-light" href="/about">Discover ChEA</Link><Link className="text-link" href="/events">Explore what we do</Link></div></div>
        <div className="hero-art-wrap"><PlaceholderVisual variant="molecule" label="HERO VISUAL PLACEHOLDER" className="hero-art"/></div>
      </div>
      <a className="scroll-cue" href="#intro"><span>Scroll to explore</span></a>
    </section>

    <section className="intro-section section-shell" id="intro"><div className="intro-top"><span className="intro-mark">ChEA</span></div><div className="intro-grid"><h2>Not just what<br/>we study.<br/>What we make<br/>of it.</h2><div className="intro-body"><p className="large-copy">ChEA is the student association of the alchemists at NIT Calicut, bringing people, ideas and possibilities together through chemical engineering.</p><p>From technical sessions to collaborative projects, we create room to explore the discipline beyond the classroom. The details are still taking shape. The curiosity is already here.</p><Link className="text-link" href="/about">More about the association</Link></div></div></section>

    <section className="focus-section section-shell"><SectionHeading title="Ideas don't stay on the page." body="We make space for learning that is active, collaborative and connected to the world around us."/><div className="focus-list">{focus.map((item) => <article className="focus-item" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>

    <section className="feature-section section-shell"><div className="feature-top"><Link className="text-link" href="/events">All updates</Link></div><div className="feature-grid">{updates.map((item, i) => <article className="feature-card" key={item.title}><PlaceholderVisual variant={item.variant} label={item.type}/><div className="feature-meta"><span>{item.type}</span><span>{item.date}</span></div><h3>{item.title}</h3><p>Placeholder content: this space will feature verified ChEA activities and student work.</p><Link href={i === 0 ? '/events' : '/projects'} className="card-link">Explore</Link></article>)}</div></section>

    <section className="statement-section section-shell"><p>Engineering is a way<br/>of looking closer.</p><div className="statement-bottom"><span>NIT Calicut, Chemical Engineering</span><span>Question everything. Build with intent.</span></div></section>

    <section className="join-section section-shell"><div><h2>Make room<br/>for possibility.</h2></div><div className="join-side"><p>Whether you want to learn something new, share what you are building or collaborate with the community, start a conversation with ChEA.</p><Link className="button button-outline" href="/contact">Connect with ChEA</Link></div></section>
  </main>;
}
