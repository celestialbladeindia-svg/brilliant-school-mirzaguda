import Link from "next/link";

const honors = [
  { no: "01", title: "Best House", text: "Recognises the House that demonstrates outstanding overall performance, teamwork, discipline and participation throughout the year." },
  { no: "02", title: "Best Student Overall", text: "The highest individual school honour, celebrating an exceptional balance of academics, character, leadership and participation." },
  { no: "03", title: "Best Student — Academics", text: "Recognises outstanding academic performance, consistency, curiosity and commitment to learning." },
  { no: "04", title: "Best Student — Sports", text: "Celebrates sporting excellence, teamwork, discipline, sportsmanship and dedication." },
  { no: "05", title: "Best Student — Cultural", text: "Honours exceptional contribution to cultural, creative and performing activities." },
  { no: "06", title: "Best Student — Leadership", text: "Recognises students who lead by example, support others and make a positive difference in school life." },
  { no: "07", title: "Best Student — Discipline", text: "Celebrates exemplary conduct, responsibility, punctuality and respect for the school community." },
  { no: "08", title: "Best House — Academics", text: "Awarded to the House with the strongest academic contribution and collective learning performance." },
  { no: "09", title: "Best House — Sports", text: "Recognises the House with outstanding sporting participation, performance and sportsmanship." },
  { no: "10", title: "Best House — Activities", text: "Celebrates the House that contributes most actively to competitions, celebrations and co-curricular life." },
  { no: "11", title: "Most Improved Student", text: "Recognises remarkable growth, perseverance and progress over the academic year." },
  { no: "12", title: "Special Recognition", text: "A flexible honour for exceptional achievements, service, initiative or contributions that deserve school-wide recognition." },
];

export default function HonorsPage() {
  return (
    <main className="honors-page">
      <header className="honors-nav">
        <div className="container honors-nav-inner">
          <Link href="/" className="honors-brand"><img src="/photo.jpg" alt="Brilliant School" /><span><b>BRILLIANT SCHOOL</b><small>Mirzaguda Branch</small></span></Link>
          <Link href="/" className="honors-back">← Back to school</Link>
        </div>
      </header>
      <section className="honors-hero">
        <div className="honors-orb" />
        <div className="container">
          <p className="section-kicker">BRILLIANT SCHOOL · RECOGNITION</p>
          <h1>Honors that<br /><em>celebrate excellence.</em></h1>
          <p>Recognition for the students and Houses who make Brilliant School stronger through learning, character, leadership, creativity and teamwork.</p>
        </div>
      </section>
      <section className="honors-list section">
        <div className="container">
          <div className="section-head"><div><p className="section-kicker">THE HONORS PROGRAMME</p><h2>Many ways to <span>shine.</span></h2></div><p>These categories form the foundation for the school's annual recognition programme. Winners and year-specific details can be added later.</p></div>
          <div className="honor-grid">{honors.map((honor) => <article className="honor-card" key={honor.title}><span>{honor.no}</span><div><small>HONOR CATEGORY</small><h3>{honor.title}</h3><p>{honor.text}</p></div><b>↗</b></article>)}</div>
        </div>
      </section>
      <section className="honors-quote"><div className="container"><p>“Knowledge is Power”</p><span>Every achievement begins with the courage to learn, participate and grow.</span></div></section>
      <footer className="footer"><div className="container footer-bottom"><span>© 2026 Brilliant School — Mirzaguda Branch</span><Link href="/">Back to school website →</Link></div></footer>
    </main>
  );
}
