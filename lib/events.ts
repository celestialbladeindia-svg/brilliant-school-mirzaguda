import eventsData from "../data/events.json";
export type SchoolEvent = { id:string; name:string; date:string; time:string; location:string; image:string; description:string; published:boolean };
export function getEvents(): SchoolEvent[] { return eventsData.events as SchoolEvent[]; }
export function getPublishedEvents(): SchoolEvent[] { return getEvents().filter(event => event.published); }
