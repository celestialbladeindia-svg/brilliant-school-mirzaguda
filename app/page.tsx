const facilities = [
  { icon: "▦", title: "Smart Classrooms", text: "Interactive learning spaces designed to make every lesson more engaging." },
  { icon: "✦", title: "Study N Learn Digital Boards", text: "Our Study N Learn digital boards bring lessons and concepts to life." },
  { icon: "◈", title: "Projectors & TVs", text: "Projectors and classroom TVs support visual, multimedia and interactive learning." },
  { icon: "⌁", title: "Playground", text: "Space for sport, movement, teamwork and healthy competition." },
];

const activities = ["Sports", "Cultural Events", "Competitions", "Celebrations", "Field Trips", "Clubs"];

const gallery = [
  { label: "Campus", className: "gallery-one" },
  { label: "Celebrations", className: "gallery-two" },
  { label: "Activities", className: "gallery-three" },
  { label: "Sports", className: "gallery-four" },
];

const socialLinks = [
  { label: "Instagram", handle: "@brilliant_school_mirzaguda", href: "https://www.instagram.com/brilliant_school_mirzaguda/" },
  { label: "Facebook", handle: "Brilliant School Mirzaguda", href: "https://www.facebook.com/" },
  { label: "YouTube", handle: "@brilliantschoolmz", href: "https://www.youtube.com/@brilliantschoolmz" },
];

