import content from "../data/site-content.json";

export type SiteContent = typeof content;
export function getSiteContent(): SiteContent { return content; }
