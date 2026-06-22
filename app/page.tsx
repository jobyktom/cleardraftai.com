import Link from "next/link";

const features = [
  ["Writing refinement", "Clarify structure, tone, and flow while retaining your ideas and your citations."],
  ["Originality review", "Review similarity signals with context — never as an automatic judgement."],
  ["AI-use reflection", "Probabilistic signals that invite a human conversation, not a misconduct verdict."],
  ["Citation support", "Find claims that need support without inventing sources or references."],
];

export default function Home() {
  return <main>
    <header className="site-header">
      <Link href="/" className="brand">ClearDraft <em>AI</em></Link>
      <nav><a href="#tools">Tools</a><a href="#integrity">Our approach</a><Link href="/dashboard">Dashboard</Link></nav>
      <Link className="button button-small" href="/editor">Start writing</Link>
    </header>
    <section className="hero">
      <div className="eyebrow">✦ The ethical choice for writing</div>
      <h1>Elevate your writing<br /><i>with integrity.</i></h1>
      <p>Thoughtful AI assistance for clearer work, better citations, and responsible originality review. Your voice stays in the room.</p>
      <div className="hero-actions"><Link className="button" href="/editor">Start writing <span>→</span></Link><Link className="button secondary" href="/editor?tool=originality">Check originality</Link></div>
      <div className="preview-card">
        <div className="preview-bar"><span /><span /><span /><b>Writing workspace</b></div>
        <div className="preview-content"><div className="preview-copy"><div /><div /><div /><div /><div /></div><div className="preview-score"><small>INTEGRITY REVIEW</small><strong>98<span>.2</span>%</strong><p>Originality signal</p><hr /><div><span>AI risk</span><b>Low</b></div></div></div>
      </div>
    </section>
    <section id="tools" className="section"><p className="kicker">A WRITING PARTNER, NOT A SHORTCUT</p><h2>Designed for work you can stand behind.</h2><div className="feature-grid">{features.map(([title, copy], i) => <article className="feature-card" key={title}><span className="feature-icon">{["✎", "◌", "◈", "❞"][i]}</span><h3>{title}</h3><p>{copy}</p><Link href="/editor">Explore tool →</Link></article>)}</div></section>
    <section id="integrity" className="integrity"><div><p className="kicker light">RESPONSIBLE BY DESIGN</p><h2>Assistance, not authorship.</h2><p>ClearDraft makes edits visible, preserves quoted text, avoids fabricated facts, and treats automated detection as probabilistic evidence — never a final decision.</p><ul><li>Human approval for every suggested edit</li><li>No detector bypass or “humanizer” features</li><li>Clear limits and source-aware guidance</li></ul></div><aside><p>OUR PROMISE</p><b>Transparent feedback<br />for stronger writing.</b><span>100% human-in-the-loop</span></aside></section>
    <section className="section pricing"><p className="kicker">SIMPLE, RESPONSIBLE PRICING</p><h2>Start with the writing.</h2><div className="price-cards"><article><h3>Free</h3><b>£0 <small>/ month</small></b><p>For considered first drafts.</p><Link href="/editor">Try ClearDraft →</Link></article><article className="featured"><p>FOR ACTIVE WRITERS</p><h3>Scholar</h3><b>£12 <small>/ month</small></b><p>More checks, reports and writing support.</p><a href="#">Coming soon →</a></article></div></section>
    <footer>© 2026 ClearDraft AI · Ethical transparency for every draft <Link href="/dashboard">Open dashboard</Link></footer>
  </main>;
}