export default function Home() {
  return (
    <main>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>SSC Curriculum</span>
          <span className="topbar-dot" />
          <span>English Medium</span>
          <span className="topbar-dot" />
          <span>Mirzaguda Branch</span>
          <a href="#contact">+91 99483 14499 →</a>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="Brilliant School home">
            <img src="/logo.svg" alt="Brilliant School logo" />
            <span><strong>BRILLIANT</strong><small>SCHOOL · MIRZAGUDA</small></span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#facilities">Facilities</a>
            <a href="#activities">Activities</a>
            <a href="#achievements">Achievements</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-cta" href="#admissions">Admissions <span>↗</span></a>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span /> BRILLIANT SCHOOL · MIRZAGUDA BRANCH</div>
            <h1>Where curiosity<br /><em>becomes confidence.</em></h1>
            <p>Learning with purpose. Growing with character. Building a brighter future — one student at a time.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#admissions">Explore admissions <span>↗</span></a>
              <a className="button button-ghost" href="#about">Discover our school <span>↓</span></a>
            </div>
            <div className="hero-proof">
              <div className="proof-item"><strong>SSC</strong><span>Curriculum</span></div>
              <div className="proof-line" />
              <div className="proof-item"><strong>3</strong><span>Languages</span></div>
              <div className="proof-line" />
              <div className="proof-item"><strong>∞</strong><span>Possibilities</span></div>
            </div>
          </div>

          <div className="hero-art" aria-label="Campus photo placeholder">
            <div className="art-frame">
              <div className="sun" />
              <div className="cloud cloud-a" />
              <div className="cloud cloud-b" />
              <div className="school-building">
                <div className="roof" />
                <div className="building-body">
                  <div className="school-sign">BRILLIANT SCHOOL</div>
                  <div className="windows"><i /><i /><i /><i /><i /><i /></div>
                  <div className="door" />
                </div>
              </div>
              <div className="ground" />
              <div className="art-note"><span>01</span><b>Campus visual</b><small>Final photography coming soon</small></div>
            </div>
            <div className="floating-badge"><span>✦</span><b>Knowledge<br />is Power</b></div>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container split-grid">
          <div>
            <p className="section-kicker">01 · ABOUT THE SCHOOL</p>
            <h2>A place to learn.<br /><span>A place to become.</span></h2>
          </div>
          <div className="about-copy">
            <p className="lead">Brilliant School — Mirzaguda Branch is a Government of Telangana recognised English-medium SSC school built around meaningful learning, strong foundations and the confidence to step into the world.</p>
            <p>We aim to create an environment where students can ask questions, discover their strengths, participate beyond the classroom and grow into thoughtful, capable individuals.</p>
            <a className="text-link" href="#contact">Learn more about Brilliant School <span>→</span></a>
          </div>
        </div>
      </section>

      <section id="facilities" className="section facilities-section">
        <div className="container">
          <div className="section-head">
            <div><p className="section-kicker">02 · THE LEARNING ENVIRONMENT</p><h2>Made for <span>modern learning.</span></h2></div>
            <p>Spaces and tools that help students stay curious, engaged and ready for what comes next.</p>
          </div>
          <div className="facility-grid">
            {facilities.map((item, index) => (
              <article className="facility-card" key={item.title}>
                <div className="card-number">0{index + 1}</div>
                <div className="facility-icon">{item.icon}</div>
                <h3>{item.title}</h3><p>{item.text}</p><span className="card-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="activities" className="section activities-section">
        <div className="container activity-grid">
          <div className="activity-copy">
            <p className="section-kicker">03 · BEYOND THE CLASSROOM</p>
            <h2>Learning doesn't<br /><span>stop at the bell.</span></h2>
            <p>Sports, culture, competition and exploration give students room to find what they love — and learn how to work with others.</p>
            <a className="text-link" href="#gallery">See school life <span>→</span></a>
          </div>
          <div className="activity-list">
            {activities.map((activity, index) => <div className="activity-row" key={activity}><span>0{index + 1}</span><b>{activity}</b><i>↗</i></div>)}
          </div>
        </div>
      </section>

      <section id="achievements" className="section achievement-section">
        <div className="container">
          <div className="section-head achievement-head"><div><p className="section-kicker">04 · STUDENT ACHIEVEMENTS</p><h2>Room to <span>shine.</span></h2></div><p>Real stories from our students will live here — competitions, academics, sports and moments worth celebrating.</p></div>
          <div className="achievement-grid">
            <article className="achievement-feature"><span className="placeholder-tag">CONTENT PLACEHOLDER</span><div><p>Student achievement</p><h3>Celebrating effort,<br />progress & excellence.</h3><a href="#contact">Add your story →</a></div></article>
            <div className="achievement-stack"><article><span>01</span><div><b>Academic excellence</b><small>Achievement details coming soon</small></div></article><article><span>02</span><div><b>Sports & competitions</b><small>Achievement details coming soon</small></div></article><article><span>03</span><div><b>Creative & cultural</b><small>Achievement details coming soon</small></div></article></div>
          </div>
        </div>
      </section>

      <section id="events" className="section events-section">
        <div className="container">
          <div className="section-head"><div><p className="section-kicker">05 · WHAT'S HAPPENING</p><h2>School <span>events.</span></h2></div><p>Keep up with celebrations, activities, competitions and important dates.</p></div>
          <div className="event-placeholder"><div className="event-date"><strong>—</strong><span>DATE</span></div><div><span className="placeholder-tag">UPCOMING EVENT PLACEHOLDER</span><h3>Your next school event belongs here.</h3><p>Management can add the title, date, description and photographs later through the planned admin system.</p></div><span className="event-arrow">↗</span></div>
        </div>
      </section>

      <section id="gallery" className="section gallery-section">
        <div className="container">
          <div className="section-head"><div><p className="section-kicker">06 · SCHOOL LIFE</p><h2>Moments worth <span>remembering.</span></h2></div><p>A gallery of the people, places and moments that make Brilliant School feel like home.</p></div>
          <div className="gallery-grid">{gallery.map((item, index) => <div className={`gallery-card ${item.className}`} key={item.label}><span>0{index + 1}</span><b>{item.label}</b></div>)}</div>
        </div>
      </section>

      <section id="admissions" className="admission-section">
        <div className="container admission-inner"><div><p className="section-kicker">07 · ADMISSIONS</p><h2>Ready to begin<br /><span>the journey?</span></h2><p>Tell us a little about your child and our team can help you with the next steps.</p></div><a className="button button-light" href="#contact">Make an enquiry <span>↗</span></a></div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-grid">
          <div><p className="section-kicker">08 · FIND US</p><h2>Come say<br /><span>hello.</span></h2><p className="contact-intro">Brilliant School — Mirzaguda Branch<br />2-88, Mirzaguda X Road, Mirzaguda (V),<br />Janawada, Shankarpally (M), RR District, Telangana — 500075</p><div className="contact-links"><a href="mailto:brilliantschoolm@gmail.com">brilliantschoolm@gmail.com <span>↗</span></a><a href="tel:+919948314499">+91 99483 14499 <span>↗</span></a></div></div>
          <div className="contact-card"><div className="map-placeholder"><div className="map-pin">✦</div><span>Mirzaguda</span><small>2-88, Mirzaguda X Road · 500075</small></div><div className="contact-card-bottom"><div><span>Languages</span><b>Hindi · Telugu · English</b></div><div><span>Curriculum</span><b>SSC · English Medium</b></div></div></div>
        </div>
      </section>

      <section className="section social-section">
        <div className="container">
          <div className="section-head"><div><p className="section-kicker">09 · STAY CONNECTED</p><h2>Follow <span>school life.</span></h2></div><p>Find Brilliant School — Mirzaguda on our official social channels.</p></div>
          <div className="social-grid">{socialLinks.map((social, index) => <a className="social-card" href={social.href} target="_blank" rel="noreferrer" key={social.label}><span>0{index + 1}</span><div><small>{social.label}</small><b>{social.handle}</b></div><i>↗</i></a>)}</div>
        </div>
      </section>

      <footer className="footer"><div className="container footer-main"><div className="footer-brand"><img src="/logo.svg" alt="Brilliant School"/><div><strong>BRILLIANT SCHOOL</strong><span>Mirzaguda Branch · Knowledge is Power</span></div></div><div className="footer-nav"><a href="#about">About</a><a href="#admissions">Admissions</a><a href="#facilities">Facilities</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div><div className="socials">{socialLinks.map((social) => <a href={social.href} target="_blank" rel="noreferrer" key={social.label}>{social.label}</a>)}</div></div><div className="container footer-bottom"><span>© 2026 Brilliant School — Mirzaguda Branch</span><span>Public website · Private portal coming separately</span></div></footer>
    </main>
  );
}
