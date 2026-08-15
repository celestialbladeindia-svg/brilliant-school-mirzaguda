import Link from "next/link";
import { getPublishedEvents } from "../../lib/events";
import "./events.css";

export default function EventsPage() {
  const events = getPublishedEvents();
  return <main className="events-page"><header><Link href="/">← Brilliant School</Link><span>EVENTS · MIRZAGUDA</span></header><section className="events-hero"><small>WHAT'S HAPPENING</small><h1>School <em>events.</em></h1><p>Celebrations, competitions, activities and important moments from Brilliant School.</p></section><section className="event-list">{events.length === 0 ? <div className="empty"><b>EVENTS COMING SOON</b><h2>Nothing published yet.</h2><p>When an event is published from Administrative Hall, it will appear here.</p></div> : events.map(event => <article key={event.id}>{event.image && <img src={event.image} alt=""/>}<div><small>{event.date}{event.time ? ` · ${event.time}` : ""}</small><h2>{event.name}</h2><p>{event.description}</p>{event.location && <span>{event.location}</span>}</div></article>)}</section><footer><Link href="/honors">Honors →</Link><Link href="/">Back to school →</Link></footer></main>;
}
