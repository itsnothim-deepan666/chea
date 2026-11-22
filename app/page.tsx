import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { PlaceholderVisual } from '@/components/placeholder-visual';
import { SectionHeading } from '@/components/section-heading';

const focus = [
  { n: '01', title: 'Learn by doing', text: 'Workshops, peer learning and hands-on experiences that connect concepts to practice.' },
  { n: '02', title: 'Make things matter', text: 'A place to explore ideas, build projects and share the process behind the work.' },
  { n: '03', title: 'Connect disciplines', text: 'Conversations across campus, research and industry.' },
];
const updates = [
  { type: 'EVENT / PLACEHOLDER', title: 'A space for the next big idea.', date: 'DATE TO BE ANNOUNCED', variant: 'event' as const },
  { type: 'PROJECT / PLACEHOLDER', title: 'Work in progress. Ideas in motion.', date: 'PROJECT FEATURE', variant: 'molecule' as const },
];
export default function Home() {
  return <main>
    <section className="hero section-shell">
      <div className="hero-meta"><span><i className="status-dot"/> CHEMICAL ENGINEERING ASSOCIATION</span><span>NIT CALICUT · KERALA, INDIA</span></div>
      <div className="hero-layout">
        <div className="hero-copy"><p className="hero-overline">STUDENT ASSOCIATION OF THE ALCHEMISTS</p><h1>Curiosity<br/>into <em>creation.</em></h1><p className="hero-description">A student-led space for chemical engineers to question, experiment, collaborate and make ideas tangible.</p><div className="hero-actions"><Link className="button button-light" href="/about">Discover ChEA <MoveUpRight size={16}/></Link><Link className="text-link" href="/events">Explore what we do <ArrowUpRight size={15}/></Link></div></div>
        <div className="hero-art-wrap"><PlaceholderVisual variant="molecule" label="HERO VISUAL · PLACEHOLDER" className="hero-art"/><div className="hero-art-caption"><span>FIG. 01</span><span>IDEAS TAKE SHAPE HERE</span></div><div className="hero-side-note">THINK / TEST / TRANSFORM</div></div>
      </div>
      <a className="scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      <div className="hero-index">01 — 09</div>
    </section>

    <section className="intro-section section-shell" id="intro"><div className="intro-top"><span className="eyebrow">01 / THE ASSOCIATION</span><span className="intro-mark">ChEA<span>.</span></span></div><div className="intro-grid"><h2 data-reveal>Not just what<br/>we <em>study.</em><br/>What we make<br/>of it.</h2><div className="intro-body" data-reveal><p className="large-copy">ChEA is the student association of the alchemists at NIT Calicut — bringing people, ideas and possibilities together through chemical engineering.</p><p>From technical sessions to collaborative projects, we create room to explore the discipline beyond the classroom. The details are still taking shape. The curiosity is already here.</p><Link className="text-link" href="/about">More about the association <ArrowUpRight size={15}/></Link></div></div></section>

    <section className="focus-section section-shell"><SectionHeading kicker="02 / WHAT MOVES US" title="Ideas don't stay\non the page." body="We make space for learning that is active, collaborative and connected to the world around us."/><div className="focus-list">{focus.map((item) => <article className="focus-item" key={item.n} data-reveal><span className="focus-number">{item.n}</span><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight className="focus-arrow" size={19}/></article>)}</div></section>

    <section className="feature-section section-shell"><div className="feature-top"><span className="eyebrow">03 / FROM THE ASSOCIATION</span><Link className="text-link" href="/events">All updates <ArrowUpRight size={15}/></Link></div><div className="feature-grid">{updates.map((item, i) => <article className="feature-card" key={item.title} data-reveal><PlaceholderVisual variant={item.variant} label={item.type}/><div className="feature-meta"><span>{item.type}</span><span>{item.date}</span></div><h3>{item.title}</h3><p>Placeholder content — this space will feature verified ChEA activities and student work.</p><Link href={i === 0 ? '/events' : '/projects'} className="card-link">Explore <ArrowUpRight size={15}/></Link></article>)}</div></section>

    <section className="statement-section section-shell"><div className="statement-rule"/><span className="eyebrow">04 / OUR POINT OF VIEW</span><p data-reveal>Engineering is a way<br/>of <em>looking closer.</em></p><div className="statement-bottom"><span>NIT CALICUT · CHEMICAL ENGINEERING</span><span>QUESTION EVERYTHING. BUILD WITH INTENT.</span></div></section>

    <section className="join-section section-shell"><div><span className="eyebrow">05 / BE PART OF IT</span><h2>Make room<br/>for <em>possibility.</em></h2></div><div className="join-side"><p>Whether you want to learn something new, share what you are building or collaborate with the community — start a conversation with ChEA.</p><Link className="button button-outline" href="/contact">Connect with ChEA <ArrowUpRight size={16}/></Link></div></section>
  </main>;
}
