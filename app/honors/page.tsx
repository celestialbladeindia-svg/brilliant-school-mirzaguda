import Link from "next/link";

const leadership = [
  { role: "School Captain", place: "Captain", first: "Name to be added", second: "Name to be added" },
  { role: "School Vice-Captain", place: "Vice-Captain", first: "Name to be added", second: "Name to be added" },
  { role: "House Captain", place: "Captain", first: "Name to be added", second: "Name to be added" },
  { role: "House Vice-Captain", place: "Vice-Captain", first: "Name to be added", second: "Name to be added" },
  { role: "Sports Captain", place: "Captain", first: "Name to be added", second: "Name to be added" },
  { role: "Sports Vice-Captain", place: "Vice-Captain", first: "Name to be added", second: "Name to be added" },
];

const honors = [
  { no: "01", title: "Best House", text: "Recognises the House with outstanding overall performance, teamwork, discipline and participation." },
  { no: "02", title: "Best Student Overall", text: "The highest individual school honour, celebrating an exceptional balance of academics, character, leadership and participation." },
  { no: "03", title: "Best Student — Academics", text: "Recognises outstanding academic performance, consistency, curiosity and commitment to learning." },
  { no: "04", title: "Best Student — Sports", text: "Celebrates sporting excellence, teamwork, discipline, sportsmanship and dedication." },
  { no: "05", title: "Best Student — Cultural", text: "Honours exceptional contribution to cultural, creative and performing activities." },
  { no: "06", title: "Best Student — Leadership", text: "Recognises students who lead by example, support others and make a positive difference." },
  { no: "07", title: "Best Student — Discipline", text: "Celebrates exemplary conduct, responsibility, punctuality and respect for the school community." },
  { no: "08", title: "Best House — Academics", text: "Awarded to the House with the strongest collective academic performance." },
  { no: "09", title: "Best House — Sports", text: "Recognises outstanding sporting participation, performance and sportsmanship." },
  { no: "10", title: "Best House — Activities", text: "Celebrates the House contributing most actively to competitions, celebrations and co-curricular life." },
  { no: "11", title: "Most Improved Student", text: "Recognises remarkable growth, perseverance and progress over the academic year." },
  { no: "12", title: "Special Recognition", text: "For exceptional achievement, service, initiative or contribution deserving school-wide recognition." },
  { no: "13", title: "Best Captain", text: "Recognises the captain who demonstrates exceptional leadership, responsibility, teamwork and service." },
  { no: "14", title: "Best Vice-Captain", text: "Honours an outstanding vice-captain for support, initiative, reliability and leadership." },
  { no: "15", title: "Outstanding Student Council Leadership", text: "Recognises exceptional contribution to student leadership and the wider school community." },
  { no: "16", title: "Student Council Service Award", text: "Honours a council member whose service, responsibility and initiative stand out." },
];

export default function HonorsPage() {
  return (
    <main className="honors-page">
      <header className="honors-nav"><div className="container honors-nav-inner"><Link href="/" className="honors-brand"><img src="/photo.jpg" alt="Brilliant School" /><span><b>BRILLIANT SCHOOL</b><small>Mirzaguda Branch</small></span></Link><Link href="/" className="honors-back">← Back to school</Link></div></header>
      <section className="honors-hero"><div className="honors-orb" /><div className="container"><p className="section-kicker">BRILLIANT SCHOOL · LEADERSHIP & RECOGNITION</p><h1>Honors that<br /><em>celebrate excellence.</em></h1><p>Leadership, achievement, service and the people who make Brilliant School stronger.</p></div></section>

      <section className="section leadership-section"><div className="container"><div className="section-head"><div><p className="section-kicker">STUDENT LEADERSHIP</p><h2>Meet the <span>captains.</span></h2></div><p>Every captain has a dedicated place for the current student, with Best and Second Best recognition alongside the role when results are announced.</p></div><div className="leadership-grid">{leadership.map((item) => <article className="leader-card" key={item.role}><div className="leader-role"><small>{item.place.toUpperCase()}</small><h3>{item.role}</h3></div><div className="leader-rank"><div><span>BEST</span><b>{item.first}</b></div><div><span>SECOND BEST</span><b>{item.second}</b></div></div></article>)}</div></div></section>

      <section className="section honors-list"><div className="container"><div className="section-head"><div><p className="section-kicker">THE HONORS PROGRAMME</p><h2>Many ways to <span>shine.</span></h2></div><p>The categories are ready for annual winners. Once names and results are supplied, the selected students can be displayed here automatically alongside their leadership roles.</p></div><div className="honor-grid">{honors.map((honor) => <article className="honor-card" key={honor.title}><span>{honor.no}</span><div><small>HONOR CATEGORY</small><h3>{honor.title}</h3><p>{honor.text}</p></div><b>↗</b></article>)}</div></div></section>
      <section className="honors-quote"><div className="container"><p>“Knowledge is Power”</p><span>Every achievement begins with the courage to learn, participate and grow.</span></div></section>
      <footer className="footer"><div className="container footer-bottom"><span>© 2026 Brilliant School — Mirzaguda Branch</span><Link href="/">Back to school website →</Link></div></footer>
    </main>
  );
}
