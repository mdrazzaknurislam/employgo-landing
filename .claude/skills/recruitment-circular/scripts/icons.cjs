// Inline SVG icons, drawn with currentColor so each theme can tint them.
// Every icon is a 24x24 viewBox. Add new ones here; names are used in the spec JSON.
const stroke = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

const ICONS = {
  salary: stroke(
    '<ellipse cx="9" cy="6" rx="6" ry="2.5"/><path d="M3 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6"/><path d="M3 10v4c0 1.4 2.7 2.5 6 2.5"/><ellipse cx="15" cy="14" rx="6" ry="2.5"/><path d="M9 14v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/>'
  ),
  clock: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  home: stroke('<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>'),
  food: stroke('<path d="M6 3v8a2 2 0 0 0 4 0V3"/><path d="M8 11v10"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/>'),
  bus: stroke(
    '<rect x="4" y="3" width="16" height="14" rx="2.5"/><path d="M4 11h16"/><path d="M7 20v-3M17 20v-3"/><circle cx="8" cy="14" r=".6" fill="currentColor"/><circle cx="16" cy="14" r=".6" fill="currentColor"/>'
  ),
  medical: stroke('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>'),
  idcard: stroke(
    '<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.5 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4"/><path d="M14 10h4.5M14 13.5h4.5"/>'
  ),
  calendar: stroke('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  plane: stroke('<path d="M10.5 13.5 3 11l1.5-1.5 7.5.5 4.5-5c1-1 2.6-1.3 3.2-.7s.3 2.2-.7 3.2l-5 4.5.5 7.5L13 21l-2.5-7.5Z"/>'),
  phone: stroke(
    '<path d="M5 3.5h3.5l1.8 4.5-2.3 1.5a11 11 0 0 0 5.5 5.5l1.5-2.3 4.5 1.8V18a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2Z"/><path d="M15 3.5a6 6 0 0 1 5.5 5.5M15 7a2.5 2.5 0 0 1 2 2"/>'
  ),
  check: stroke('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  language: stroke('<path d="M4 5h9M8.5 3v2M6 5c.6 3.4 2.7 6 6 7.5"/><path d="M11 5c-.6 3.4-2.7 6-6 7.5"/><path d="m13 21 4-9 4 9M14.4 18h5.2"/>'),
  briefcase: stroke('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>'),
  coffee: stroke(
    '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9Z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c-.8 1 .8 2 0 3M12 3.5c-.8 1 .8 2 0 3"/>'
  ),
  carwash: stroke(
    '<path d="M5 17v-4l1.7-3.6A2 2 0 0 1 8.5 8h7a2 2 0 0 1 1.8 1.4L19 13v4"/><path d="M4 13h16v4H4z"/><circle cx="7.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/><path d="M8 2.5v2M12 2v2.5M16 2.5v2"/>'
  ),
  car: stroke(
    '<path d="M5 16v-3.5l1.8-4A2 2 0 0 1 8.6 7h6.8a2 2 0 0 1 1.8 1.5l1.8 4V16"/><path d="M4 12.5h16V17H4z"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/>'
  ),
  truck: stroke('<path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  chef: stroke(
    '<path d="M7 14.5V20h10v-5.5"/><path d="M7 14.5a4 4 0 1 1 1.3-7.8 4 4 0 0 1 7.4 0A4 4 0 1 1 17 14.5Z"/><path d="M7 17h10"/>'
  ),
  cleaning: stroke('<path d="M14 3 10 11"/><path d="M6.5 11h7l1.5 9.5H5z"/><path d="M8 15v5M11 15v5"/>'),
  tools: stroke(
    '<path d="M14.5 6.5a4 4 0 0 1 5-5L17 4l.5 2.5L20 7l2.5-2.5a4 4 0 0 1-5 5L8 19a2.1 2.1 0 0 1-3-3Z"/>'
  ),
  shield: stroke('<path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  star: stroke('<path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.8Z"/>'),
  mason: stroke('<path d="M3 20h18"/><path d="M4 16h7v4H4zM11 16h7v4h-7zM7.5 12h7v4h-7z"/><path d="m15 5 5 5-2 2-5-5z"/><path d="m14 6-3 3"/>'),
  electric: stroke('<path d="M13 2 5 13.5h6L10 22l8-11.5h-6Z"/>'),
  worker: stroke('<path d="M6 11a6 6 0 0 1 12 0"/><path d="M4.5 11h15"/><path d="M12 5v2.5"/><path d="M8 12.5a4 4 0 0 0 8 0"/><path d="M5 21c.8-3 3.6-5 7-5s6.2 2 7 5"/>'),
  euro: stroke('<path d="M17.5 6.5A7 7 0 1 0 17.5 17.5"/><path d="M4 10.5h9M4 13.5h9"/>'),
  warning: stroke('<path d="M12 3.5 2.5 20h19Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".7" fill="currentColor"/>'),
};

// Saudi national emblem, simplified: a palm over two crossed swords. Drawn, not traced.
ICONS.saudiEmblem = `<svg viewBox="0 0 64 64" fill="currentColor">
  <rect x="30.6" y="14" width="2.8" height="26" rx="1.2"/>
  <path d="M32 15c-4-6-12-6-17-2 6-1 11 0 15 4z"/><path d="M32 15c4-6 12-6 17-2-6-1-11 0-15 4z"/>
  <path d="M32 15c-2-7-9-10-15-9 6 2 10 5 13 10z"/><path d="M32 15c2-7 9-10 15-9-6 2-10 5-13 10z"/>
  <path d="M32 16c-6-2-12 1-15 6 4-3 9-4 14-3z"/><path d="M32 16c6-2 12 1 15 6-4-3-9-4-14-3z"/>
  <path d="M10 52c10-1 26-7 38-17l1.6 1.8C38 47 21 53 10.6 53.6z"/><path d="M54 52c-10-1-26-7-38-17l-1.6 1.8C26 47 43 53 53.4 53.6z"/>
  <rect x="45" y="31" width="7" height="2.4" rx="1" transform="rotate(42 48.5 32.2)"/><rect x="12" y="31" width="7" height="2.4" rx="1" transform="rotate(-42 15.5 32.2)"/>
</svg>`;

// Country flags for the header emblem (plain tricolours / simple shapes only).
const tri = (a, b, c, vertical = true) => vertical
  ? `<svg viewBox="0 0 60 40"><rect width="20" height="40" fill="${a}"/><rect x="20" width="20" height="40" fill="${b}"/><rect x="40" width="20" height="40" fill="${c}"/></svg>`
  : `<svg viewBox="0 0 60 40"><rect width="60" height="13.4" fill="${a}"/><rect y="13.3" width="60" height="13.4" fill="${b}"/><rect y="26.6" width="60" height="13.4" fill="${c}"/></svg>`;
ICONS.flagItaly = tri("#009246", "#ffffff", "#ce2b37");
ICONS.flagRomania = tri("#002b7f", "#fcd116", "#ce1126");
ICONS.flagHungary = tri("#ce2939", "#ffffff", "#477050", false);
ICONS.flagBulgaria = tri("#ffffff", "#00966e", "#d62612", false);
ICONS.flagRussia = tri("#ffffff", "#0039a6", "#d52b1e", false);
ICONS.flagPoland = `<svg viewBox="0 0 60 40"><rect width="60" height="20" fill="#fff"/><rect y="20" width="60" height="20" fill="#dc143c"/></svg>`;
ICONS.flagJapan = `<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="12" fill="#bc002d"/></svg>`;

// Decorative coffee bean for the coffee theme.
ICONS.bean = `<svg viewBox="0 0 24 32"><ellipse cx="12" cy="16" rx="10" ry="14" fill="currentColor"/><path d="M12 3c-4 6 4 12 0 26" stroke="rgba(0,0,0,.35)" stroke-width="2" fill="none"/></svg>`;

function icon(name) {
  return ICONS[name] || ICONS.briefcase;
}

module.exports = { ICONS, icon };
