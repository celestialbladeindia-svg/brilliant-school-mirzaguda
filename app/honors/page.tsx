import Link from "next/link";

const voteHonors = [
  "Best Student Overall",
  "Best Student — Academics",
  "Best Student — Sports",
  "Best Student — Cultural & Activities",
  "Best Captain",
  "Special Recognition",
];

const leadership = [
  { role: "School Captain", place: "Captain" },
  { role: "School Vice-Captain", place: "Vice-Captain" },
  { role: "House Captain", place: "Captain" },
  { role: "House Vice-Captain", place: "Vice-Captain" },
  { role: "Sports Captain", place: "Captain" },
  { role: "Sports Vice-Captain", place: "Vice-Captain" },
];

const honors = [
  { no: "02", title: "Best Student Overall", text: "Recognises exceptional all-round performance across learning, character, participation and contribution." },
  { no: "03", title: "Best Student — Academics", text: "Recognises outstanding academic performance, consistency, curiosity and commitment to learning." },
  { no: "04", title: "Best Student — Sports", text: "Celebrates sporting excellence, teamwork, discipline, sportsmanship and dedication." },
  { no: "05", title: "Best Student — Cultural & Activities", text: "Honours exceptional contribution to cultural, creative, celebratory and co-curricular activities." },
  { no: "06", title: "Best Captain", text: "Recognises a captain who demonstrates exceptional leadership, responsibility, teamwork and service." },
  { no: "07", title: "Special Recognition", text: "For an exceptional achievement, service, initiative or contribution deserving school-wide recognition." },
  { no: "08", title: "Best House", text: "Recognises the House with outstanding overall performance, teamwork, discipline and participation." },
];

export default function HonorsPage() {
  return (
    <main className="honors-page">
      <header className="honors-nav"><div className="container honors-nav-inner"><Link href="/" className="honors-brand"><img src="/photo.jpg" alt="Brilliant School" /><span><b>BRILLIANT SCHOOL</b><small>Mirzaguda Branch</small></span></Link><Link href="/" className="honors-back">← Back to school</Link></div></header>
      <section className="honors-hero"><div className="honors-orb" /><div className="container"><p className="section-kicker">BRILLIANT SCHOOL · HONORS</p><h1>Recognition that<br /><em>means something.</em></h1><p>Achievement first. Recognition second. The Highest Honor comes last — chosen by the students from those already recognised.</p></div></section>

      <section className="section highest-honor-section"><div className="container"><article className="highest-honor-card"><div className="highest-honor-mark">★</div><div><p className="section-kicker">THE HIGHEST HONOR · 01</p><h2>Highest <span>Honor</span></h2><p>The highest honor at Brilliant School. A student must first receive one of the six qualifying individual honors below to become a Highest Honor candidate. Students from <strong>6th grade and above</strong> then vote for the finalist they believe best represents the spirit of the school.</p><div className="vote-note"><b>6TH+ STUDENT VOTE</b><span>One eligible student, one vote. No self-voting. The finalist with the highest number of valid votes wins.</span></div></div></article></div></section>

      <section className="section voting-flow"><div className="container"><div className="section-head"><div><p className="section-kicker">HOW IT WORKS</p><h2>From honors to the <span>highest.</span></h2></div><p>The system keeps achievement and popularity balanced: students must earn recognition before they can enter the final school-wide vote.</p></div><div className="flow-grid"><article><b>01</b><span>HONORS</span><h3>Recognise achievement</h3><p>The six individual honors are awarded first.</p></article><article><b>02</b><span>FINALISTS</span><h3>Create the ballot</h3><p>The recipients of those six honors become the Highest Honor candidates.</p></article><article><b>03</b><span>6TH+ VOTE</span><h3>Students choose</h3><p>Eligible students vote once for the candidate they believe deserves the Highest Honor.</p></article><article><b>04</b><span>RESULT</span><h3>Highest valid count wins</h3><p>The winner is published as the school's Highest Honor recipient.</p></article></div></div></section>

      <section className="section qualifying-honors"><div className="container"><div className="section-head"><div><p className="section-kicker">THE SIX QUALIFYING HONORS</p><h2>The path to <span>Highest Honor.</span></h2></div><p>These are the six individual honors whose recipients qualify for the final Highest Honor ballot.</p></div><div className="honor-grid">{honors.slice(0, 6).map((honor) => <article className="honor-card" key={honor.title}><span>{honor.no}</span><div><small>QUALIFYING HONOR</small><h3>{honor.title}</h3><p>{honor.text}</p></div><b>↗</b></article>)}</div></div></section>

      <section className="section leadership-section"><div className="container"><div className="section-head"><div><p className="section-kicker">STUDENT LEADERSHIP</p><h2>Meet the <span>captains.</span></h2></div><p>Each captain role has a permanent place for its current holder and room to record Best and Second Best results.</p></div><div className="leadership-grid">{leadership.map((item) => <article className="leader-card" key={item.role}><div className="leader-role"><small>{item.place.toUpperCase()}</small><h3>{item.role}</h3></div><div className="leader-rank"><div><span>BEST</span><b>Name to be added</b></div><div><span>SECOND BEST</span><b>Name to be added</b></div></div></article>)}</div></div></section>

      <section className="section honors-list"><div className="container"><div className="section-head"><div><p className="section-kicker">THE HONORS PROGRAMME</p><h2>Eight honors. <span>One highest.</span></h2></div><p>Seven honors recognise specific achievement. Best House recognises collective performance. Highest Honor stands above them all.</p></div><div className="honor-grid">{honors.map((honor) => <article className="honor-card" key={honor.title}><span>{honor.no}</span><div><small>HONOR CATEGORY</small><h3>{honor.title}</h3><p>{honor.text}</p></div><b>↗</b></article>)}</div></div></section>
      <section className="honors-quote"><div className="container"><p>“Knowledge is Power”</p><span>Every achievement begins with the courage to learn, participate and grow.</span></div></section>
      <footer className="footer"><div className="container footer-bottom"><span>© 2026 Brilliant School — Mirzaguda Branch</span><Link href="/">Back to school website →</Link></div></footer>
    </main>
  );
}
