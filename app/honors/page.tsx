import Link from "next/link";
import { getHonors, type HonorPerson } from "../../lib/honors";
import "./honors.css";

const honorDefinitions = [
  ["01", "Best Student Overall", "overall"],
  ["02", "Best Student — Academics", "academics"],
  ["03", "Best Student — Sports", "sports"],
  ["04", "Best Student — Cultural & Activities", "cultural"],
  ["05", "Best House", "house"],
  ["06", "Best Captain", "captain"],
  ["07", "Special Recognition", "special"]
] as const;

function RecipientMeta({ person, label = "HONOR RECIPIENT" }: { person: HonorPerson; label?: string }) {
  const name = person.winner || "To be announced";
  const hasMeta = person.className || person.rollNumber;
  return <div className="recipient-meta">
    <span>{label}</span>
    <h3>{name}</h3>
    {hasMeta && <p>{person.className ? `Class ${person.className}` : ""}{person.className && person.rollNumber ? "  ·  " : ""}{person.rollNumber ? `Roll No. ${person.rollNumber}` : ""}</p>}
  </div>;
}

function HonorFeature({ number, title, person, accent = false }: { number: string; title: string; person: HonorPerson; accent?: boolean }) {
  return <article className={`honor-feature ${accent ? "honor-feature-accent" : ""}`}>
    <div className="honor-feature-copy">
      <span className="honor-number">{number}</span>
      <span className="honor-eyebrow">HONOR</span>
      <h2>{title}</h2>
      <RecipientMeta person={person} />
    </div>
    <div className="honor-feature-visual">
      {person.image ? <img src={person.image} alt={person.winner || title} /> : <div className="image-placeholder">PHOTO</div>}
    </div>
  </article>;
}

export default function HonorsPage() {
  const data = getHonors();
  const item = (title: string) => data.qualifyingHonors.find((x) => x.title === title) || {};

  return <main className="honors-page">
    <header className="honors-nav"><div className="container honors-nav-inner"><Link href="/" className="honors-brand"><img src="/photo.jpg" alt="Brilliant School" /><span><b>BRILLIANT SCHOOL</b><small>Mirzaguda Branch</small></span></Link><Link href="/" className="honors-back">← Back to school</Link></div></header>

    <section className="honors-hero"><div className="container"><p className="section-kicker">BRILLIANT SCHOOL · LEADERSHIP & RECOGNITION</p><h1>Honors that<br /><em>celebrate excellence.</em></h1><p>Recognising achievement, leadership, service, character and the students who make Brilliant School stronger.</p></div></section>

    <section className="highest-honor-section"><div className="container"><article className="highest-honor-feature"><div className="highest-honor-copy"><span className="section-kicker">THE HIGHEST HONOR</span><h2>Highest <em>Honor.</em></h2><p>The final school-wide distinction, selected from students who have already received a recognised honor.</p><RecipientMeta person={data.highestHonor} label="RECIPIENT" /></div><div className="highest-honor-visual">{data.highestHonor.image ? <img src={data.highestHonor.image} alt={data.highestHonor.winner || "Highest Honor recipient"} /> : <div className="image-placeholder">PHOTO</div>}</div></article><div className="vote-note"><b>STUDENT VOTE</b><span>Students from Class 6 and above vote among the eligible honor recipients.</span></div></div></section>

    <section className="honors-section"><div className="container"><div className="honors-title"><div><p className="section-kicker">THE HONORS PROGRAMME</p><h2>The students behind the <span>honors.</span></h2></div><p>Every recipient gets a dedicated presentation: honor on the left, student details in the centre, and their portrait dissolving softly into the page from the right.</p></div><div className="honor-feature-list">
      {honorDefinitions.map(([no, title, key]) => {
        const person = key === "house" ? data.bestHouse : key === "overall" ? item("Best Student Overall") : key === "academics" ? item("Best Student — Academics") : key === "sports" ? item("Best Student — Sports") : key === "cultural" ? item("Best Student — Cultural & Activities") : key === "captain" ? item("Best Captain") : item("Special Recognition");
        return <HonorFeature key={title} number={no} title={title} person={person} />;
      })}
    </div></div></section>

    <section className="honors-section alt"><div className="container"><div className="honors-title"><div><p className="section-kicker">CORE STUDENT LEADERSHIP</p><h2>Meet the <span>captains.</span></h2></div><p>Each captaincy has one current holder. The Administrative Hall can change both the position name and the holder.</p></div><div className="captain-grid">{data.captainRoles.map((role) => <article className="captain-card" key={role.id}><div className="captain-photo">{role.image && <img src={role.image} alt={role.name || role.title} />}</div><div className="captain-info"><small>CAPTAINCY</small><h3>{role.title}</h3><p>{role.name || "Holder to be announced"}</p></div></article>)}</div></div></section>

    <section className="honors-section"><div className="container"><div className="honors-title"><div><p className="section-kicker">HOUSE LEADERSHIP</p><h2>Every House has its <span>leaders.</span></h2></div><p>House names, Captains and Vice-Captains are maintained from the Administrative Hall.</p></div><div className="house-grid">{data.houses.map((house) => <article className="house-card" key={house.id}><div className="house-heading"><span>HOUSE</span><h3>{house.name}</h3></div><div className="house-leader"><div className="person-avatar">{house.captain.image && <img src={house.captain.image} alt={house.captain.name || "House Captain"} />}</div><div><small>CAPTAIN</small><strong>{house.captain.name || "To be announced"}</strong></div></div><div className="house-leader"><div className="person-avatar">{house.viceCaptain.image && <img src={house.viceCaptain.image} alt={house.viceCaptain.name || "House Vice-Captain"} />}</div><div><small>VICE-CAPTAIN</small><strong>{house.viceCaptain.name || "To be announced"}</strong></div></div></article>)}</div></div></section>

    <section className="honor-footer-note"><div className="container"><div><h2>Recognition should last.</h2><p>Leadership and achievement deserve a place in the school's story.</p></div><Link href="/">Return to Brilliant School →</Link></div></section>
    <footer className="honors-footer"><div className="container"><span>© 2026 Brilliant School — Mirzaguda Branch</span><Link href="/">Back to school website →</Link></div></footer>
  </main>;
}
