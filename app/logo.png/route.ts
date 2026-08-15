const logo = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
<defs><radialGradient id="bg" cx="50%" cy="35%"><stop offset="0" stop-color="#1672c9"/><stop offset="1" stop-color="#06356f"/></radialGradient></defs>
<circle cx="150" cy="150" r="143" fill="#f5f7f8"/>
<circle cx="150" cy="150" r="132" fill="url(#bg)" stroke="#0b2346" stroke-width="5"/>
<circle cx="150" cy="150" r="119" fill="none" stroke="#f2bd3f" stroke-width="2" opacity=".8"/>
<text x="150" y="55" fill="#fff" font-family="Arial,sans-serif" font-size="25" font-weight="700" text-anchor="middle" letter-spacing="2">BRILLIANT SCHOOL</text>
<text x="150" y="260" fill="#f2bd3f" font-family="Arial,sans-serif" font-size="16" font-weight="700" text-anchor="middle" letter-spacing="1.5">KNOWLEDGE IS POWER</text>
<path d="M78 185 Q150 228 222 185 L222 205 Q150 246 78 205Z" fill="#f6f8fb" stroke="#d9e4ef" stroke-width="3"/>
<path d="M78 185 Q150 205 222 185" fill="none" stroke="#b8c8d8" stroke-width="3"/>
<path d="M150 84 C128 84 112 101 112 122 C112 137 122 146 128 154 C133 160 135 166 135 174 H165 C165 166 167 160 172 154 C178 146 188 137 188 122 C188 101 172 84 150 84Z" fill="#ffd24f" stroke="#f2bd3f" stroke-width="4"/>
<rect x="137" y="174" width="26" height="8" rx="4" fill="#f2bd3f"/>
<rect x="140" y="184" width="20" height="7" rx="3" fill="#f2bd3f"/>
<path d="M150 65 V74 M100 85 L108 93 M200 85 L192 93 M88 128 H99 M212 128 H201" stroke="#f2bd3f" stroke-width="5" stroke-linecap="round"/>
<g fill="#f2bd3f"><path d="M68 143l4 9 10 1-8 7 2 10-8-5-9 5 2-10-8-7 10-1z"/><path d="M232 143l4 9 10 1-8 7 2 10-8-5-9 5 2-10-8-7 10-1z"/></g>
</svg>`;

export function GET() {
  return new Response(logo, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=31536000, immutable" } });
}
