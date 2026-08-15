import Link from "next/link";
import "./honors.css";
import { getHonors } from "../../lib/honors";

const honorTitles = [
  "Best Student Overall",
  "Best Student — Academics",
  "Best Student — Sports",
  "Best Student — Cultural & Activities",
  "Best Captain",
  "Special Recognition",
];

function Person({ name, image, empty = "Not published yet" }: { name?: string; image?: string; empty?: string }) {
  const src = image ? (image.startsWith("/") ? image : `/${image}`) : "";
  return <div className="winner"><div className="person-avatar">{src ? <img src={src} alt="" /> : "★"}</div><strong>{name || empty}</strong></div>;
}

export default function HonorsPage() {
  const data = getHonors();
  const byTitle = Object.fromEntries(data.qualifyingHonors.map((item) => [item.title, item]));

  return <main className="honors-page">
    <header className="honors-nav"><div className="container honors-nav-inner"><Link href="/" className="honors-brand"><img src="/photo.jpg" alt="Brilliant School" /><span><b>BRILLIANT SCHOOL</b><small>Mirzaguda Branch</small></span></Link><Link href="/" className="honors-back">← Home</Link></div></header>
    <section className="honors-hero"><div className="container"><p className="section-kicker">BRILLIANT SCHOOL · HONORS</p><h1>Eight honors.<br /><em>One highest.</em></h1><p>Achievement, leadership and recognition — kept simple.</p></div></section>
    <section className="section highest-honor-section"><div className="container"><article className="highest-honor-card"><div className="highest-honor-mark">★</div><div><p className="section-kicker">01 · THE HIGHEST HONOR</p><h2>Highest <span>Honor</span></h2><p>Chosen from the recipients of the six qualifying student honors. Students in <strong>6th grade and above</strong> vote, one vote each.</p><div className="vote-note"><b>STUDENT VOTE</b><span>No self-voting · highest valid count wins</span></div><Person name={data.highestHonor.winner} image={data.highestHonor.image} empty="Winner to be announced" /></div></article></div></section>
    <section className="honors-section"><div className="container"><div className="honors-title"><div><p className="section-kicker">02 · QUALIFYING HONORS</p><h2>The six that reach the <span>ballot.</span></h2></div><p>The winners of these six honors become the Highest Honor candidates.</p></div><div className="honor-cards">{honorTitles.map((title, i) => { const item = byTitle[title] || {}; return <article className="honor-card-new" key={title}><div><span className="num">0{i + 2}</span><h3>{title}</h3></div><Person name={item.winner} image={item.image} /></article>; })}</div></div></section>
    <section className="honors-section alt"><div className="container"><div className="honors-title"><div><p className="section-kicker">03 · BEST HOUSE</p><h2>Collective <span>excellence.</span></h2></div><p>One award for the House with the strongest overall performance.</p></div><div className="honor-card-new" style={{maxWidth:520}}><div><span className="num">08</span><h3>Best House</h3></div><Person name={data.bestHouse.winner} image={data.bestHouse.image} empty="Winner to be announced" /></div></div></section>
    <section className="honors-section"><div className="container"><div className="honors-title"><div><p className="section-kicker">04 · STUDENT LEADERSHIP</p><h2>Our <span>captains.</span></h2></div><p>One current holder per position. Photos and names can be published from the administrator console.</p></div><div className="captain-grid">{data.captains.map((captain) => <article className="captain-card" key={captain.role}><img className="captain-photo" src={captain.image ? (captain.image.startsWith("/") ? captain.image : `/${captain.image}`) : "/photo.jpg"} alt={captain.name || captain.role} /><div className="captain-info"><small>CURRENT HOLDER</small><h3>{captain.role}</h3><p>{captain.name || "Name to be added"}</p></div></article>)}</div></div></section>
    <section className="honor-footer-note"><div className="container"><div><h2>Recognition should feel earned.</h2><p>Achievement first. Highest Honor last.</p></div><Link href="/">Return to school website →</Link></div></section>
    <footer className="honors-footer"><div className="container"><span>© 2026 Brilliant School — Mirzaguda Branch</span><Link href="/ADMINISTRATIVEHALL">Administrator</Link></div></footer>
  </main>;
}
