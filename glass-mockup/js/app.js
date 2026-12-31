/* ==========================================================================
   Q-BITS EDRMS — glass UI mockup
   Single-page app (hash routing, no build step) so it runs on GitHub Pages.

   Journeys kept from the live system:
     Registry  → sends file to Marking Officer
     Marking   → minutes the folios, marks to an Action Officer → back to Registry
     Registry  → sends file to the marked Action Officer
     Action    → Responses / Request files / Delegate / Done → back to Registry
     Registry  → files it away (or sends it round again)
   ========================================================================== */

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const ICONS = {
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  grid: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  gridView: '<rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  folders: '<path d="M20 17a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.9a2 2 0 0 1-1.69-.9l-.81-1.2a2 2 0 0 0-1.67-.9H8a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2Z"/><path d="M2 8v11a2 2 0 0 0 2 2h14"/>',
  folderPlus: '<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  inboxIn: '<path d="M12 3v12"/><path d="m8 11 4 4 4-4"/><path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  scrollDown: '<path d="m7 6 5 5 5-5"/><path d="m7 13 5 5 5-5"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  arrowL: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  filePlus: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M12 18v-6"/>',
  fileEdit: '<path d="M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  sortUD: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  reply: '<path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
  printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  penLine: '<path d="M14.5 4.5a2.1 2.1 0 0 1 3 3L9 16l-4 1 1-4Z"/><path d="m13 6 3 3"/><path d="M4 21c2-1.5 3.5-1.5 5 0s3 1.5 4.5 0 3-1.5 4.5 0"/>',
  pen: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
  stamp: '<path d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  listChecks: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  sidebar: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  moreH: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  sticky: '<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>',
  fold: '<path d="M4 4h16v9l-7 7H4z"/><path d="M20 13h-7v7"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  swap: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M10.5 11.5H12v5"/><path d="M10 16.5h4"/><path d="M12 7.6h.01"/>',
  scan: '<rect x="2.5" y="2.5" width="19" height="19" rx="4.5"/><path d="M7 10V8a1 1 0 0 1 1-1h2M14 7h2a1 1 0 0 1 1 1v2M17 14v2a1 1 0 0 1-1 1h-2M10 17H8a1 1 0 0 1-1-1v-2"/>',
  chat: '<path d="M7 18.5 4.5 21v-3.2A3 3 0 0 1 3 15.2V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9.2a3 3 0 0 1-3 3Z"/>',
  sparkles: '<path d="M10.6 19.5H3.5v-15h8.6v7.2"/><circle cx="15.2" cy="11.6" r="3.1"/><path d="M13.4 4.5h7.1v15h-8.6v-7.9"/><circle cx="8.8" cy="11.6" r="3.1"/>',   /* the Q-BITS mark (no stars in the system) */
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/>',
  pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
  bellOff: '<path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="m2 2 20 20"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

const ROMAN = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const toRoman = n => ROMAN.reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
const fromRoman = r => { const m = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }; let t = 0; for (let i = 0; i < (r || '').length; i++) { const a = m[r[i]], b = m[r[i + 1]] || 0; t += a < b ? -a : a; } return t; };

const fmtDate = iso => new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' });
const fmtDay = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtLong = iso => new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const fmtDT = iso => new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const fmtSize = kb => kb >= 1024 ? (kb / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(kb)) + ' KB';
function ago(iso) {
  const s = Math.max(0, (Date.now() - new Date(iso)) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + ' mins ago';
  if (s < 86400) return Math.floor(s / 3600) + 'h ago';
  const d = Math.floor(s / 86400); return d === 1 ? '1 day ago' : d + 'd ago';
}
const daysSince = iso => (Date.now() - new Date(iso)) / 864e5;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const AV_COLORS = ['#007F7B', '#6d28d9', '#0f766e', '#b45309', '#c2410c', '#be185d', '#0369a1', '#3f6212']; // all at least 4.5:1 with white initials
const avColor = s => AV_COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % AV_COLORS.length];
const avatar = (pid, cls = '') => { const p0 = person(pid), p = pid === meId() && PEOPLE[pid] ? PEOPLE[pid] : p0; return `<span class="av ${cls}" style="background:${avColor(p.name)}" title="${esc(p.name)}">${initials(p.name)}</span>`; };

/* ---------- state ---------- */
const KEY = 'qbits-edrms-glass-mock';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || S.v !== 7) S = seedState();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked: keep in memory */ } };
const nid = p => p + (++S.seq);
const ensureIds = () => { S.files.forEach(f => f.docs.forEach(d => { d.stickies = d.stickies || []; d.minutes.forEach(m => { if (!m.id) m.id = nid('m'); });
  d.minutes.filter(m => m.n).sort((a, b) => (a.at || '').localeCompare(b.at || '')).forEach((m, i) => { m.n = toRoman(i + 1); }); })); ensureRecords(); };
/* Physical custody, file opening/closing/disposal and census, as in the live Registry */
/* Classification scheme (uploaded by the Registry in Settings): classes, each with sub-classes for correspondence */
const CLASS_SEED = [
  { code: 'ADM', name: 'Administration', subs: ['General correspondence', 'Meetings and minutes', 'Circulars and notices', 'Office accommodation'] },
  { code: 'FIN', name: 'Finance', subs: ['Budget', 'Payments and invoices', 'Audit'] },
  { code: 'HRM', name: 'Human Resource Management', subs: ['Appointments', 'Leave', 'Training', 'Discipline'] },
  { code: 'PRC', name: 'Procurement', subs: ['Tenders', 'Contracts', 'Deliveries'] },
  { code: 'HSV', name: 'Health Services', subs: ['Immunization', 'Hospitals and facilities', 'Disease outbreaks', 'Health products'] },
  { code: 'LEG', name: 'Legal', subs: ['Legislation', 'Agreements', 'Court matters'] },
  { code: 'ICT', name: 'ICT', subs: ['Systems', 'Equipment', 'Data and security'] },
];
const classOf = code => (S.classes || []).find(c => c.code === code);
/* Letter categories in HR (personnel) files */
const HR_CATS = ['Appointment', 'Confirmation in appointment', 'Promotion', 'Transfer and deployment', 'Leave', 'Training and development', 'Performance appraisal', 'Discipline', 'Salary and allowances', 'Medical', 'Retirement and exit', 'General'];
/* Designations in order of seniority, for every list of officers */
const DESIG_ORDER = [/cabinet secretary/i, /principal secretary/i, /director general/i, /^director\b/i, /deputy director/i, /^head\b/i, /assistant director/i, /^secretary$/i, /registry officer/i];
const desigRank = p => { const t = p.title || ''; const i = DESIG_ORDER.findIndex(r => r.test(t)); return i < 0 ? DESIG_ORDER.length : i; };
const byDesig = (a, b) => desigRank(a) - desigRank(b) || (a.title || '').localeCompare(b.title || '') || a.name.localeCompare(b.name);
/* Reasons for opening and closing a file */
const OPEN_NEW = 'The subject does not have a file yet';
const OPEN_FULL = () => `The file exceeds ${S.maxFolios || 200} folios`;
const CLOSE_FULL = () => `The file exceeds ${S.maxFolios || 200} folios – continued in a new volume`;
const SUPERSEDED = 'Superseded by another file';
const LIFE = ['Current', 'Semi-Current', 'Non-Current'];
const LIFE_OLD = { Active: 'Current', 'Semi-active': 'Semi-Current', Dormant: 'Non-Current' };
function ensureRecords() {
  S.classes = S.classes || JSON.parse(JSON.stringify(CLASS_SEED));
  const CONF_MAP = { Public: 'Restricted', Internal: 'Restricted' };   /* levels are Top Secret, Secret, Confidential, Restricted */
  S.files.forEach(f => { f.type = 'original'; if (CONF_MAP[f.confidentiality]) f.confidentiality = CONF_MAP[f.confidentiality]; f.docs.forEach(d => { if (CONF_MAP[d.confidentiality]) d.confidentiality = CONF_MAP[d.confidentiality]; }); });
  (S.letters || []).forEach(l => { if (CONF_MAP[l.conf]) l.conf = CONF_MAP[l.conf]; });
  /* No sub-folios (1a, 1b): each one becomes the next whole folio, oldest first, and remembers the folio it answers */
  S.files.forEach(f => { const subs = f.docs.filter(d => /\D$/.test(d.folio)).sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    subs.forEach(d => { d.replyTo = d.replyTo || d.folio.replace(/\D+$/, ''); d.folio = nextFolio({ docs: f.docs.filter(x => !/\D$/.test(x.folio)) }); }); });
  const RS = { 'Existing file is full – new volume needed': OPEN_NEW, 'New subject with no existing file': OPEN_NEW, 'Correspondence waiting for a file of its own': OPEN_NEW, 'File is full': CLOSE_FULL(), 'Subject merged into another file': SUPERSEDED, 'No action for over two years': 'Matter concluded' };
  (S.recReqs || []).forEach(x => { if (RS[x.reason]) x.reason = RS[x.reason]; });
  S.files.forEach(f => { if (LIFE_OLD[f.activity]) f.activity = LIFE_OLD[f.activity]; f.docs.forEach(d => { if (d.status === 'landing') d.status = 'filed'; }); });   /* no Landing Queue: uploads join the file straight away */
  S.files.forEach((f, i) => { f.state = f.state || 'Open'; f.location = f.location || `Registry Room ${f.registry === 'hr' ? 4 : 2} · Rack ${String.fromCharCode(65 + i % 4)} · Shelf ${1 + i % 5}`; });
  const doc1 = id => S.files.find(f => f.id === id)?.docs[0]?.id || null;
  S.handovers = S.handovers || [
    { id: 'h1', fileId: 'f6', what: 'file', docId: null, toKind: 'officer', to: 'vera', room: '', purpose: 'Briefing before the Senate hearing', status: 'RECEIVED', sent: daysAgo(1, 10), received: daysAgo(1, 11), by: 'john' },
    { id: 'h2', fileId: 'f2', what: 'document', docId: doc1('f2'), toKind: 'room', to: '', room: 'Board Room, 3rd floor', purpose: 'Audit inspection', status: 'SENT', sent: daysAgo(0, 9), by: 'john' },
    { id: 'h3', fileId: 'f3', what: 'file', docId: null, toKind: 'officer', to: 'otieno', room: '', purpose: 'Draft the press statement', status: 'RETURNED', sent: daysAgo(6, 9), received: daysAgo(6, 10), returned: daysAgo(0, 8), by: 'john' },
    { id: 'h4', fileId: 'f10', what: 'file', docId: null, toKind: 'officer', to: 'erickson', room: '', purpose: 'ICT handover report', status: 'CLOSED', sent: daysAgo(12, 9), received: daysAgo(12, 11), returned: daysAgo(8, 15), closed: daysAgo(8, 16), by: 'john' },
  ];
  S.recReqs = S.recReqs || [
    { id: 'q1', type: 'OPEN', series: 'MOH/ADM/1/1', subject: 'Cold Chain Equipment Maintenance', fileId: null, reason: OPEN_NEW, status: 'Approved', at: daysAgo(3, 11), decision: daysAgo(2, 9), decidedBy: 'dor', by: 'john' },
    { id: 'q2', type: 'CLOSE', fileId: 'f10', reason: 'Matter concluded', status: 'Awaiting approval', at: daysAgo(1, 14), by: 'john' },
    { id: 'q3', type: 'DISPOSE', fileId: 'f11', reason: 'Retention period has ended', status: 'Rejected', at: daysAgo(9, 10), decision: daysAgo(7, 12), decidedBy: 'dor', note: 'Audit query still open', by: 'john' },
    { id: 'q4', type: 'CLOSE', fileId: 'f8', reason: 'Matter concluded', status: 'Approved', at: daysAgo(6, 10), decision: daysAgo(5, 9), decidedBy: 'dor', by: 'john' },
    { id: 'q5', type: 'DISPOSE', fileId: null, series: 'MOH/ADM/2/4', subject: 'Staff Circulars 2014', reason: 'Retention period has ended', status: 'Approved', at: daysAgo(15, 11), decision: daysAgo(14, 10), decidedBy: 'dor', by: 'john' },
  ];
  /* A second closed file for the Closed File Register: superseded by another file */
  if (!S.closedSeed2) { const c = S.files.find(f => f.id === 'f11'), by = S.files.find(f => f.id === 'f9'); S.closedSeed2 = true;
    if (c && by && c.state === 'Open') { Object.assign(c, { state: 'Closed', activity: 'Semi-Current', closedAt: daysAgo(20, 11), closeReason: SUPERSEDED, supersededBy: by.id });
      S.recReqs.push({ id: 'q6', type: 'CLOSE', fileId: c.id, reason: SUPERSEDED, supersededBy: by.id, status: 'Approved', at: daysAgo(22, 10), decision: daysAgo(20, 11), decidedBy: 'dor', by: 'john' }); } }
  if (S.recReqs.some(x => x.id === 'q4' && x.status === 'Approved')) { const c = S.files.find(f => f.id === 'f8'); if (c && c.state === 'Open' && !S.recClosedSeeded) { c.state = 'Closed'; S.recClosedSeeded = true; } }
  S.censuses = S.censuses || [];
  if (!S.senders) {
    const names = new Map();
    S.files.flatMap(f => f.docs).forEach(d => {
      if (d.kind !== 'response' && d.from && !/Directorate|Department|Unit|Management|Resource|Planning|Records|ICT/.test(d.from)) names.set(d.from, (names.get(d.from) || '') + 's');
      if (d.kind === 'response' && d.to) names.set(d.to.split(',')[0].trim(), (names.get(d.to.split(',')[0].trim()) || '') + 'r');
    });
    S.senders = [...names].map(([name, u], i) => ({ id: 'ms' + i, name, as: u.includes('s') && u.includes('r') ? 'both' : u.includes('r') ? 'recipient' : 'sender', on: true }));
  }
}
ensureIds();

let theme = 'light';
let LIVE_ROUTES = {}, LIVE_AFTER = null; // filled by js/live.js
try { theme = localStorage.getItem('edrms-theme') || 'light'; } catch (e) { /* storage blocked */ }
document.documentElement.dataset.theme = theme;
try { if (localStorage.getItem('edrms-side-mini') === '1') document.body.classList.add('side-mini'); } catch (e) { /* storage blocked */ }
const freshUpload = () => ({ tab: 'single', step: 1, fileId: '', files: [], metas: [], idx: 0, err: '', phase: 0 });
const ui = { navStack: [location.hash || "#/"],
  loginRole: 'registry',
  files: { q: '', sort: 'recent', show: 'all', reg: 'all', view: 'grid' },
  dash: { tab: 'all', q: '', stage: '', filter: false, dir: 'desc' },
  upload: freshUpload(), newFile: null, resp: null, showMv: false,
  ho: null, rec: { type: 'OPEN', series: '', subject: '', fileId: '', reason: '', err: '', fstate: 'all' },
  senders: { q: '', off: false, edit: '' },
  census: { id: '', title: '', date: new Date().toISOString().slice(0, 10), covers: 'all', by: '' },
  sel: null, editing: null, fileTab: 'folios',
  fabOpen: false, aiSeen: false, chat: [], capRects: [],
  guideQ: '', mvFile: '', stickyColor: 'yellow',
};

const role = () => S.session;
/* page zoom (desktop sizing × font size): divide screen pixels by this before placing fixed menus */
const uiZ = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
const meId = () => (S.as && PEOPLE[S.as] && PEOPLE[S.as].role === S.session) ? S.as : ACCOUNTS[S.session];
const me = () => PEOPLE[meId()];
const inboxKey = () => role() === 'registry' ? 'registry' : meId();
/* Other people are shown by their title (role), not their name. fullName keeps the name for signatures. */
function person(id) {
  if (id === 'registry') return { id: 'registry', name: 'Registry', title: 'Main Registry' };
  if (id === 'public') return { id: 'public', name: 'Everyone', title: '' };
  const p = PEOPLE[id]; if (!p) return { id, name: String(id), title: '' };
  return { ...p, name: p.title || p.name, fullName: p.name };
}
const byName = n => Object.values(PEOPLE).find(p => p.name === n);
const getFile = id => S.files.find(f => f.id === id) || (id && /^L\d/.test(id) && typeof letterFile === 'function' ? letterFile(getLetter(id)) : undefined);
const getDoc = (f, id) => f && f.docs.find(d => d.id === id);
const liveDocs = f => f.docs.filter(d => d.status !== 'landing');
const regName = id => (REGISTRIES.find(r => r.id === id) || {}).name || '—';
const byFolio = (a, b) => a.folio.localeCompare(b.folio, undefined, { numeric: true });
/* Records lifecycle, separate from Open / Closed: Current (in regular use) → Semi-Current (referred to now and then, e.g. a closed file in the records centre)
   → Non-Current (no longer needed for business; due for appraisal – disposal or the National Archives). A closed file is not dormant. */
const LIFE_NOTE = { Current: 'In regular use for day-to-day work; kept in the registry.', 'Semi-Current': 'Referred to now and then; kept in the records centre.', 'Non-Current': 'No longer needed for business; due for appraisal – disposal or transfer to the National Archives.' };
const activity = f => LIFE_OLD[f.activity] || f.activity || (f.state === 'Closed' ? 'Semi-Current' : 'Current');
const nextLife = a => LIFE[(LIFE.indexOf(a) + 1) % LIFE.length];
/* Only the HR Registry sends letters outside the Ministry; the Central (Main) Registry does not */
const canSendOutside = f => role() === 'registry' && f && f.registry === 'hr';
const actChip = (f, btn) => { const a = activity(f), cls = `chip act-tag ${a === 'Current' ? 't-green' : a === 'Non-Current' ? 't-grey' : 't-sand'}`, inner = `<span class="dot"></span>${a}`;
  return btn ? `<button type="button" class="${cls}" data-act="setActivity" data-id="${f.id}" title="${LIFE_NOTE[a]} Change to ${nextLife(a)}">${inner}</button>` : `<span class="${cls}">${inner}</span>`; };
const stageChip = st => { const s = STAGES[st]; return `<span class="chip t-${s.tone}"><span class="dot"></span>${s.short}</span>`; };
const withLabel = f => f.withUser === 'registry' ? 'Registry Officer' : person(f.withUser).name;
const fileSizeKB = f => f.docs.reduce((a, d) => a + (d.sizeKB || 200), 0);
const lastDocDate = f => f.docs.reduce((a, d) => d.date > a ? d.date : a, f.created || f.updated);
const isAmber = f => f.stage !== 'filed' && daysSince(f.updated) > 5;
const confTone = c => ({ Restricted: 't-blue', Confidential: 't-amber', Secret: 't-red', 'Top Secret': 't-red' }[c] || 't-neutral');
const KIND = { letter: ['Letter', 't-blue'], memo: ['Memo', 't-violet'], response: ['Response', 't-teal'], attachment: ['Attachment', 't-neutral'], slip: ['Folio transfer slip', 't-amber'] };

/* permissions */
function canAnnotate(f) {
  if (f.stage === 'filed') return false;
  if (role() === 'registry') return f.withUser === 'registry';
  return f.withUser === meId();
}
const seesSticky = s => s.to === 'public' || s.by === meId() || s.to === meId() || (s.to === 'registry' && role() === 'registry');
/* Who can take a sticky note off: the writer, the person it is for, and – for a note to everyone – whoever holds the file now */
const canRemoveSticky = (s, f) => s.by === meId() || s.to === meId() || (s.to === 'registry' && role() === 'registry') || (s.to === 'public' && !!f && (f.withUser === meId() || (role() === 'registry' && (!f.withUser || f.stage === 'registry'))));

function notify(to, text, from, fileId) { S.notifications.unshift({ id: nid('n'), to, text, from, fileId, at: new Date().toISOString(), read: false }); }
const myNotifs = () => S.notifications.filter(n => n.to === inboxKey());
const unread = () => myNotifs().filter(n => !n.read).length;

/* Minutes are numbered per letter: every letter's first minute is I */
function nextMinuteNo(f, d) {
  let max = 0; (d ? [d] : f.docs).forEach(x => x.minutes.forEach(m => { if (m.n) max = Math.max(max, fromRoman(m.n)); }));
  return toRoman(max + 1);
}
function autoPlace(d) {
  const i = d.minutes.length; const y = 63 + Math.floor(i / 2) * 11;
  return y <= 88 ? { x: i % 2 ? 51 : 7, y } : { x: 8 + (i * 13) % 50, y: 8 + (i * 17) % 50 };
}
function addMinute(f, d, text, by, extra = {}) {
  if (!d) return;
  d.minutes.push({ id: nid('m'), n: nextMinuteNo(f, d), text, by, at: new Date().toISOString(), w: 40, ink: 'blue', font: 'neat', ...autoPlace(d), ...extra });
}
function nextFolio(f) {
  const nums = f.docs.map(d => parseInt(d.folio, 10)).filter(n => !isNaN(n));
  return String((nums.length ? Math.max(...nums) : 0) + 1);
}
/* Every letter or correspondence is a folio of its own: no 1a, 1b. A reply takes the next whole number. */
function nextSubFolio(f) { return nextFolio(f); }
function nextInSeries(series) {
  const s = series.replace(/\/+$/, '');
  const n = S.files.filter(f => f.ref.startsWith(s + '/')).map(f => parseInt(f.ref.slice(s.length + 1), 10)).filter(x => !isNaN(x));
  return `${s}/${(n.length ? Math.max(...n) : 0) + 1}`;
}
/* Documents sent to the officer who is viewing (Marking / Action Officer):
   the letters the Registry ticked when it sent the file; for older files, the folios added since the
   file last left this officer, or else the newest incoming letter. */
function sentToMe(f) {
  const id = meId();
  if (role() === 'registry' || !(f.withUser === id || f.markedTo === id) || !['marking', 'action'].includes(f.stage)) return new Set();
  const live = liveDocs(f);
  if (f.sentDocs && f.sentDocs.length) return new Set(f.sentDocs.filter(x => live.some(d => d.id === x)));
  const mv = f.movements, lastIn = [...mv].reverse().find(m => m.to === id);
  const prevOut = lastIn ? [...mv].reverse().find(m => m.from === id && m.date < lastIn.date) : null;
  const inbound = live.filter(d => d.kind !== 'response');
  let pick = inbound.filter(d => (!prevOut || d.date > prevOut.date) && (!lastIn || d.date <= lastIn.date));
  if (!pick.length || pick.length === inbound.length && inbound.length > 2) pick = [...inbound].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 1);
  return new Set(pick.map(d => d.id));
}
function move(f, from, to) { f.movements.push({ date: new Date().toISOString(), from, to }); f.updated = new Date().toISOString(); }

function involved(f) {
  if (role() === 'registry') return true;
  const id = meId();
  return f.withUser === id || f.markedTo === id || f.delegatedBy === id || f.movements.some(m => m.from === id || m.to === id);
}
const filesToMark = () => S.files.filter(f => f.stage === 'marking' && f.withUser === meId());
const filesMarked = () => S.files.filter(f => f.movements.some(m => m.from === meId()));
/* The Director, HR marks HR correspondence and sends it straight on to the HR Registry */
const isDirHR = () => role() === 'marking' && meId() === 'dhr';
const filesToAct = () => S.files.filter(f => f.stage === 'action' && f.withUser === meId());
const filesActed = () => S.files.filter(f => f.movements.some(m => m.from === meId() && m.to === 'registry') && !(f.stage === 'action' && f.withUser === meId()));
const filesNeedRouting = () => S.files.filter(f => !f.draft && ['registry', 'returned_marking', 'returned_action'].includes(f.stage) && f.withUser === 'registry');
const landingDocs = () => S.files.flatMap(f => f.docs.filter(d => d.status === 'landing').map(d => ({ f, d })));
const notesForMe = () => S.files.flatMap(f => f.docs.flatMap(d => d.stickies.filter(s => s.by !== meId() && (s.to === meId() || (s.to === 'registry' && role() === 'registry'))).map(s => ({ f, d, s }))));
function myQueue() {
  if (role() === 'registry') return filesNeedRouting();
  if (role() === 'marking') return typeof lettersToMark === 'function' ? lettersToMark() : [];
  return filesToAct();
}
/* Dashboard scope: Registry and Action Officers see their own registry */
function dashFiles() {
  if (role() === 'marking') return S.files.filter(f => !f.draft && involved(f));
  const reg = me().registry;
  return S.files.filter(f => !f.draft && f.registry === reg && (role() === 'registry' || involved(f)));
}
function bringupsDue() {
  const end = new Date(); end.setHours(23, 59, 59);
  return S.bringups.filter(b => !b.done && new Date(b.date) <= end && (role() === 'registry' ? getFile(b.fileId)?.registry === me().registry : b.for === meId()));
}
const myBringups = () => S.bringups.filter(b => role() === 'registry' ? true : b.for === meId() || b.by === meId());

/* ---------- router ---------- */
/* Links are written as '#/path?key=value' in the code and turned into plain
   names in the address bar ('#file-f1-doc-d8', '#routing-returnedaction'),
   which is what the claude.ai preview allows. */
const ROUTE_PARAM = { digit: 'tab', physical: 'tab', admin: 'tab', hrrecords: 'tab', routing: 'stage', queue: 'tab', guide: 's', upload: 'file', files: 'r', records: 'tab', correspondence: 'tab', letter: 'id' };
const ROUTE_ALIAS = { settings: 'profile' };
function encodeRoute(h) {
  const [path, qs] = String(h).replace(/^#\/?/, '').split('?');
  const parts = path.split('/').filter(Boolean), q = new URLSearchParams(qs || '');
  if (!parts.length) return '#overview';
  const seg = [ROUTE_ALIAS[parts[0]] || parts[0], ...parts.slice(1)];
  const key = ROUTE_PARAM[parts[0]]; if (key && q.get(key)) seg.push(q.get(key).replace(/_/g, ''));
  return '#' + seg.join('-');
}
/* Names used by Back links: "Back to Registries & Files" */
const SCREEN_NAME = { incoming: 'Incoming for me', correspondence: 'Correspondence', letter: 'Letter', files: 'Registries & Files', routing: 'My Queue', queue: 'My Queue', bringup: 'Bring Up Diary', settings: 'Settings', guide: 'User Manual', upload: 'Upload Document', inward: 'Inward Mail Register', outward: 'Outward Mail Register', movements: 'Movement Sheets', physical: 'Physical Files', access: 'Files Requested', senders: 'Mail Senders', records: 'Files & Records', closedfiles: 'Closed File Register', home: 'Welcome', admin: 'Admin', digit: 'My digits', physical: 'Physical File Register', census: 'Physical Files', tutorial: 'Tutorial', grid: 'File grid', ai: 'Q-BITS AI', notifications: 'Notifications' };
function screenName(h) {
  const { parts } = parseHash(h);
  if (!parts.length) return 'Overview';
  if (parts[0] === 'file' || parts[0] === 'grid') { const f = getFile(parts[1]); if (f) { if (parts[2] === 'letter') { const d = getDoc(f, parts[3]); if (d) return `Folio ${d.folio} – ${d.title}`; } return parts[0] === 'grid' ? `File grid – ${f.name}` : f.name; } }
  return SCREEN_NAME[parts[0]] || 'previous page';
}
function unslug(v) { return Object.keys(STAGES).find(k => k.replace(/_/g, '') === v) || v; }
function parseHash(h) {
  const raw = (h == null ? location.hash : h).replace(/^#/, '');
  if (raw.startsWith('/')) { const [path, qs] = raw.split('?'); return { parts: path.split('/').filter(Boolean), q: Object.fromEntries(new URLSearchParams(qs || '')) }; }
  const seg = raw.split('-').filter(Boolean);
  let name = seg[0] || 'overview';
  if (name === 'overview') return { parts: [], q: {} };
  name = Object.keys(ROUTE_ALIAS).find(k => ROUTE_ALIAS[k] === name) || name;
  if (name === 'file') return { parts: ['doc', 'letter'].includes(seg[2]) ? ['file', seg[1], seg[2], seg[3]] : ['file', seg[1]], q: {} };
  const key = ROUTE_PARAM[name], q = {};
  if (key && seg[1]) q[key] = unslug(seg.slice(1).join('-'));
  return { parts: [name], q };
}
let lastPath = null, curNav = 'dashboard';
const go = h => { if (window.__wStay) { render(); return; } const e = encodeRoute(h); if (location.hash === e) render(); else location.hash = e; };  /* __wStay: Q-BITS chat runs an action without leaving the chat */

function render() {
  closeAcct();
  document.body.classList.remove('nav-open');
  const { parts, q } = parseHash();
  const root = $('#app');
  renderFab();
  if (!S.session) { root.innerHTML = viewLogin(); if (ui.banner) placeBanner(); return; }
  if (parts[0] === 'login') { go('#/'); return; }
  /* The System Administrator works only on the admin pages, settings and Q-BITS AI */
  if (role() === 'admin' && parts[0] && !['home', 'admin', 'settings', 'ai', 'notifications', 'guide', 'tutorial'].includes(parts[0])) { go('#/'); return; }
  /* The HR Digit Holder works on their digits, the Physical File Register and personnel files */
  if (role() === 'digit' && parts[0] && !['home', 'digit', 'physical', 'file', 'settings', 'ai', 'notifications', 'guide', 'tutorial'].includes(parts[0])) { go('#/'); return; }
  if (!location.hash || location.hash.startsWith('#/')) { const e = encodeRoute(location.hash || '#/'); if (e !== location.hash) { history.replaceState(null, '', e); } }
  if (parts[0] !== 'file') ui.curFile = null; // entering a file again starts on the folio table
  let view, nav = 'dashboard', after = null;
  curNav = { files: 'files', file: 'files', routing: 'queue', queue: 'queue', upload: 'upload', bringup: 'bringup', settings: 'settings', guide: 'settings', inward: 'inward', outward: 'outward', access: 'access', physical: 'physical', census: 'physical', records: 'records', closedfiles: 'closedfiles' }[parts[0]] || (parts.length ? 'more' : 'dashboard');
  switch (parts[0]) {
    case 'files': if (role() !== 'registry') { history.replaceState(null, '', encodeRoute('#/queue')); view = viewQueue(q); nav = 'queue'; break; } view = viewFiles(q); nav = 'files'; break;
    case 'file': {
      const f = getFile(parts[1]); nav = 'files';
      if (!f) { view = notFound(); break; }
      if (parts[2] === 'letter') { const d = getDoc(f, parts[3]); if (!d) { view = notFound(); break; } ui.curFile = f.id; view = viewLetter(f, d); break; }
      const target = parts[2] === 'doc' ? parts[3] : q.pg;
      view = viewFile(f, q, target);
      if (target) after = () => scrollToPage(target, true);
      break;
    }
    case 'routing': view = viewRouting(q); nav = 'queue'; break;
    case 'queue': view = viewQueue(q); nav = 'queue'; break;
    case 'upload': view = viewUpload(q); nav = 'upload'; break;
    /* Correspondence › From Officers / From SAGAS open the Upload page on that tab */
    case 'fromofficers': case 'fromsagas': { const k = parts[0] === 'fromofficers' ? 'officers' : 'outside'; if (ui.upload.tab !== k) { ui.upload.tab = k; ui.upload.files = []; ui.upload.step = 1; ui.upload.err = ''; } view = viewUpload(q); nav = parts[0]; break; }
    case 'ai': setTimeout(() => go('#/home'), 0); view = ''; nav = 'ai'; break; /* Q-BITS AI now opens the Welcome page */
    case 'inward': view = viewInward(); nav = 'inward'; break;
    case 'outward': view = viewOutward(); nav = 'outward'; break;
    case 'movements': view = viewMovements(); nav = 'more'; break;
    case 'bringup': view = viewBringup(); nav = 'bringup'; break;
    case 'access': view = viewAccess(); nav = 'access'; break;
    case 'physical': view = viewPhysical(q); nav = 'physical'; break;
    case 'closedfiles': if (role() !== 'registry') { view = viewDashboard(); break; } view = viewClosedRegister(); nav = 'closedfiles'; break;
    case 'records': if (role() !== 'registry') { view = viewDashboard(); break; } view = viewRecords(q); nav = 'records'; break;
    case 'census': view = viewCensus(q); nav = 'physical'; break;
    case 'hrrecords': view = typeof viewHrRecords === 'function' ? viewHrRecords(q) : ''; nav = 'hrrecords'; break;
    case 'senders': view = viewSenders(); nav = 'more'; break;
    case 'grid': view = viewGrid({ id: parts[1] }); nav = 'files'; break;
    case 'tutorial': view = viewTutorial(parts[1]); nav = 'more'; break;
    case 'guide': view = viewGuide(); nav = 'guide'; if (q.s) after = () => $('#g-' + q.s)?.scrollIntoView({ block: 'start' }); break;
    case 'settings': view = viewSettings(q); nav = 'settings'; break;
    default: if (LIVE_ROUTES[parts[0]]) { view = LIVE_ROUTES[parts[0]](q); nav = parts[0]; } else view = viewDashboard();
  }
  document.body.classList.toggle('on-home', parts[0] === 'home');
  root.innerHTML = parts[0] === 'home' ? `<div class="app no-side welcome-app"><main class="main">${view}</main></div>` : parts.length ? `<div class="app">${sidebar(nav)}<main class="main">${view}</main></div>` : `<div class="app no-side"><main class="main">${view}</main></div>`;

  const path = location.hash;
  if (path !== lastPath) { lastPath = path; window.scrollTo(0, 0); }
  watchPages();
  if (LIVE_AFTER) LIVE_AFTER(root);
  tfInit(); tfWatch();
  { const here = location.hash.split('?')[0], B = ui.banner;   /* a message follows you to the page it sent you to, and goes when you move on */
    if (B && B.shownOn !== here) { if (Date.now() - B.born < 1500) B.shownOn = here; else ui.banner = null; }
    if (ui.banner) placeBanner(); }
  if (after) requestAnimationFrame(after);
}
window.addEventListener('hashchange', () => { ui.sel = null; ui.editing = null; const st = ui.navStack || (ui.navStack = []), h = location.hash; if (st.length > 1 && st[st.length - 2] === h) st.pop(); else if (st[st.length - 1] !== h) { if (st.length && screenName(st[st.length - 1]) === screenName(h)) st[st.length - 1] = h; else st.push(h); } render(); });

/* ==========================================================================
   Login
   ========================================================================== */
function viewLogin() {
  return `<div class="login"><div class="login-frame glass">
    <section class="login-brand">
      <div class="crest">REPUBLIC OF KENYA<img src="assets/coat-of-arms.png" alt="Coat of arms of Kenya">MINISTRY OF HEALTH<span class="dept-tab">State Department for Medical Services</span></div>
      <h1>Electronic Document and Records Management System</h1>
      <p>EDRMS uses your Q-BITS ERP account. Your role, department and data scope come from the ERP.</p>
      <div class="foot"><span class="qb-lockup">${QB_MARK('qb-lockup__mark')}<span><b>Q-BITS</b><small>AI POWERED ERP</small></span></span><span>Powered by CodexAI Kenya</span></div>
    </section>
    <section class="login-form">
      <h2>Sign in to EDRMS</h2>
      <p>EDRMS uses your Q-BITS ERP account. Your role, department and data scope come from the ERP.</p>
      <form class="stack" onsubmit="ACT.login();return false">
        <label class="input-icon">${ic('mail')}<input class="input" type="email" id="lg-email" placeholder="Work Email" autocomplete="username" value="${esc(ui.lgEmail || '')}"><span class="sr">Work Email</span></label>
        <label class="input-icon">${ic('lock')}<input class="input" type="password" id="lg-pass" placeholder="Password" autocomplete="current-password"><span class="sr">Password</span></label>
        ${ui.lgErr ? `<p class="form-err login-err" role="alert">${esc(ui.lgErr)}</p>` : ''}
        <button class="btn btn-primary" data-act="login">Sign In ${ic('arrowR')}</button>
        <div class="or">or</div>
        <button type="button" class="btn btn-white" data-act="login"><span class="ms-logo"><i style="background:#f25022"></i><i style="background:#7fba00"></i><i style="background:#00a4ef"></i><i style="background:#ffb900"></i></span> Continue with Microsoft</button>
      </form>
      <details class="demo-logins" ${ui.demoOpen === false ? '' : 'open'}><summary>${ic('users')} Demo sign-ins <span class="muted">· password <b class="mono">${DEMO_PASSWORD}</b></span></summary>
        <p class="muted">Choose an account to fill in the email and password, then press Sign In.</p>
        <div class="demo-list">${Object.keys(LOGINS).map(email => { const p = PEOPLE[LOGIN_AS[email]]; return `<button type="button" class="demo-acct" data-act="demoFill" data-email="${email}" title="${email}">${avatar(p.id)}<span><b>${esc(p.fullName || p.name)}</b><small>${esc(p.title)}${p.registry === 'hr' ? ' · HR' : ''}</small><small class="mono">${email}</small></span></button>`; }).join('')}</div>
      </details>
    </section>
  </div></div>`;
}

/* ==========================================================================
   Shell: sidebar + the page header used on every screen
   ========================================================================== */
/* Vector qb mark, as given in the Q-BITS design skill (used inside the AI buttons) */
const QB_MARK = cls => `<svg class="qb-mark-svg ${cls}" viewBox="100 140 1770 1240" fill="none" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M800 1355H135V168H1071V772" stroke="#b7e4df"/><circle cx="1313" cy="772" r="242" stroke="#b7e4df"/><path d="M1157 168H1850V1355H913V772" stroke="#187f7b"/><circle cx="669" cy="772" r="242" stroke="#187f7b"/></svg>`;
/* Light / dark toggle from the Q-BITS design skill (sun & clouds <-> moon & stars) */
const themeToggle = (cls = '') => `<button class="qb-theme-toggle ${cls} ${theme === 'dark' ? 'is-dark' : ''}" role="switch" aria-checked="${theme === 'dark'}" aria-label="Dark mode" data-act="toggleTheme"><span class="qb-tt-stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="qb-tt-clouds" aria-hidden="true"><i></i><i></i></span><span class="qb-tt-knob" aria-hidden="true"><span class="qb-tt-crater"></span><span class="qb-tt-crater"></span><span class="qb-tt-crater"></span></span></button>`;
/* Correspondence drills down to Movement, From Officers and From SAGAS */
function corrGroup(on, L, regs) {
  const kids = [['correspondence', '#/correspondence', 'Movement', 'route', typeof lettersWaiting === 'function' ? lettersWaiting() : 0],
    ['fromofficers', '#/fromofficers', 'From Officers', 'users', (S.corr || []).filter(c => c.status === 'waiting').length],
    ['fromsagas', '#/fromsagas', 'From SAGAS', 'globe', (S.outside?.items || []).filter(x => ['new', 'acted'].includes(x.status)).length],
    ...(regs ? [['inward', '#/inward', 'Inward Register', 'inboxIn', 0], ['outward', '#/outward', 'Outward Register', 'send', 0]] : [])].filter(k => !(k[0] === 'fromsagas' && typeof isHrHead === 'function' && isHrHead()));   /* no From SAGAS for the Head of HR Records */
  const anyOn = kids.some(k => on(k[0])), cur = parseHash().parts[0];
  /* Opens by itself when you arrive on one of its pages; after that the arrow opens and closes it freely */
  if (anyOn && ui.corrAt !== cur) ui.corrOpen = true;
  ui.corrAt = anyOn ? cur : null;
  const open = ui.corrOpen === undefined ? anyOn : ui.corrOpen;
  const total = kids.reduce((a, k) => a + (k[4] || 0), 0);
  return `<div class="nav-grp ${open ? 'open' : ''}"><button type="button" class="nav-grp-h ${anyOn ? 'has-on' : ''}" data-act="corrToggle" aria-expanded="${open}" aria-controls="nav-corr">${ic('mail')} Correspondence${!open && total ? `<span class="count">${total}</span>` : ''}<span class="chev">${ic('chevD')}</span></button>
    <div class="nav-sub" id="nav-corr" ${open ? '' : 'hidden'}>${kids.map(([k, h, l, i, n]) => L(k, h, l, i, n)).join('')}</div></div>`;
}
/* Side menu in sections, with a thin line between them */
function sideSections(active) {
  const r = role(), cur = parseHash().parts[0];
  const KEYS = ['hrrecords', 'dashboard', 'queue', 'incoming', 'bringup', 'upload', 'correspondence', 'fromofficers', 'fromsagas', 'inward', 'outward', 'files', 'routing', 'access', 'census', 'records', 'reports', 'mycorrespondence', 'requestfiles', 'closedfiles'];
  const on = k => (k === 'correspondence' && cur === 'letter' && r === 'registry') || (KEYS.includes(cur) ? cur === k : active === k);
  const U = `<a href="#/upload" class="nav-upload ${on('upload') ? 'on' : ''}" ${on('upload') ? 'aria-current="page"' : ''}>${ic('upload')} Upload</a>`;
  const L = (k, h, l, i, n) => k === 'requestAny' ? `<button type="button" data-act="requestAny">${ic(i)} ${l}</button>`
    : `<a href="${h}" class="${on(k) ? 'on' : ''}" ${on(k) ? 'aria-current="page"' : ''}>${ic(i)} ${l}${n ? `<span class="count">${n}</span>` : ''}</a>`;
  const q = myQueue().length + notesForMe().length, inc = typeof incomingForMe === 'function' ? incomingForMe().filter(x => !x.seen).length : 0;
  if (r === 'admin' && typeof sysSections === 'function') return sysSections(L);
  if (r === 'digit' && typeof digitSections === 'function') return digitSections(L);
  if (r === 'registry' && typeof isHrHead === 'function' && isHrHead()) { const tab = parseHash().q?.tab || new URLSearchParams(location.hash.split('?')[1] || '').get('tab') || 'files';
    const lit = t => cur === 'hrrecords' && (tab === t || (t === 'files' && ['incoming', 'transfers'].includes(tab)));
    const H = (t, l, i, n) => `<a href="#/hrrecords?tab=${t}" class="${lit(t) ? 'on' : ''}" ${lit(t) ? 'aria-current="page"' : ''}>${ic(i)} ${l}${n ? `<span class="count">${n}</span>` : ''}</a>`;
    return [
      ['HR Records', [L('dashboard', '#/', 'Overview', 'grid'), H('files', 'Personnel files', 'folders', hrMissing().length), H('digits', 'Digit holders', 'users', 10 - Object.keys(S.hr.digits).length), H('intray', 'In-tray', 'inboxIn', hrToFile().length + hrToSend().length), H('outtray', 'Out-tray', 'send'), L('bringup', '#/bringup', 'Bring Up Diary', 'calendar', bringupsDue().length), H('requests', 'File requests', 'lock', S.hr.reqs.filter(x => x.status === 'waiting').length)]],
      ['Mail management', [U, corrGroup(on, L), L('mycorrespondence', '#/mycorrespondence', 'My correspondence', 'fileEdit')]],
      ['File management', [L('routing', '#/routing', 'File Movement Register', 'swap'), L('records', '#/records', 'Files & Records', 'layers', S.recReqs.filter(x => x.status === 'Awaiting approval').length)]],
      ['Reports', [L('reports', '#/reports', 'Reports Dashboard', 'zap')]],
    ]; }
  if (r === 'registry') return [
    ['Overview', [L('dashboard', '#/', 'Overview', 'grid'), L('queue', '#/queue', 'My Queue', 'listChecks', q), L('incoming', '#/incoming', 'Incoming for me', 'inboxIn', inc), L('bringup', '#/bringup', 'Bring Up Diary', 'calendar', bringupsDue().length)]],
    ['Mail management', [U, corrGroup(on, L, true)]],
    ['File management', [L('files', '#/files', 'Registries & Files', 'folders'), L('routing', '#/routing', 'File Movement Register', 'swap'), L('physical', '#/physical', 'Physical File Register', 'archive'), L('closedfiles', '#/closedfiles', 'Closed File Register', 'archive'), L('access', '#/access', 'Access Requests', 'lock', S.access.filter(a => a.status === 'open').length), L('census', '#/census', 'File Census', 'listChecks'), L('records', '#/records', 'Files & Records', 'layers', S.recReqs.filter(x => x.status === 'Awaiting approval').length)]],
    ['Reports', [L('reports', '#/reports', 'Reports Dashboard', 'zap')]],
  ];
  return [
    ['Overview', [L('dashboard', '#/', 'Overview', 'grid'), L('queue', '#/queue', 'My Queue', 'listChecks', q), L('incoming', '#/incoming', 'Incoming for me', 'inboxIn', inc)]],
    ['Mail management', [U, L('mycorrespondence', '#/mycorrespondence', 'My correspondence', 'fileEdit', (S.corr || []).filter(c => c.from === meId() && c.status === 'returned').length)]],
    ['File management', [L('requestfiles', '#/requestfiles', 'Request files', 'filePlus'), L('bringup', '#/bringup', 'Bring Up Diary', 'calendar', bringupsDue().length)]],
    ['Reports', [L('reports', '#/reports', 'Reports Dashboard', 'zap')]],
  ];
}
function sidebar(active) {
  const r = role();
  const items = navItems().filter(([k]) => k !== 'settings'); // Settings stays by your name at the bottom
  const recent = myNotifs().slice(0, 2);
  return `<aside class="sidebar glass" aria-label="Main navigation">
    <div class="side-top">
      <div class="side-logo"><div class="logo-disc">${MOH_LOCKUP}</div>
      <button class="btn btn-glass btn-icon btn-sm" data-act="closeNav" aria-label="Collapse menu" title="Collapse menu">${ic('sidebar')}</button></div>
      <button class="side-search" data-act="palette">${ic('search')} Search</button>
    </div>
    <a class="qb-side-ai ${active === 'ai' ? 'is-active' : ''}" href="#/home" ${active === 'ai' ? 'aria-current="page"' : ''} title="Q-BITS AI"><span class="qb-side-ai__rim" aria-hidden="true"></span>${QB_MARK('qb-side-ai__mark')}<span class="qb-side-ai__label">Q-BITS AI</span></a>
    <div class="side-scroll" data-sectioned="1">
      ${sideSections(active).map(([h, links]) => `<div class="side-sec"><div class="side-h">${h}</div><nav class="nav" aria-label="${h}">${links.join('')}</nav></div>`).join('')}
      <div class="side-sec side-sec-notes">
      <div class="side-h">Recent Notifications</div>
      ${recent.length ? recent.map(notifCard).join('') : '<p class="muted" style="margin:0 8px;font-size:14px">You are all caught up.</p>'}
      </div>
    </div>
    <div class="side-bottom">
      <div class="side-user">${avatar(meId(), 'av-lg')}<div><b>${esc(me().name)}</b><span>${esc(me().title || ROLE_LABEL[r])}</span></div>
        <a class="btn btn-glass btn-icon ${['settings', 'guide'].includes(active) ? 'on' : ''}" href="#/settings" title="Settings" aria-label="Settings">${ic('settings')}</a>
        <button class="btn btn-glass btn-icon" data-act="logout" title="Sign out" aria-label="Sign out">${ic('logout')}</button></div>
    </div>
  </aside>`;
}
const NOTIF_TONE = { 'Sent back': 't-red', Declined: 't-red', Approved: 't-green', Done: 't-green', Returned: 't-amber', 'Bring up': 't-amber', Approval: 't-amber',
  Requested: 't-violet', 'For marking': 't-blue', 'For action': 't-blue', Marked: 't-teal', Delegated: 't-sky', Correspondence: 't-sky' };
/* The one action a notification asks for, shown on the card itself (not for plain "open" links) */
function notifCardAct(n) {
  if (typeof notifAction !== 'function') return '';
  const a = notifAction(n); if (!a || /Open (letter|document)\s*</.test(a)) return '';
  return `<span class="n-act">${a}</span>`;
}
function notifCard(n) {
  const f = getFile(n.fileId) || {}; const p = person(n.from);
  return `<div class="notif-card ${n.read ? '' : 'unread'}" data-act="openNotif" data-id="${n.id}">
    <div class="top"><span>${n.kind ? `<span class="chip ${NOTIF_TONE[n.kind] || 't-teal'} nk">${esc(n.kind)}</span>` : ''}${esc((n.letterId && typeof getLetter === 'function' && getLetter(n.letterId)?.title) || f.name || (/corr/.test(n.href || '') ? 'Correspondence' : 'File'))}</span><button type="button" class="n-read" data-act="notifRead" data-id="${n.id}" aria-label="${n.read ? 'Mark as unread' : 'Mark as read'}" title="${n.read ? 'Mark as unread' : 'Mark as read'}">${ic(n.read ? 'mail' : 'check')}</button></div>
    <p>${esc(n.text)}</p>
    <div class="from">from ${esc(p.name)}</div>
    <div class="nfoot"><span class="ago">${ago(n.at)}</span><span class="n-view">View ${ic('chevR')}</span></div></div>`;
}
/* One navigation list for the Overview top nav and the side nav on every other page */
function navItems() {
  const reg = role() === 'registry';
  /* Registries & Files is the Registry's page; Marking and Action Officers work from My Queue */
  return [['dashboard', '#/', 'Overview', 0, 'grid'], ['upload', '#/upload', 'Upload Document', 0, 'upload'], ...(reg ? [['files', '#/files', 'Registries & Files', 0, 'folders']] : []),
    ['queue', '#/queue', 'My Queue', myQueue().length + notesForMe().length, 'listChecks'],
    ['incoming', '#/incoming', 'Incoming for me', typeof incomingForMe === 'function' ? incomingForMe().filter(x => !x.seen).length : 0, 'inboxIn'],
    reg ? ['bringup', '#/bringup', 'Bring Up Diary', bringupsDue().length, 'calendar'] : ['request', '', 'Request file', 0, 'filePlus'],
    ['settings', '#/settings', 'Settings', 0, 'settings']];
}
/* Registry pages in the side navigation (moved out of Settings) */
const REG_PAGES = () => [['inward', '#/inward', 'Inward Register', 0, 'inboxIn'], ['outward', '#/outward', 'Outward Register', 0, 'send'],
  ['access', '#/access', 'Access Requests', S.access.filter(a => a.status === 'open').length, 'lock'], ['physical', '#/physical', 'Physical Files', 0, 'archive'],
  ['records', '#/records', 'Files & Records', S.recReqs.filter(x => x.status === 'Awaiting approval').length, 'layers']];
function topNav() {
  const items = navItems();
  return `<nav class="topnav" aria-label="Main">${items.map(([k, h, l, c]) => k === 'request' ? '<button type="button" data-act="requestAny">Request file</button>' : `<a href="${h}" class="${curNav === k ? 'on' : ''}" ${curNav === k ? 'aria-current="page"' : ''}>${l}${c ? `<span class="count">${c}</span>` : ''}</a>`).join('')}</nav>`;
}
/* Version 2 header, as in the live system: the same teal top bar on every page (menu, Back, breadcrumb, icons),
   then the page title, its details and its buttons on the page itself, in dark text. */
function pageHead({ crumbs = [], title, sub = '', lead = '', right = '', back = null, meta = '', hero = '' }) {
  const icons = `<div class="ph-icons">
        <a class="qb-side-ai ph-ai" href="#/home" title="Q-BITS AI"><span class="qb-side-ai__rim" aria-hidden="true"></span>${QB_MARK('qb-side-ai__mark')}<span class="qb-side-ai__label">Q-BITS AI</span></a>
        <button class="ph-ic" data-act="palette" aria-label="Search">${ic('search')}</button>
        <button class="ph-ic" data-act="openNotifs" aria-label="Notifications">${ic('bell')}${unread() ? `<span class="badge">${unread()}</span>` : ''}</button>
        <button class="ph-ic ph-more" data-act="iconMenu" aria-haspopup="menu" aria-expanded="false" aria-label="More: search, tasks, messages and notifications">${ic('more')}</button>
      <button class="ph-ic me" data-act="acctMenu" aria-haspopup="menu" aria-expanded="false" aria-label="Account: ${esc(me().name)}" title="${esc(me().name)}">${avatar(meId())}</button>
      </div>`;
  const trail = hero ? [['Overview']] : [['Overview', '#/'], ...crumbs.filter(([t]) => t !== 'Overview')];
  const st = ui.navStack || [], prev = st.length > 1 ? st[st.length - 2] : null, fb = back ? back[1] : (crumbs.filter(c => c[1]).pop() || [, '#/'])[1];
  const label = prev ? `Back to ${screenName(prev)}` : back ? back[0] : `Back to ${screenName(encodeRoute(fb))}`;
  const bar = `<header class="topbar glass">
      <button class="ph-ic menu-toggle" data-act="openNav" aria-label="Open menu">${ic('menu')}</button>
      ${hero ? '' : `<button type="button" class="tb-back" data-act="goBack" data-fallback="${esc(fb)}" aria-label="${esc(label)}" title="${esc(label)}">${ic('arrowL')}<span>Back</span></button>`}
      <nav class="crumbs" aria-label="Breadcrumb">${trail.map(([t, h], k) => `${k ? ic('chevR') : ''}${h && k < trail.length - 1 ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}`).join('')}</nav>
      ${icons}
    </header>`;
  /* Overview keeps the version 1 header: the logo and greeting with the icons, in the teal card */
  if (hero) return `<section class="phead glass is-hero hero-compact">
    <div class="hero-row">${hero}${icons}</div>
  </section>`;
  return bar + `<section class="ptitle">${lead}
      <div class="ptitle-text"><h1>${title}</h1>${sub ? `<p class="ptitle-sub">${sub}</p>` : ''}${meta ? `<div class="meta">${meta}</div>` : ''}</div>
      ${right ? `<div class="ptitle-acts">${right}</div>` : ''}
    </section>`;
}
const FILES_CRUMB = () => role() === 'registry' ? ['Registries & Files', '#/files'] : ['My Queue', '#/queue'];
const notFound = () => pageHead({ title: 'Not found' }) + `<div class="panel glass empty">${ic('folder')}<p>That file could not be found.</p><a class="btn btn-primary btn-sm" href="${FILES_CRUMB()[1]}">Back to ${FILES_CRUMB()[0].replace('&', '&amp;')}</a></div>`;

/* ==========================================================================
   File cover — the paper cover from the live New File form
   ========================================================================== */
function coverHTML(f, rows = 14) {
  const c = f.cover || {}; const col = coverColour(c.color);
  const mv = (f.movements || []).slice(-rows);
  const body = Array.from({ length: Math.max(rows, mv.length) }, (_, i) => {
    const m = mv[i];
    return m ? `<tr><td>${fmtDate(m.date)}</td><td>${esc(person(m.from).name)}</td><td>${esc(person(m.to).name)}</td><td>${m.to === 'registry' ? '' : initials(person(m.to).name)}</td></tr>` : '<tr><td></td><td></td><td></td><td></td></tr>';
  }).join('');
  return `<div class="cover-sheet" data-cover-of="${esc(f.id || '')}" style="--cv:${col.bg};--cvink:${col.ink}">
    <div class="cv-bind"></div>
    <div class="cv-fileno"><span class="hand">${esc(f.ref || '')}</span>${f.vol ? `<span class="cv-vol">VOL. ${esc(f.vol)}</span>` : ''}</div>
    <div class="cv-line"></div><div class="cv-lbl">File No.</div>
    <div class="cv-rep">${esc(c.h1 || S.admin?.cover?.h1 || 'Republic of Kenya')}</div>
    <div class="cv-min">${esc(c.h2 || S.admin?.cover?.h2 || 'Ministry of Health')}</div>
    <div class="cv-dept">${esc(c.dept || '')}</div><div class="cv-line"></div><div class="cv-lbl r">Department</div>
    <div class="cv-lbl c">SUBJECT</div><div class="cv-subj">${esc(f.name || '')}</div>
    <table class="cv-mv"><thead><tr><th>Date</th><th>From</th><th>Officer to see</th><th>Officer's initials</th></tr></thead><tbody>${body}</tbody></table>
  </div>`;
}
function repaintCovers(f) { $$(`[data-cover-of="${f.id}"]`).forEach(el => { const rows = el.querySelectorAll('tbody tr').length; el.outerHTML = coverHTML(f, rows); }); }

/* ==========================================================================
   Dashboard (R01 layout: Quick Actions left, numbers + File routing right)
   ========================================================================== */
const qa = (icon, title, sub, target, badge) => {
  const inner = `<span class="ic">${ic(icon)}</span><span class="txt"><b>${title}</b><span class="sub">${sub}</span></span>${badge ? `<span class="badge">${badge}</span>` : ''}`;
  return target.startsWith('#') ? `<a class="qa" href="${target}">${inner}</a>` : `<button class="qa" data-act="${target}">${inner}</button>`;
};
function quickActions() {
  const r = role();
  if (r === 'registry') return [
    qa('upload', 'Upload Document', 'Add new document', '#/upload'),
    qa('folderPlus', 'Create File', 'Organize files', 'newFile'),
    qa('search', 'Search Documents', 'Find Documents', 'palette'),
    qa('file', 'My Documents', 'View all my files', '#/queue?tab=subs'),
    qa('inboxIn', 'Inward Register', 'Receive and register mail', '#/inward'),
    qa('refresh', 'Returned Files', 'Review returned work', '#/routing?stage=returned'),
    qa('swap', 'Movement Sheets', 'Track one routing per file', '#/movements'),
    qa('send', 'Outward Register', 'Dispatch completed letters', '#/outward'),
    qa('lock', 'Access Requests', 'Read-only, with expiry', '#/access', S.access.filter(a => a.status === 'open').length),
    qa('calendar', 'Bring-up Diary', 'Files needed again', '#/bringup'),
  ];
  return [];
}
/* Live RoutingDashboard: what is waiting for this officer, and what they have finished */
const roleQueue = () => role() === 'marking' ? filesToMark() : filesToAct();
const roleDone = () => S.files.filter(f => !f.draft && (role() === 'marking' ? ['returned_marking', 'action', 'returned_action', 'filed'] : ['returned_action', 'filed']).includes(f.stage) && f.movements.some(m => m.to === meId()));
/* Home-page tile artwork (supplied SVGs); other tiles fall back to the drawn icon */
const TILE_ART = { penLine: 'correspondence', upload: 'upload', folders: 'files', listChecks: 'tasks', swap: 'movements', send: 'outward', inboxIn: 'inward', enter: 'requested', archive: 'physical', calendar: 'bringup', filePlus: 'request', pen: 'to-act', checkCircle: 'to-act', check: 'acted' };
const tile = (icon, title, sub, target, badge) => {
  const art = TILE_ART[icon];
  const inner = `${art ? `<span class="tile-ic art"><img src="assets/tiles/${art}.svg" alt=""></span>` : `<span class="tile-ic"><i></i><span>${ic(icon)}</span></span>`}${badge ? `<span class="badge tile-badge">${badge}</span>` : ''}<b>${title}</b><span class="sub">${sub}</span>`;
  return target.startsWith('#') ? `<a class="tile" href="${target}">${inner}</a>` : `<button class="tile" data-act="${target}">${inner}</button>`;
};
/* Registry Overview: two sections – Mail management (letters and documents) and File management */
function tileGroups() {
  const grp = (id, title, sub, href, items) => `<section class="tile-group" aria-labelledby="tg-${id}">
      <div class="tg-h"><div><h2 id="tg-${id}">${title}</h2><p>${sub}</p></div>${href ? `<a class="btn btn-light btn-sm tg-all" href="${href}">View more ${ic('chevR')}</a>` : ''}</div>
      <div class="tiles">${items.join('')}</div></section>`;
  const hr = me().registry === 'hr';
  return [
    hr ? grp('trays', 'My trays', 'Files to act on and files you have worked on', '#/queue', [
      tile('inboxIn', 'In Tray', 'Files to act on', '#/queue', S.files.filter(f => f.registry === 'hr' && !f.draft && ['registry', 'returned_action', 'returned_marking'].includes(f.stage)).length),
      tile('checkCircle', 'Out Tray', 'Files I have worked on', '#/queue?tab=subs', S.files.filter(f => f.registry === 'hr' && !f.draft && (f.movements || []).some(m => m.from === meId())).length)]) : '',
    grp('corr', 'Mail management', 'Letters and documents', '#/correspondence', [
      tile('upload', 'Upload Document', 'Add a letter or document', '#/upload'),
      tile('penLine', 'Correspondence', 'Letters to and from officers', '#/correspondence', typeof lettersWaiting === 'function' ? lettersWaiting() : 0),
      tile('inboxIn', 'Inward Register', 'Mail received and registered', '#/inward')]),
    grp('files', 'File management', 'Registries, file requests and movement', '#/files', [
      tile('folders', 'Registries and Files', 'View all registries and files', '#/files'),
      tile('enter', 'Files Requested', 'Letter & File Access', '#/access', S.access.filter(a => a.status === 'open').length),
      tile('swap', 'File Movement Register', 'Where every file is', '#/routing')]),
  ].join('');
}
function tiles() {
  const r = role();
  const notes = notesForMe().length;
  if (r === 'registry' && typeof isHrHead === 'function' && isHrHead()) return hrTiles();
  if (r === 'registry') return [
    /* HR Registry: In Tray and Out Tray first */
    ...(me().registry === 'hr' ? [
      tile('inboxIn', 'In Tray', 'Files to act on', '#/queue', S.files.filter(f => f.registry === 'hr' && !f.draft && ['registry', 'returned_action', 'returned_marking'].includes(f.stage)).length),
      tile('checkCircle', 'Out Tray', 'Files I have worked on', '#/queue?tab=subs', S.files.filter(f => f.registry === 'hr' && !f.draft && (f.movements || []).some(m => m.from === meId())).length),
    ] : []),
    tile('upload', 'Upload Document', 'Add a file, letter or document', '#/upload'),
    tile('penLine', 'Correspondence', 'Letters to and from officers', '#/correspondence', typeof lettersWaiting === 'function' ? lettersWaiting() : 0),
    tile('folders', 'Registries and Files', 'View all registries and files', '#/files'),
    tile('listChecks', 'My Tasks', 'View all my tasks', '#/queue', myQueue().length),
    tile('swap', 'File Movement', 'Track files', '#/routing'),
    tile('send', 'Outward Register', 'Dispatch completed letters', '#/outward', S.files.flatMap(f => f.docs).filter(d => d.kind === 'response' && !S.dispatch[d.id]).length),
    tile('inboxIn', 'Inward Register', 'Receive and register mail', '#/inward'),
    tile('enter', 'Files Requested', 'Letter & File Access', '#/access', S.access.filter(a => a.status === 'open').length),
    tile('calendar', 'Bring Up Diary', 'Files needed again', '#/bringup', bringupsDue().length),
  ];
  const mk = r === 'marking';
  /* Director, HR (live system): In-tray, Out-tray, My tasks, Start new correspondence, Request files, Bring Up Diary */
  if (mk && isDirHR()) { const marked = (S.letters || []).filter(l => l.marking && l.marking.by === meId()).length;
    return [
      tile('inboxIn', 'In-tray', 'Files to mark', 'trayIn', myQueue().length),
      tile('send', 'Out-tray', `Files I have marked · ${marked}`, 'trayOut'),
      tile('listChecks', 'My tasks', 'Everything assigned to you', '#/queue', myQueue().length),
      tile('penLine', 'Start new correspondence', 'A letter, memo, circular or notice', '#/mycorrespondence?new=1'),
      tile('filePlus', 'Request files', 'Ask the Registry for another file or letter', '#/requestfiles'),
      tile('calendar', 'Bring Up Diary', 'Files needed again', '#/bringup', bringupsDue().length),
    ]; }
  /* Marking Officer: the six tiles from the agreed layout */
  if (mk) return [
    tile('pen', 'Letters to mark', `${plural(myQueue().length, 'letter')} waiting for you`, '#/queue', myQueue().length),
    tile('listChecks', 'My tasks', 'Everything assigned to you', '#/queue', myQueue().length),
    tile('swap', 'Start a new correspondence', 'A letter, memo, circular or notice', '#/mycorrespondence?new=1'),
    tile('check', 'Letters I have marked', `${plural((S.letters || []).filter(l => l.marking && l.marking.by === meId()).length, 'letter')} marked`, '#/queue?tab=marked'),
    tile('filePlus', 'Request Files', 'Ask the Registry for another file or letter', '#/requestfiles'),
    tile('calendar', 'Bring Up Diary', 'Files needed again', '#/bringup', bringupsDue().length),
  ];
  /* Action Officer: the six tiles from the agreed layout */
  return [
    tile('checkCircle', 'Files to act on', `${plural(roleQueue().length, 'file')} waiting for you`, '#/routing?stage=action', roleQueue().length),
    tile('listChecks', 'My tasks', 'Everything assigned to you', '#/queue', myQueue().length),
    tile('penLine', 'New correspondence', 'A letter, memo, circular or notice', '#/mycorrespondence?new=1'),
    tile('check', 'Files I have acted on', `${plural(roleDone().length, 'file')}`, '#/routing'),
    tile('filePlus', 'Request Files', 'Ask the Registry for another file or letter', '#/requestfiles'),
    tile('calendar', 'Bring Up Diary', 'Files needed again', '#/bringup', bringupsDue().length),
  ];
}
/* Suggestions worked out from the files themselves */
function insights() {
  const r = role(), out = [];
  const add = (text, tag, cta, target) => out.push({ text, tag, cta, target });
  if (r === 'registry') {
    const ret = dashFiles().filter(f => f.stage.startsWith('returned'));
    if (ret.length) add(`${plural(ret.length, 'file')} came back and ${ret.length === 1 ? 'is' : 'are'} waiting to be routed`, 'Urgent', 'Route files', '#/routing?stage=returned');
    const due = bringupsDue(); if (due.length) add(`Bring-up due today: ${getFile(due[0].fileId).name}`, 'Today', 'Open diary', '#/bringup');
    const acc = S.access.filter(a => a.status === 'open').length; if (acc) add(`${plural(acc, 'access request')} waiting for a decision`, 'Review', 'Review requests', '#/access');
    const req = S.requests.filter(x => x.status === 'open').length; if (req) add(`${plural(req, 'officer')} asked for a file`, 'Review', 'Send files', '#/queue?tab=approvals');
    const dr = S.files.filter(f => f.draft).length; if (dr) add(`${plural(dr, 'draft file')} not opened yet`, 'Info', 'See drafts', 'showDrafts');
  } else if (r === 'marking') {
    if (isDirHR() && typeof lettersToMark === 'function' && lettersToMark().length) add(`${plural(lettersToMark().length, 'file')} waiting for your marking`, 'Today', 'Mark files', '#/queue');
    const tm = filesToMark(); if (tm.length) add(`${plural(tm.length, 'file')} waiting for your marking${tm.some(f => f.priority) ? ', including a priority file' : ''}`, tm.some(f => f.priority) ? 'Urgent' : 'Today', 'Mark files', '#/routing?stage=marking');
    const n = notesForMe().length; if (n) add(`${plural(n, 'sticky note')} addressed to you`, 'Review', 'Read notes', '#/queue?tab=notes');
    const due = bringupsDue(); if (due.length) add(`Bring-up due today: ${getFile(due[0].fileId).name}`, 'Today', 'Open diary', '#/bringup');
  } else {
    const ta = filesToAct(); if (ta.length) add(`${plural(ta.length, 'file')} routed to you for action${ta.some(f => f.priority) ? ', one marked priority' : ''}`, ta.some(f => f.priority) ? 'Urgent' : 'Today', 'Act on files', '#/routing?stage=action');
    const n = notesForMe().length; if (n) add(`${plural(n, 'sticky note')} addressed to you`, 'Review', 'Read notes', '#/queue?tab=notes');
    const old = ta.filter(f => daysSince(f.updated) > 5); if (old.length) add(`${old[0].name} has been with you for ${Math.floor(daysSince(old[0].updated))} days`, 'Urgent', 'Open file', `#/file/${old[0].id}`);
    const due = bringupsDue(); if (due.length) add(`Bring-up due today: ${getFile(due[0].fileId).name}`, 'Today', 'Open diary', '#/bringup');
  }
  if (!out.length) add('You are up to date. Nothing needs your attention right now.', 'Info', 'Open the guide', '#/guide');
  return out;
}
/* Ask Q-BITS (where AI Suggestions used to be): type a question, it opens on the Q-BITS AI page */
/* Overview: the Q-BITS box fixed at the bottom of the page; sending opens the Q-BITS page with the answer */
const ovAskBar = () => `<form class="ov-ask" onsubmit="ACT.dashAsk();return false" role="search"><span class="ov-ask__m" aria-hidden="true">${QB_MARK('ov-ask__svg')}</span><input id="ask-q" placeholder="Ask Q-BITS or search a file, letter or reference" aria-label="Ask Q-BITS" autocomplete="off"><button class="ov-ask__send" aria-label="Send to Q-BITS">${ic('arrowUp')}</button></form>`;
function aiCard() {
  const chips = (typeof aiHelpers === 'function' ? aiHelpers() : []).slice(0, 3);
  return `<section class="ai-sugg ai-ask" aria-label="Q-BITS suggestions">
    <div class="ai-sugg-h"><span class="ai-sugg-logo" role="img" aria-label="Q-BITS">${QB_MARK('ai-mark')}</span><h2>Q-BITS suggestions</h2></div>
    <p class="ai-sugg-sub">Ask about your files and letters, or tell it what you want to do.</p>
    <form class="dash-ask" onsubmit="ACT.dashAsk();return false" role="search"><input id="ask-q" placeholder="Ask Q-BITS anything…" aria-label="Ask Q-BITS" autocomplete="off"><button class="dash-ask__send" aria-label="Send to Q-BITS">${ic('arrowUp')}</button></form>
    ${chips.length ? `<div class="ai-ask-chips">${chips.map(q => `<button type="button" data-act="dashAskQ" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : ''}
  </section>`;
}
function roleFilesPanel() {
  const mk = role() === 'marking', list = roleQueue();
  if (mk && isDirHR() && typeof hrTrayPanel === 'function') return hrTrayPanel();
  if (mk) return '';   /* Marking Officers only get letters – the Letters to mark tile already lists them */
  return `<section class="panel glass dense"><div class="panel-h"><h2>${mk ? 'Files to mark' : 'Files to act on'}</h2><span class="n">${list.length}</span></div>
    ${list.length ? simpleTable(['File', 'Stage', 'Documents', 'Sent by', 'Since', ''], list.map(f => { const m = f.movements[f.movements.length - 1] || {}; const n = liveDocs(f).length;
      return `<tr><td>${fileLink(f)}</td><td><span class="chip t-${STAGES[f.stage].tone}">${esc(STAGES[f.stage].short)}</span></td><td>${n} of ${n}</td><td>${m.from ? esc(person(m.from).name) : '—'}</td><td data-d="${m.date || ''}">${m.date ? fmtDT(m.date) : '—'}</td><td><a class="btn btn-primary btn-xs" href="#/file/${f.id}">${ic('folder')} Open</a></td></tr>`; }), '', { key: 'rolefiles', search: 'Search files – name, reference or sender', facets: [[1, 'Stage'], [3, 'Sent by']] })
      : `<p class="muted" style="margin:0">${mk ? 'No files waiting for your marking.' : 'No files waiting for you to act on.'}</p>`}
  </section>`;
}
function viewDashboard() {
  const r = role(), p = me();
  const dept = (p.dept || regName(p.registry)).replace(/^Ministry of Health\s*[-–]\s*/i, '');
  const line = [dept, 'Ministry of Health'].filter(Boolean).map(t => `<span class="hello-part">${esc(t)}</span>`).join('');
  const hero = `<div class="dash-hero">
      <div class="disc-big">${MOH_LOCKUP}</div>
      <div class="dash-hello"><h1>Hello, ${esc(p.name)} <span class="role-pill">${esc(p.title)}</span></h1><p class="hello-line">${line}</p></div>
    </div>`;
  if (r === 'admin' && typeof viewSysHome === 'function') return viewSysHome(hero);
  if (r === 'digit' && typeof viewDigitHome === 'function') return viewDigitHome(hero);
  const notes = myNotifs().slice(0, 8);   /* the panel fills the page height and scrolls */
  return pageHead({ hero }) + (typeof physAckStrip === 'function' ? physAckStrip() : '') + `<div class="dash2 dash-stack">
    ${typeof isHrHead === 'function' && isHrHead() ? `<div class="tiles-wrap">${hrNextSteps()}<div class="tiles-h"><h2>Quick actions</h2><button type="button" class="btn btn-glass btn-sm" data-act="viewAllScreens">${ic('gridView')} View all</button></div><section class="tiles" aria-label="Quick actions">${tiles().join('')}</section></div>` : `<div class="tiles-h"><h2>Quick actions</h2><button type="button" class="btn btn-glass btn-sm" data-act="viewAllScreens">${ic('gridView')} View all</button></div><section class="tiles" aria-label="Quick actions">${tiles().join('')}</section>`}
    <div class="dash-left" role="region" aria-label="Notifications and AI suggestions">
      <section class="notif-panel card dash-notif" aria-label="Recent notifications"><div class="np-h"><h2>Recent Notifications</h2><button class="link-btn" data-act="openNotifs">View all</button></div>
        <div class="np-list">${notes.length ? notes.map(notifCard).join('') : '<p class="muted">You are all caught up.</p>'}</div></section></div>${ovAskBar()}
    <div class="dash-main">${r === 'registry' ? '' : roleFilesPanel()}</div>
  </div>`;
}
function movementsPanel() {
  const rows = S.files.filter(f => !f.draft).flatMap(f => f.movements.map(m => ({ f, m }))).sort((a, b) => b.m.date.localeCompare(a.m.date)).slice(0, 8);
  const st = f => STAGES[f.stage] ? `<span class="chip t-${STAGES[f.stage].tone === 'neutral' ? 'neutral' : STAGES[f.stage].tone}">${esc(STAGES[f.stage].short || STAGES[f.stage].label)}</span>` : '';
  return `<section class="panel glass mv-panel"><div class="panel-h"><div><h2>File movements</h2><p class="muted" style="margin:2px 0 0">Track each file sent to the Marking Officer and Action Officers, and whether action has been taken.</p></div>
      <div class="right"><button class="btn ${ui.showMv ? 'btn-light' : 'btn-primary'} btn-sm" data-act="toggleMv" aria-expanded="${!!ui.showMv}">${ic(ui.showMv ? 'chevD' : 'swap')} ${ui.showMv ? 'Hide movements' : 'Show movements'}</button></div></div>
    ${ui.showMv ? simpleTable(['Date', 'File', 'From', 'Sent to', 'Where it is now'], rows.map(({ f, m }) => `<tr data-href="#/file/${f.id}"><td data-d="${m.date}">${fmtDT(m.date)}</td><td>${fileLink(f)}</td><td>${esc(person(m.from).name)}</td><td>${m.to === 'registry' ? 'Registry' : esc(person(m.to).name)}</td><td>${st(f)}</td></tr>`), 'No movements yet.', { key: 'dashmv', search: 'Search movements – file, reference or officer', facets: [[2, 'From'], [3, 'Sent to'], [4, 'Where it is now']] }) + `<a class="btn btn-light btn-sm" style="margin-top:12px" href="#/movements">${ic('swap')} All file movements</a>` : ''}
  </section>`;
}
function routePanel() {
  const D = ui.dash;
  let list = dashFiles();
  const counts = { all: list.length, priority: list.filter(f => f.priority).length, amber: list.filter(isAmber).length, done: list.filter(f => f.stage === 'filed').length };
  if (D.tab === 'priority') list = list.filter(f => f.priority);
  if (D.tab === 'amber') list = list.filter(isAmber);
  if (D.tab === 'done') list = list.filter(f => f.stage === 'filed');
  if (D.stage) list = list.filter(f => f.stage === D.stage);
  const t = D.q.trim().toLowerCase();
  if (t) list = list.filter(f => (f.name + ' ' + f.ref).toLowerCase().includes(t));
  list.sort((a, b) => (D.dir === 'desc' ? -1 : 1) * lastDocDate(a).localeCompare(lastDocDate(b)));
  return `<section class="route-panel glass">
    <div class="panel-h"><h2>File movement</h2><div class="right"><a href="#/routing">View All</a></div></div>
    <div class="route-tools">
      <div class="seg">${[['all', 'All'], ['priority', 'Priority'], ['amber', 'Amber'], ['done', 'Done']].map(([k, l]) => `<button class="${D.tab === k ? 'on' : ''}" data-act="dashTab" data-k="${k}" title="${plural(counts[k], 'file')}">${l}</button>`).join('')}</div>
      <label class="input-icon">${ic('search')}<input class="input" id="dash-q" data-input="dashQ" value="${esc(D.q)}" placeholder="Search..."><span class="sr">Search files</span></label>
      <button class="filter-btn ${D.filter || D.stage ? 'on' : ''}" data-act="dashFilter" aria-label="Filter by stage">${ic('filter')}</button>
      ${D.filter ? `<select class="select select-sm" style="width:auto" data-change="dashStage" aria-label="Stage"><option value="">Every stage</option>${Object.entries(STAGES).map(([k, s]) => `<option value="${k}" ${D.stage === k ? 'selected' : ''}>${s.short}</option>`).join('')}</select>` : ''}
    </div>
    ${list.length ? `<div class="tbl-wrap plain"><table class="tbl" style="min-width:520px"><thead><tr><th>Document Title</th><th><button data-act="dashSort" class="on">Uploaded date ${ic('sortUD')}</button></th><th>Status</th></tr></thead><tbody>
      ${list.map(f => `<tr data-href="#/file/${f.id}"><td><div class="fname"><div><b>${esc(f.name)} ${f.priority ? `<span class="flag" title="Priority">${ic('flag')}</span>` : ''}</b><small>${regName(f.registry).replace(' Registry', '')} Document · ${esc(f.ref)}</small></div></div></td><td>${fmtDay(lastDocDate(f))}</td><td>${stageChip(f.stage)}</td></tr>`).join('')}
    </tbody></table></div>` : `<div class="empty">${ic('checkCircle')}<div>No files here.</div></div>`}
  </section>`;
}

/* ==========================================================================
   All Files — registries, sort, show filter, grid or list
   ========================================================================== */
function fileCard(f) {
  return `<article class="fcard" data-href="#/file/${f.id}" tabindex="0" aria-label="${esc(f.name)}">
    <div class="cover">${coverHTML(f, 3)}
      <button class="star ${f.starred ? 'on' : ''}" data-act="star" data-id="${f.id}" aria-label="Star file">${ic('star')}</button>${f.draft ? '<span class="chip t-amber draft-chip">Draft</span>' : `<span class="cover-tag">${actChip(f)}</span>`}
      <button class="menu" data-act="fileMenu" data-id="${f.id}" aria-label="File options">${ic('moreH')}</button>
    </div>
    <div class="body">
      <div class="when">${ago(f.updated)} · ${f.draft ? 'Draft – not opened yet' : STAGES[f.stage].short}</div>
      <h3 title="${esc(f.name)}">${f.pinned ? `<span class="pin-ic" title="Pinned">${ic('pin')}</span>` : ''}${esc(f.name)}</h3>
      <div class="ref">${esc(f.ref || 'No reference yet')} · Vol. ${esc(f.vol)}</div>
      <div class="foot"><span class="muted">${regName(f.registry)}${f.visibility && f.visibility !== 'organization' ? ` · ${VIS_LABEL[f.visibility]}` : ''}</span>
        <span class="docs">${ic('file')} ${plural(liveDocs(f).length, 'folio')} · ${fmtSize(fileSizeKB(f))}</span></div>
    </div>
  </article>`;
}
const COLS = [
  ['title', 'Title', f => f.name.toLowerCase()], ['ref', 'Reference', f => f.ref], ['folio', 'Folio', f => liveDocs(f).length],
  ['type', 'Type', f => f.type], ['created', 'Created by', f => person(f.createdBy).name], ['status', 'Status', f => STAGE_ORDER.indexOf(f.stage)],
  ['conf', 'Confidentiality', f => CONF_LEVELS.indexOf(f.confidentiality)], ['modified', 'Modified', f => f.updated],
];
function sortFiles(list) {
  const s = ui.files.sort;
  const cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  if (s === 'recent') return list.sort((a, b) => cmp(b.updated, a.updated));
  if (s === 'oldest') return list.sort((a, b) => cmp(a.updated, b.updated));
  if (s === 'size_desc') return list.sort((a, b) => fileSizeKB(b) - fileSizeKB(a));
  if (s === 'size_asc') return list.sort((a, b) => fileSizeKB(a) - fileSizeKB(b));
  if (s === 'name') return list.sort((a, b) => a.name.localeCompare(b.name));
  const [, key, dir] = s.split(':'); const col = COLS.find(c => c[0] === key);
  return col ? list.sort((a, b) => (dir === 'desc' ? -1 : 1) * cmp(col[2](a), col[2](b))) : list;
}
function filesTable(files) {
  const [, key, dir] = ui.files.sort.split(':');
  return tfWrap({ key: 'files', search: false, date: [7, 'Modified from', 'Modified to'], facets: [[3, 'Type'], [4, 'Created by'], [5, 'Status'], [0, 'Activity'], [6, 'Confidentiality']] }, `<div class="tbl-wrap"><table class="tbl wide"><thead><tr>${COLS.map(([k, l]) => `<th><button data-act="colSort" data-k="${k}" class="${key === k ? 'on' : ''}" aria-label="Sort by ${l}">${l} ${ic(key === k ? (dir === 'desc' ? 'chevD' : 'arrowUp') : 'sortUD')}</button></th>`).join('')}</tr></thead><tbody>
    ${files.map(f => `<tr data-href="#/file/${f.id}">
      <td data-v="${f.draft ? 'Draft' : activity(f)}"><div class="fname"><button class="star-btn ${f.starred ? 'on' : ''}" data-act="star" data-id="${f.id}" aria-pressed="${!!f.starred}" aria-label="${f.starred ? 'Unstar' : 'Star'} ${esc(f.name)}">${ic('star')}</button><span class="thumb-cover">${coverHTML(f, 2)}</span><div><b>${esc(f.name)}</b><small>${regName(f.registry)}</small>${f.draft ? '' : actChip(f)}</div></div></td>
      <td class="mono" style="font-size:12.5px">${esc(f.ref)}</td>
      <td>${liveDocs(f).length ? `${liveDocs(f).length} <small class="sub">latest F.${esc([...liveDocs(f)].sort(byFolio).pop().folio)}</small>` : '0'}</td>
      <td>Original</td>
      <td>${esc(person(f.createdBy).name)}</td>
      <td>${f.draft ? '<span class="chip t-amber">Draft</span>' : stageChip(f.stage)}</td>
      <td><span class="chip ${confTone(f.confidentiality)}">${esc(f.confidentiality)}</span></td>
      <td data-d="${f.updated}">${fmtDay(f.updated)}<small class="sub">${ago(f.updated)}</small></td>
    </tr>`).join('')}
  </tbody></table></div>`);
}
function viewFiles(q) {
  const F = ui.files;
  if (q.r) { F.reg = q.r; history.replaceState(null, '', encodeRoute('#/files')); }
  const term = F.q.trim().toLowerCase();
  let files = S.files.filter(f => canSee(f) && (F.reg === 'all' || f.registry === F.reg) && (F.show === 'drafts' ? f.draft : !f.draft) && (!F.life || F.life === 'all' || f.draft || activity(f) === F.life));
  if (F.show === 'starred') files = files.filter(f => f.starred);
  if (term) files = files.filter(f => [f.name, f.ref, f.description, regName(f.registry), f.cover.dept].join(' ').toLowerCase().includes(term));
  sortFiles(files);
  if (term && typeof wRefRank === 'function') wRefRank(files, term);   /* "SDMS/ADM": files whose reference starts with it, in order */
  files.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));   // pinned files first
  const letters = term ? S.files.flatMap(f => f.docs.filter(d => [d.title, d.from, d.folio, d.edms, d.subject || ''].join(' ').toLowerCase().includes(term)).map(d => ({ f, d }))) : [];
  const total = S.files.reduce((a, f) => a + liveDocs(f).length, 0);
  const nFiles = S.files.filter(f => !f.draft).length;
  const regs = REGISTRIES.map(r => ({ ...r, files: S.files.filter(f => f.registry === r.id && !f.draft) })).filter(r => F.reg === 'all' || r.id === F.reg).filter(r => !term || r.name.toLowerCase().includes(term) || r.files.some(f => files.includes(f)));
  const showRegs = ['all', 'registries'].includes(F.show), showFiles = F.show !== 'registries';
  const isReg = role() === 'registry';
  const regsGrid = `<div class="folders">${regs.map(r => `<button class="folder tint-${r.tint} ${F.reg === r.id ? 'on' : ''}" data-act="pickReg" data-id="${r.id}">
      <span class="fmenu">${ic('more')}</span><h3>${esc(r.name)}</h3>
      <div class="meta"><span>${plural(r.files.length, 'file')}</span></div>
    </button>`).join('')}</div>`;
  const regsList = tfWrap({ key: 'regs', search: 'Find a registry', facets: [[3, 'Registry officer']] }, `<div class="tbl-wrap" style="margin-bottom:28px"><table class="tbl"><thead><tr><th>Registry</th><th>Files</th><th>Folios</th><th>Registry officer</th><th>Last activity</th></tr></thead><tbody>
    ${regs.map(r => `<tr data-act="pickReg" data-id="${r.id}" style="cursor:pointer;${F.reg === r.id ? 'background:var(--blue-100)' : ''}"><td><div class="fname"><span class="mh-ic" style="width:36px;height:36px;border-radius:10px">${ic('building')}</span><b>${esc(r.name)}</b></div></td><td>${r.files.length}</td><td>${r.files.reduce((a, f) => a + liveDocs(f).length, 0)}</td><td>${esc(person(r.officer).name)}</td><td>${r.files.length ? ago(r.files.map(f => f.updated).sort().pop()) : '—'}</td></tr>`).join('')}
  </tbody></table></div>`);
  return pageHead({
    crumbs: [['Registries & Files']], title: F.show === 'drafts' ? 'Draft files' : 'Registries & Files', sub: `${plural(nFiles, 'File')} · ${plural(total, 'Document')} · ${REGISTRIES.length} Registries`,
    right: `<a class="btn btn-white" href="#/upload">${ic('upload')} Upload</a>${isReg ? `<a class="btn btn-white" href="#/records?tab=requests">${ic('send')} File opening &amp; closure request</a>` : ''}<button class="btn btn-primary" data-act="newFile">${ic('folderPlus')} New File</button>`,
  }) + `
    <div class="files-toolbar glass">
      <label class="input-icon">${ic('search')}<input class="input" id="files-q" value="${esc(F.q)}" placeholder="Search any letter or file in all registries - subject, reference, folio, sender…" data-input="filesQuery"><span class="sr">Search files</span></label>
      <button type="button" class="btn btn-glass f-filter-btn ${F.fopen ? 'on' : ''}" data-act="filesFilter" aria-expanded="${!!F.fopen}">${ic('filter')} Filter${(() => { const n = [F.sort && F.sort !== 'recent', F.show && F.show !== 'all', F.life && F.life !== 'all'].filter(Boolean).length; return n ? `<span class="count">${n}</span>` : ''; })()}</button>
      <div class="seg icons" role="group" aria-label="View">${[['grid', 'gridView', 'Grid view'], ['list', 'list', 'List view']].map(([k, i, l]) => `<button class="${F.view === k ? 'on' : ''}" data-act="filesView" data-k="${k}" aria-label="${l}" title="${l}">${ic(i)}</button>`).join('')}</div>
    </div>
    ${F.fopen ? `<div class="f-filter-panel glass"><label class="lbl-select">${ic('sortUD')} Sort<select data-change="filesSort" aria-label="Sort files">${[['recent', 'Most recent'], ['oldest', 'Oldest'], ['size_desc', 'Size – largest'], ['size_asc', 'Size – smallest'], ['name', 'Name A–Z']].map(([k, l]) => `<option value="${k}" ${F.sort === k ? 'selected' : ''}>${l}</option>`).join('')}${F.sort.startsWith('col:') ? `<option selected value="${F.sort}">Column: ${COLS.find(c => c[0] === F.sort.split(':')[1])[1]}</option>` : ''}</select></label><label class="lbl-select">${ic('filter')} Show<select data-change="filesShow" aria-label="Show">${[['all', 'Files & registries'], ['files', 'Files only'], ['registries', 'Registries only'], ['starred', 'Starred files'], ['drafts', `Draft files (${S.files.filter(f => f.draft).length})`]].map(([k, l]) => `<option value="${k}" ${F.show === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="lbl-select">${ic('clock')} Stage<select data-change="filesLife" aria-label="Lifecycle stage">${[['all', 'All stages'], ...LIFE.map(x => [x, x])].map(([k, l]) => `<option value="${k}" ${(F.life || 'all') === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label><div class="f-filter-f"><button class="btn btn-light btn-sm" data-act="filesFilterReset">Clear filters</button><button class="btn btn-primary btn-sm" data-act="filesFilter">Done</button></div></div>` : ''}
    ${showRegs ? `<div class="section-h"><h2>Registries</h2><span class="n">${regs.length}</span>${F.reg !== 'all' ? `<div class="right"><button class="btn btn-glass btn-sm" data-act="pickReg" data-id="all">${ic('folders')} View all registries</button></div>` : ''}</div>${F.view === 'grid' ? regsGrid : regsList}` : ''}
    ${letters.length && showFiles ? `<div class="section-h"><h2>Letters</h2><span class="n">${letters.length}</span></div>
      <div class="results" style="margin-bottom:28px">${letters.slice(0, 10).map(({ f, d }) => `<a class="result card" href="#/file/${f.id}/doc/${d.id}"><span class="pg">${ic('file')}</span><div><b>${esc(d.title)}</b><small>Folio ${esc(d.folio)} · ${esc(d.from)} · in <b style="display:inline">${esc(f.name)}</b></small></div><small class="mono" style="margin-left:auto">${esc(d.edms)}</small></a>`).join('')}</div>` : ''}
    ${showFiles ? `<div class="section-h"><h2>${F.show === 'drafts' ? 'Draft files' : F.reg === 'all' ? 'Files' : esc(regName(F.reg))}</h2><span class="n">${files.length}</span>
      ${F.reg !== 'all' && !showRegs ? `<div class="right"><button class="btn btn-glass btn-sm" data-act="pickReg" data-id="all">${ic('x')} All registries</button></div>` : ''}</div>
      ${files.length ? (F.view === 'grid' ? `<div class="fgrid">${files.slice(0, F.limit || 60).map(fileCard).join('')}</div>` : filesTable(files.slice(0, F.limit || 60))) + (files.length > (F.limit || 60) ? `<div class="more-row"><button class="btn btn-glass" data-act="filesMore">${ic('chevD')} Show more – ${plural(Math.min(60, files.length - (F.limit || 60)), 'file')} of ${files.length - (F.limit || 60)} left</button></div>` : '') : `<div class="card empty">${F.show === 'drafts' ? 'No draft files. Use <b>Save as draft</b> in New File to keep one for later.' : 'No files match.'}</div>`}` : ''}`;
}

/* ==========================================================================
   File overview — cover first, then every folio, one long scroll
   ========================================================================== */
function actionButtons(f) {
  const r = role(), b = [];
  if (f.draft) return r === 'registry' ? `<button class="btn btn-primary" data-act="openDraft" data-id="${f.id}">${ic('folder')} Open file</button><button class="btn btn-glass" data-act="fileTab" data-k="cover">${ic('pen')} Edit cover</button><button class="btn btn-danger-soft" data-act="deleteDraft" data-id="${f.id}">${ic('trash')} Delete draft</button>` : '';
  if (r === 'registry') {
    /* Send to Action Officer · Send outside · Bring up · More actions (plus the step this stage needs). Only letters go to the Marking Officer. */
    const away = ['marking', 'action'].includes(f.stage);
    if (f.stage === 'returned_marking') b.push(`<button class="btn btn-primary" data-act="sendFile" data-id="${f.id}" data-to="action">${ic('send')} Send to Action Officer</button>`);
    if (f.stage === 'returned_action') b.push(`<button class="btn btn-primary" data-act="fileAway" data-id="${f.id}">${ic('archive')} File away</button>`);
    if (f.stage === 'filed') b.push(`<button class="btn btn-glass" data-act="retrieve" data-id="${f.id}">${ic('refresh')} Retrieve from shelf</button>`);
    if (!['returned_marking', 'returned_action'].includes(f.stage)) b.push(`<button class="btn ${f.stage === 'registry' ? 'btn-primary' : 'btn-glass'}" data-act="sendFile" data-id="${f.id}" data-to="action" ${away ? `disabled title="The file is ${STAGES[f.stage].short.toLowerCase()} – it can go to an Action Officer once it is back in the Registry."` : ''}>${ic('send')} Send to Action Officer</button>`);
    if (canSendOutside(f)) b.push(`<button class="btn btn-glass" data-act="sendOutside" data-id="${f.id}" ${liveDocs(f).length ? 'title="Send letters outside the Ministry. Recorded in the Outward Mail Register."' : 'disabled title="There are no letters in this file to send."'}>${ic('send')} Send outside</button>`);
    b.push(`<button class="btn btn-glass" data-act="addBringup" data-id="${f.id}">${ic('calendar')} Bring up</button>`);
  }
  if (r === 'marking' && f.stage === 'marking' && f.withUser === meId()) b.push(`<button class="btn btn-primary" data-act="markFile" data-id="${f.id}" title="Record what should be done and to whom. The file goes back to the Registry.">${ic('pen')} Mark file</button>`);
  if (r === 'action' && f.stage === 'action' && f.withUser === meId()) b.push(
    `<button class="btn btn-primary" data-act="respond" data-id="${f.id}" title="Answer with a letter, memo or other document - write a new one or upload one.">${ic('reply')} Responses</button>`,
    `<button class="btn btn-glass" data-act="requestFiles" data-id="${f.id}" title="Ask the Registry for more files you need in order to take action.">${ic('filePlus')} Request files</button>`,
    `<button class="btn btn-glass" data-act="delegate" data-id="${f.id}" title="Hand the letter to someone else to act on. They send it back to the Registry when done.">${ic('users')} Delegate</button>`,
    `<button class="btn btn-dark" data-act="done" data-id="${f.id}" title="Use this last, when the work is finished. It goes back to the Registry with what you wrote.">${ic('undo')} Done – return to Registry</button>`);
  if (!f.draft) b.push(`<button class="btn btn-glass more-btn" data-act="moreActions" data-id="${f.id}" aria-haspopup="menu" aria-expanded="false">${ic('moreH')} More actions ${ic('chevD')}</button>`);
  return b.join('');
}
function folioBar(f, d) {
  const can = canAnnotate(f) && d.status !== 'landing';
  const canAct = role() === 'action' && f.stage === 'action' && f.withUser === meId() && d.kind !== 'response';
  const toMe = sentToMe(f).has(d.id);
  return `<div class="folio-bar glass${toMe ? ' to-me' : ''}"><span class="fn">${esc(d.folio)}</span><b title="${esc(d.title)}">${esc(d.title)}</b>${toMe ? `<span class="chip to-me-chip">${ic('send')} Received</span>` : ''}<span class="chip ${KIND[d.kind][1]}">${KIND[d.kind][0]}</span><span class="muted" style="font-size:13px">${fmtDay(d.date)}</span>
    <div class="tools">${d.kind === 'slip' && d.slip ? `<a class="btn btn-light btn-xs" href="#/file/${d.slip.toFile}/doc/${d.slip.toDoc}">${ic('arrowR')} Go to the folio in ${esc(d.slip.toName)}</a>` : `
      <a class="btn btn-light btn-xs" href="#/file/${f.id}/letter/${d.id}">${ic('info')} View letter details</a>
      ${can ? `<button class="btn btn-white btn-xs" data-act="addComment" data-f="${f.id}" data-d="${d.id}">${ic('pen')} Add comment</button><button class="btn btn-white btn-xs" data-act="addSticky" data-f="${f.id}" data-d="${d.id}">${ic('sticky')} Sticky note</button><button class="btn btn-light btn-xs" data-act="sign" data-f="${f.id}" data-d="${d.id}">${ic(signState(d.marks).can ? 'stamp' : 'checkCircle')} ${signState(d.marks).label}</button>` : ''}
      ${canAct ? `<button class="btn btn-primary btn-xs" data-act="respond" data-id="${f.id}" data-folio="${esc(d.folio)}">${ic('reply')} Respond</button>` : ''}
      ${d.status === 'landing' && role() === 'registry' ? `<button class="btn btn-primary btn-xs" data-act="validate" data-file="${f.id}" data-doc="${d.id}">${ic('check')} Validate</button>` : ''}`}
    </div></div>`;
}
function pageHTML(f, d) {
  return `<article class="page ${d.kind === 'attachment' ? 'attachment' : ''} ${d.imgs && d.imgs.length ? 'has-img' : ''}" data-f="${f.id}" data-d="${d.id}">
    <div class="folio-box"><b>Folio ${esc(d.folio)}</b>${d.ref17 ? 'Ref: Folio 17' : esc(d.edms)}</div>
    <div class="content">${docContent(f, d)}</div>
    ${d.marks && typeof marksOverlay === 'function' ? marksOverlay(d.marks, d.imgs && d.imgs.length ? d.imgs.length : 1) : ''}
    <div class="anno" id="anno-${d.id}">${annoHTML(f, d)}</div>
    ${d.status === 'landing' ? `<div class="landing-veil"><div><span class="chip t-violet" style="font-size:14px;height:32px">In the Landing Queue</span><p class="muted">Awaiting OCR and validation by the Registry.</p></div></div>` : ''}
  </article>`;
}
function viewFile(f, q, target) {
  if (ui.curFile !== f.id) { ui.curFile = f.id; ui.tf['folios-' + f.id] = { fac: {} }; ui.fileView = 'table'; }
  if (target) ui.fileView = 'pages';
  const pagesView = ui.fileView === 'pages';
  if (q.tab) ui.fileTab = q.tab;
  /* newest to oldest: by when the document came in, then by folio number */
  const docs = [...f.docs].filter(d => !(role() === 'marking' && f.stage === 'marking' && (f.keptBack || []).includes(d.id))).sort((a, b) => (b.date || '').localeCompare(a.date || '') || byFolio(b, a));
  const meta = `${stageChip(f.stage)}${actChip(f, role() === 'registry')}<span class="chip ghost">${ic('building')} ${regName(f.registry)}</span><span class="chip ghost">${ic('lock')} ${esc(f.confidentiality)}</span>${f.priority ? `<span class="chip t-red">${ic('flag')} Priority</span>` : ''}`;
  const who = f.withUser === 'registry' ? '<span class="muted">In the Registry</span>' : `${avatar(f.withUser)}<span>With <b>${esc(person(f.withUser).name)}</b></span>`;
  const acts = actionButtons(f);
  return pageHead({ crumbs: [FILES_CRUMB(), [f.name]], back: [`Back to ${FILES_CRUMB()[0]}`, FILES_CRUMB()[1]], title: esc(f.name), sub: `<span class="mono">${esc(f.ref)} · Vol. ${esc(f.vol)}</span>`, meta }) + `
    <div class="action-bar glass">${acts || `<span style="padding-left:8px;color:var(--ink-2)">You can read this file. ${f.stage === 'filed' ? 'It has been filed away.' : 'Actions appear when the file is with you.'}</span>`}<div class="who">${pagesView ? `<button class="btn btn-light btn-sm" data-act="toggleNotes" aria-pressed="${ui.hideNotes}">${ic('eye')} ${ui.hideNotes ? 'Show notes' : 'Hide notes'}</button>` : ''}${who}</div></div>
    ${!f.draft && isFull(f) ? `<div class="instruction vol-full">${ic('layers')}<div><b>This volume is full</b> – it has ${plural(liveDocs(f).length, 'folio')}, the most a volume can hold (${maxFolios()}). ${f.nextVolId && getFile(f.nextVolId) ? `File new papers in <a href="#/file/${f.nextVolId}">Vol. ${esc(getFile(f.nextVolId).vol)}</a>.` : role() === 'registry' ? 'Open a new volume to keep filing – no approval is needed.' : 'The Registry will open a new volume.'}</div>${!f.nextVolId && role() === 'registry' ? `<button class="btn btn-primary btn-sm" data-act="newVolume" data-id="${f.id}">${ic('layers')} Open new volume</button>` : ''}</div>` : ''}
    ${f.prevVol && getFile(f.prevVol) ? `<div class="instruction">${ic('layers')}<div>Continues <a href="#/file/${f.prevVol}">Vol. ${esc(getFile(f.prevVol).vol)}</a> of this file.</div></div>` : ''}
    ${f.draft ? `<div class="instruction">${ic('fileEdit')}<div><b>This file is a draft.</b> Finish the cover and details, then press <b>Open file</b> to start using it. Draft files are only listed under <b>Show → Draft files</b>.</div></div>` : ''}
    ${f.sentBack && f.withUser === meId() ? `<div class="instruction sent-back">${ic('undo')}<div><b>Sent back to you</b> – ${esc(f.sentBack)}</div></div>` : ''}
    ${f.instruction && ['returned_marking', 'action', 'returned_action'].includes(f.stage) ? (() => { const im = instructionMinute(f); return `<div class="instruction">${ic('sticky')}<div><b>Marking instruction</b> – ${esc(f.instruction)}${f.markedTo ? ` <span class="muted">(marked to ${esc(person(f.markedTo).name)})</span>` : ''}${im ? ` <a href="#" class="ins-link" data-act="seeMinute" data-file="${f.id}" data-doc="${im.d.id}" data-n="${im.m.n}">See minute ${esc(im.m.n)} on folio ${esc(im.d.folio)} ${ic('arrowR')}</a>` : ''}</div></div>`; })() : ''}
    <section class="panel glass folio-panel" aria-labelledby="ft-h">
      <div class="panel-h"><h2 id="ft-h">Folios</h2><span class="n" title="Folios in this volume, out of the ${maxFolios()} allowed">${liveDocs(f).length} / ${maxFolios()}</span>
        <div class="seg icons" role="group" aria-label="How to view the folios">${[['table', 'list', 'Folio table'], ['pages', 'scrollDown', 'Scroll through the pages'], ['flip', 'book', 'Flip through the file']].map(([k, i, l]) => `<button class="${ui.fileView === k ? 'on' : ''}" data-act="fileView" data-k="${k}" aria-pressed="${ui.fileView === k}" aria-label="${l}" title="${l}">${ic(i)}</button>`).join('')}</div>
        <div class="fp-acts">${role() === 'registry' || canAnnotate(f) ? `<a class="btn btn-primary btn-sm" href="#/upload?file=${f.id}">${ic('upload')} Upload to this file</a>` : ''}</div>
</div>
      ${(() => { const n = sentToMe(f).size; return n ? `<p class="to-me-legend"><span class="sw"></span>${n === 1 ? 'The document sent to you is' : `The ${n} documents sent to you are`} highlighted — ${role() === 'marking' ? 'mark' : 'act on'} ${n === 1 ? 'it' : 'these'}.</p>` : ''; })()}
      ${pagesView || ui.fileView === 'flip' ? '' : `<div id="folio-tbl">${folioTable(f, docs)}</div>`}
    </section>
    ${pagesView ? `<div class="fview">
      <div class="pages ${ui.hideNotes ? 'hide-notes' : ''}">
        <div class="pg-wrap" id="pg-cover">
          <div class="folio-bar glass"><span class="fn">Cover</span><b>${esc(f.name)}</b><span class="muted" style="font-size:13px">${plural(f.docs.length, 'folio')} · movement sheet</span>
            <div class="tools">${role() === 'registry' ? `<button class="btn btn-white btn-xs" data-act="fileTab" data-k="cover">${ic('pen')} Edit cover</button>` : ''}<button class="btn btn-light btn-xs" data-act="print">${ic('printer')} Print</button></div></div>
          ${coverHTML(f)}
        </div>
        ${docs.map(d => `<div class="pg-wrap" id="pg-${d.id}">${folioBar(f, d)}${pageHTML(f, d)}</div>`).join('') || `<div class="card empty">${ic('file')}<p>No folios yet. <a href="#/upload?file=${f.id}">Upload the first document</a>.</p></div>`}
      </div>
      <aside class="side-panel glass" id="side">${sidePanel(f)}</aside>
    </div>` : ''}
    ${ui.fileView === 'flip' ? flipHTML(f, docs) : ''}`;
}
/* Flip view: the file opens like a real folder – one page at a time, turned like paper.
   Arrows, the page chips, the keyboard (← →) or a swipe turn the pages. */
function flipHTML(f, docs) {
  const n = docs.length + 1, at = Math.min((ui.flipAt || {})[f.id] || 0, n - 1);
  const leaf = (i, inner) => `<div class="flip-leaf ${i < at ? 'past' : i === at ? 'cur' : ''}" data-i="${i}" style="z-index:${i < at ? i + 1 : i === at ? 150 : 100 - i}"><div class="flip-front">${inner}</div><div class="flip-back" aria-hidden="true"></div></div>`;
  const chip = (i, label) => `<button class="flip-chip ${i === at ? 'on' : ''}" data-act="flipTo" data-i="${i}" aria-label="Go to ${label}" aria-current="${i === at}">${label}</button>`;
  return `<section class="flip-view panel glass" aria-label="Flip through ${esc(f.name)}" data-f="${f.id}" data-n="${n}">
    <div class="flip-top"><div class="flip-bar" id="flip-bar">${flipBar(f, docs, at)}</div></div>
    <div class="flip-row">
      <button class="flip-nav prev" data-act="flipGo" data-dir="-1" aria-label="Previous page" ${at === 0 ? 'disabled' : ''}>${ic('chevL')}</button>
      <div class="flip-stage" id="flip-stage"><div class="flip-folder" aria-hidden="true"></div>
        ${leaf(0, coverHTML(f))}${docs.map((d, i) => leaf(i + 1, pageHTML(f, d))).join('')}
      </div>
      <button class="flip-nav next" data-act="flipGo" data-dir="1" aria-label="Next page" ${at === n - 1 ? 'disabled' : ''}>${ic('chevR')}</button>
    </div>
    <div class="flip-foot"><span class="flip-count" id="flip-count" aria-live="polite">${at === 0 ? 'Cover' : `Page ${at} of ${n - 1}`}</span>
      <div class="flip-chips" role="group" aria-label="Pages">${chip(0, 'Cover')}${docs.map((d, i) => chip(i + 1, esc(d.folio))).join('')}</div>
      <span class="muted flip-hint">Use ← → or swipe to turn pages</span></div>
  </section>`;
}
function flipBar(f, docs, at) {
  if (at === 0) return `<div class="folio-bar glass"><span class="fn">Cover</span><b>${esc(f.name)}</b><span class="muted" style="font-size:13px">${plural(f.docs.length, 'folio')} · movement sheet</span><div class="tools"><button class="btn btn-light btn-xs" data-act="print">${ic('printer')} Print</button></div></div>`;
  return folioBar(f, docs[at - 1]);
}
/* Turn to page i without re-rendering, so the paper animates */
function flipTurn(i) {
  const v = $('.flip-view'); if (!v) return;
  const f = getFile(v.dataset.f), n = +v.dataset.n; i = Math.max(0, Math.min(n - 1, i));
  const from = (ui.flipAt = ui.flipAt || {})[f.id] || 0; if (i === from) return;
  ui.flipAt[f.id] = i;
  const docs = [...f.docs].filter(d => !(role() === 'marking' && f.stage === 'marking' && (f.keptBack || []).includes(d.id))).sort((a, b) => (b.date || '').localeCompare(a.date || '') || byFolio(b, a));
  const lo = Math.min(i, from), hi = Math.max(i, from), fwd = i > from;
  $$('.flip-leaf', v).forEach(l => {
    const k = +l.dataset.i, moving = (fwd ? k >= from && k < i : k >= i && k < from);
    l.classList.toggle('past', k < i); l.classList.toggle('cur', k === i);
    if (moving) { l.classList.add('turning'); l.style.zIndex = 200 + (fwd ? k - lo : hi - k); l.style.transitionDelay = `${(fwd ? k - from : from - 1 - k) * 90}ms`; }
    else { l.style.zIndex = k < i ? k + 1 : k === i ? 150 : 100 - k; l.style.transitionDelay = ''; }
  });
  clearTimeout(flipTurn.t);
  flipTurn.t = setTimeout(() => $$('.flip-leaf.turning', v).forEach(l => { const k = +l.dataset.i; l.classList.remove('turning'); l.style.transitionDelay = ''; l.style.zIndex = k < i ? k + 1 : k === i ? 150 : 100 - k; }), 760 + (hi - lo) * 90);
  $('#flip-bar').innerHTML = flipBar(f, docs, i);
  $('#flip-count').textContent = i === 0 ? 'Cover' : `Page ${i} of ${n - 1}`;
  $$('.flip-chip', v).forEach(c => { const on = +c.dataset.i === i; c.classList.toggle('on', on); c.setAttribute('aria-current', on); });
  $$('.flip-chip.on', v)[0]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  $('.flip-nav.prev', v).disabled = i === 0; $('.flip-nav.next', v).disabled = i === n - 1;
  $('.flip-leaf.cur .flip-front', v)?.scrollTo(0, 0);
}
/* Folio table: the first thing on an open file. A row opens that folio in the pages below. */
const curLetter = () => { const { parts } = parseHash(); const f = getFile(parts[1]); return { f, d: getDoc(f, parts[3]) }; };
function folioTable(f, docs) {
  const by = d => d.uploadedBy ? person(d.uploadedBy).name : d.from;
  const st = docStatus;
  const conf = d => d.confidentiality || f.confidentiality || 'Restricted';
  const list = docs, mine = sentToMe(f);
  if (!list.length) return `<div class="tbl-wrap"><div class="empty">${ic('file')}<div>No folios yet.</div></div></div>`;
  const sel = (ui.fsel = ui.fsel || {})[f.id] = (ui.fsel[f.id] || []).filter(id => list.some(d => d.id === id));
  const bulk = sel.length ? `<div class="bulk-bar" role="toolbar" aria-label="Selected folios"><b>${sel.length} selected</b>
      ${[['eye', 'View', 'bkView'], ['swap', 'Move', 'bkMove'], ['layers', 'Copy to File', 'bkCopy'], ['share', 'Share', 'bkShare'], ['clock', 'Version History', 'bkVersions'], ['download', 'Download', 'bkDownload'], ['star', 'Star', 'bkStar']].filter(([, , a]) => !(a === 'bkView' || a === 'bkVersions') || sel.length === 1).map(([i, l, a]) => `<button class="btn btn-light btn-xs" data-act="${a}" data-id="${f.id}">${ic(i)} ${l}</button>`).join('')}
      ${role() === 'registry' ? `<button class="btn btn-outline danger btn-xs" data-act="bkRemove" data-id="${f.id}">${ic('trash')} Remove from File</button>` : ''}
      <button class="btn btn-light btn-icon btn-xs bulk-x" data-act="bkClear" data-id="${f.id}" aria-label="Clear selection">${ic('x')}</button></div>` : '';
  const allOn = sel.length === list.length;
  return bulk + tfWrap({ key: 'folios-' + f.id, paged: true, search: 'Search folios – title, reference, folio, type or officer…', date: [10, 'Modified from', 'Modified to'], facets: [[5, 'Type'], [6, 'Created by'], [7, 'Status'], [8, 'Confidentiality']],
      extra: `<button type="button" class="btn btn-light btn-icon star-filter ${ui.fStarOnly ? 'on' : ''}" data-act="starOnly" aria-pressed="${!!ui.fStarOnly}" title="Starred only" aria-label="Show starred folios only">${ic('star')}</button>` },
    `<div class="tbl-wrap"><table class="tbl folio-tbl"><thead><tr><th class="sel-col"><input type="checkbox" class="row-sel" data-selall="${f.id}" ${allOn ? 'checked' : ''} aria-label="Select all folios"></th><th class="sel-col"><span class="sr">Star</span></th><th>Title</th><th>Reference</th><th>Folio</th><th>Type</th><th>Created by</th><th>Status</th><th>Confidentiality</th><th><abbr title="Version">v</abbr></th><th>Modified</th></tr></thead><tbody>
    ${list.filter(d => !ui.fStarOnly || d.starred).map(d => { const [sl, sc] = st(d), me2 = mine.has(d.id), on = sel.includes(d.id); return `<tr data-href="#/file/${f.id}/letter/${d.id}" data-pg="${d.id}" tabindex="0" title="Open folio ${esc(d.folio)}" class="${me2 ? 'to-me' : ''}${on ? ' is-sel' : ''}"><td class="sel-col" data-v=""><input type="checkbox" class="row-sel" data-sel="${f.id}:${d.id}" ${on ? 'checked' : ''} aria-label="Select ${esc(d.title)}"></td><td class="sel-col" data-v=""><button class="star-btn ${d.starred ? 'on' : ''}" data-act="starFolio" data-f="${f.id}" data-d="${d.id}" aria-pressed="${!!d.starred}" aria-label="Star ${esc(d.title)}">${ic('star')}</button></td><td><b>${esc(d.title)}</b>${me2 ? `<span class="chip to-me-chip">${ic('send')} Received</span>` : ''}</td><td class="mono">${esc(d.senderRef || d.edms)}</td><td class="mono">${esc(d.folio)}</td><td><span class="chip ${KIND[d.kind][1]}">${KIND[d.kind][0]}</span>${d.hrCat ? `<small class="sub">${esc(d.hrCat)}</small>` : ''}</td><td>${esc(by(d))}</td><td><span class="chip ${sc}">${sl}</span></td><td>${ic('lock')} ${esc(conf(d))}</td><td class="mono">${d.version || 1}</td><td data-d="${d.modified || d.date}">${fmtDT(d.modified || d.date)}</td></tr>`; }).join('')}</tbody></table></div>`);
}
/* Letter details: Overview · Metadata · Versions · Cross-references, with comments on the side */
const LT_TABS = [['overview', 'Overview', 'grid'], ['metadata', 'Metadata', 'fileEdit'], ['versions', 'Versions', 'layers'], ['xrefs', 'Cross-References', 'swap']];
/* Every state a document can be in, with its label and colour */
const DOC_STATUS = {
  landing: ['Landing', 't-violet'], draft: ['Draft', 't-grey'], pending: ['Pending approval', 't-amber'], approved: ['Approved', 't-green'],
  rejected: ['Rejected', 't-red'], rework: ['Returned for rework', 't-amber'], signed: ['Signed', 't-teal'], sent: ['Sent', 't-blue'],
  locked: ['Locked', 't-red'], archived: ['Archived', 't-grey'], filed: ['Filed', 't-green'],
};
/* The minute the instruction came from: the one that repeats it, else the latest marking minute */
function instructionMinute(f) {
  const key = (f.instruction || '').toLowerCase().replace(/[.\s]+$/, '');
  const all = f.docs.flatMap(d => d.minutes.filter(m => m.n).map(m => ({ m, d })));
  return all.find(x => key && x.m.text.toLowerCase().includes(key)) || all.filter(x => x.m.by === 'vera').sort((a, b) => new Date(b.m.at) - new Date(a.m.at))[0] || null;
}
function docStatus(d) {
  if (d.locked) return DOC_STATUS.locked;
  if (d.status && d.status !== 'filed' && DOC_STATUS[d.status]) return DOC_STATUS[d.status];
  if (d.signed) return DOC_STATUS.signed;
  if (d.kind === 'response' && S.dispatch[d.id]) return DOC_STATUS.sent;
  return DOC_STATUS.filed;
}
const docBy = d => d.uploadedBy ? person(d.uploadedBy).name : d.from;
const docVersions = d => d.versions || (d.versions = [{ v: 1, name: d.title.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').toLowerCase() + '.pdf', sizeKB: d.sizeKB, by: docBy(d), at: d.date, tier: 'Hot — Immediate', scan: 'Clean' }]);
function viewLetter(f, d) {
  const tab = LT_TABS.some(t => t[0] === ui.letterTab) ? ui.letterTab : 'overview';
  const [sl, sc] = docStatus(d), conf = d.confidentiality || f.confidentiality || 'Restricted', reg = role() === 'registry';
  const meta = `<span class="chip ${sc}">${sl}</span><span class="chip ghost">${ic('lock')} ${esc(conf)}</span><span class="chip ghost">${KIND[d.kind][0]}</span><span class="chip ghost mono">${esc(d.edms)}</span>`;
  let body = '';
  if (tab === 'overview') body = `<dl class="lt-facts">
      <div><dt>Created by</dt><dd>${esc(docBy(d))}</dd></div><div><dt>Type</dt><dd>${KIND[d.kind][0]}</dd></div><div><dt>Created</dt><dd>${fmtDT(d.date)}</dd></div>
      <div><dt>Folio</dt><dd>${esc(d.folio)}</dd></div>${d.classCode ? `<div><dt>Classification</dt><dd>${esc(d.classCode)} – ${esc(classOf(d.classCode)?.name || '')}${d.subclass ? ` › ${esc(d.subclass)}` : ''}</dd></div>` : ''}${d.hrCat ? `<div><dt>HR letter category</dt><dd>${esc(d.hrCat)}</dd></div>` : ''}<div><dt>Expiry date</dt><dd>${d.expiry ? fmtDay(d.expiry) : 'None'}</dd></div>
      <div><dt>File</dt><dd><a class="chip t-amber" href="#/file/${f.id}">${ic('folder')} ${esc(f.name)}</a></dd></div>
      <div class="wide"><dt>Tags</dt><dd><div class="x-chips">${(d.tags || []).map((t, i) => `<span class="x-chip">${esc(t)}<button data-act="rmTag" data-i="${i}" aria-label="Remove tag ${esc(t)}">${ic('x')}</button></span>`).join('') || '<span class="muted">No tags</span>'}</div>
        <input class="input input-sm" id="lt-tag" placeholder="Add a tag and press Enter" aria-label="Add a tag" autocomplete="off"></dd></div></dl>
    <div class="lt-preview"><div class="lt-preview-h"><button class="btn btn-light btn-xs" data-act="print">${ic('printer')} Print</button><a class="btn btn-light btn-xs" href="#/file/${f.id}/doc/${d.id}">${ic('scrollDown')} Read in the file</a></div>${pageHTML(f, d)}</div>`;
  if (tab === 'metadata') { const dis = reg ? '' : 'disabled';
    body = `<p class="hint" style="margin-top:0">${reg ? 'The details captured when the letter was registered. Change them and save.' : 'The details captured by the Registry when the letter was registered.'}</p>
    <div class="lt-form">
      <div class="field"><label for="lm-from">From who</label><input class="input" id="lm-from" value="${esc(d.from || '')}" ${dis}></div>
      <div class="field"><label for="lm-ref">Reference number</label><input class="input mono" id="lm-ref" value="${esc(d.senderRef || '')}" placeholder="e.g. NYS/ADM/12/4" ${dis}></div>
      <div class="field"><label for="lm-rdate">Reference date</label><input class="input" type="date" id="lm-rdate" value="${esc((d.senderRefDate || '').slice(0, 10))}" ${dis}></div>
      <div class="field"><label for="lm-subj">Subject</label><input class="input" id="lm-subj" value="${esc(d.subject || d.title)}" ${dis}></div>
      <div class="field"><label for="lm-recv">Date received</label><input class="input" type="date" id="lm-recv" value="${esc((d.received || d.date || '').slice(0, 10))}" ${dis}></div>
      <div class="field"><label for="lm-conf">Confidentiality</label><select class="select" id="lm-conf" ${dis}>${CONF_LEVELS.map(c => `<option ${conf === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
    </div>${reg ? `<button class="btn btn-primary" data-act="saveLetterMeta">${ic('check')} Save metadata</button>` : ''}`; }
  if (tab === 'versions') body = `${reg ? `<button class="btn btn-primary btn-sm" data-act="newVersion" style="margin-bottom:14px">${ic('upload')} Upload new version</button>` : ''}
    ${tfWrap({ key: 'versions', search: 'Search versions – file name or officer', date: [5, 'Uploaded from', 'Uploaded to'], facets: [[3, 'Tier'], [4, 'Uploaded by'], [6, 'Scan']] }, `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Version</th><th>File name</th><th>Size</th><th>Tier</th><th>Uploaded by</th><th>Uploaded</th><th>Scan</th><th></th></tr></thead><tbody>
    ${[...docVersions(d)].reverse().map((v, i) => `<tr><td><span class="chip t-neutral mono">v${v.v}</span>${i === 0 ? ' <span class="chip t-blue">Current</span>' : ''}</td><td>${ic('file')} ${esc(v.name)}</td><td>${fmtSize(v.sizeKB)}</td><td><span class="chip t-teal">${esc(v.tier)}</span></td><td>${esc(v.by)}</td><td data-d="${v.at}">${ago(v.at)}</td><td><span class="chip ${v.scan === 'Clean' ? 't-green' : 't-neutral'}">${esc(v.scan)}</span></td><td><button class="btn btn-light btn-icon btn-xs" data-act="toastMsg" data-msg="This is a mockup, so nothing downloads." aria-label="Download v${v.v}">${ic('download')}</button></td></tr>`).join('')}</tbody></table></div>`)}`;
  if (tab === 'xrefs') { const refs = (d.crossRefs || []).map(docById).filter(Boolean), by = S.files.flatMap(ff => ff.docs.filter(x => (x.crossRefs || []).includes(d.id)).map(x => ({ f: ff, d: x })));
    const link = r => `<a class="result card" href="#/file/${r.f.id}/letter/${r.d.id}"><span class="pg">${ic('file')}</span><div><b>${esc(r.d.title)}</b><small>Folio ${esc(r.d.folio)} in ${esc(r.f.name)} · ${esc(r.d.edms)}</small></div></a>`;
    const pool = S.files.flatMap(ff => ff.docs.filter(x => x.id !== d.id && !(d.crossRefs || []).includes(x.id)).map(x => ({ ff, x })));
    const typed = d.xrefsTyped || [];
    body = `<h3 class="lt-h">This letter refers to</h3>${refs.length || typed.length ? `<div class="results">${refs.map(link).join('')}${typed.map((x, i) => `<div class="xt-row">${ic('swap')}<span><b class="mono">${esc(x.ref)}</b>${x.note ? `<small>${esc(x.note)}</small>` : ''}</span>${reg ? `<button class="icon-btn" data-act="rmXrefTypedDoc" data-i="${i}" aria-label="Remove cross-reference ${esc(x.ref)}">${ic('x')}</button>` : ''}</div>`).join('')}</div>` : '<p class="muted">No cross-references.</p>'}
    <h3 class="lt-h">Referred to by</h3>${by.length ? `<div class="results">${by.map(link).join('')}</div>` : '<p class="muted">No other letter refers to this one.</p>'}
    ${reg ? `<div class="lt-add"><div class="field" style="flex:1"><label for="lx-doc">Add a cross-reference</label><select class="select" id="lx-doc"><option value="">Choose a letter…</option>${pool.map(({ ff, x }) => `<option value="${x.id}">${esc(ff.name)} · F.${esc(x.folio)} – ${esc(x.title)}</option>`).join('')}</select></div><button class="btn btn-primary" data-act="addXrefDoc">${ic('plus')} Add</button></div>
      <div class="lt-add xt-add"><div class="field" style="flex:1"><label for="lx-tnote">Can't find the document? Add a note instead</label><input class="input" id="lx-tnote" placeholder="e.g. Refers to our letter of 3 March on cold chain boxes"></div><div class="field"><label for="lx-typed">Reference, if known</label><input class="input" id="lx-typed" placeholder="e.g. MOH/ADM/1/23"></div><button class="btn btn-primary" data-act="addXrefTypedDoc">${ic('plus')} Add</button></div>` : ''}
    <h3 class="lt-h">Enclosures</h3><p class="hint" style="margin:0 0 8px">Items that came with this letter, such as a bound report or a CD.</p>
    ${(d.enclosures || []).length ? `<ul class="lt-list">${d.enclosures.map(e => `<li><b>${esc(e.description)}</b>${e.quantity ? ` · ${esc(e.quantity)}` : ''}${e.kept_at ? ` · kept at ${esc(e.kept_at)}` : ''}</li>`).join('')}</ul>` : '<p class="muted">None recorded.</p>'}
    ${reg ? `<div class="lt-add"><input class="input" id="lx-enc" placeholder="Title and number of copies, e.g. Annual Report – 3 copies" aria-label="Enclosure"><button class="btn btn-primary" data-act="addEncDoc">${ic('plus')} Add</button></div>` : ''}
    <h3 class="lt-h">Books and legal documents referenced</h3><p class="hint" style="margin:0 0 8px">A book, legal document or other source too big to scan. Give its subject and author, or a link to it.</p>
    ${(d.books || []).length ? `<ul class="lt-list">${d.books.map(b => `<li><b>${esc(b.title)}</b>${b.author ? ` · ${esc(b.author)}` : ''}${b.url ? ` · <a href="${esc(b.url)}" target="_blank" rel="noopener">link</a>` : ''}</li>`).join('')}</ul>` : '<p class="muted">None referenced.</p>'}
    ${reg ? `<div class="lt-add"><input class="input" id="lx-bt" placeholder="Subject / title" aria-label="Book subject or title"><input class="input" id="lx-ba" placeholder="Author" aria-label="Author"><input class="input" id="lx-bu" placeholder="Link (https://…) – optional" aria-label="Link"><button class="btn btn-primary" data-act="addBookDoc">${ic('plus')} Add</button></div>` : ''}`; }
  const minutes = d.minutes.filter(m => m.n), sticks = d.stickies.filter(seesSticky), comments = d.comments || [];
  const side = `<div class="np-h"><h2>${ic('chat')} Comments</h2><span class="n">${minutes.length + sticks.length + comments.length}</span></div>
    ${minutes.map(m => `<div class="note-item${ui.hlMin === `${d.id}:${m.n}` ? ' hl' : ''}" id="min-${d.id}-${m.n}" style="cursor:default"><span class="n">${m.n}.</span>${esc(m.text)}<div class="by">${avatar(m.by)} ${esc(person(m.by).name)} · ${fmtDT(m.at)} · minute</div></div>`).join('')}
    ${sticks.map(s => `<div class="note-item sticky" style="--sn:${stickyCol(s.color)};cursor:default">${ic('sticky')} ${esc(s.text)}<div class="by">${avatar(s.by)} ${esc(person(s.by).name)} → ${esc(person(s.to).name)}</div></div>`).join('')}
    ${comments.map(c => `<div class="note-item" style="cursor:default">${esc(c.text)}<div class="by">${avatar(c.by)} ${esc(person(c.by).name)} · ${ago(c.at)}</div></div>`).join('')}
    ${minutes.length + sticks.length + comments.length ? '' : '<p class="muted" style="margin:0 0 12px">No comments yet.</p>'}
    <div class="field" style="margin-top:12px"><label for="lt-cm">Add a comment</label><textarea class="textarea" id="lt-cm" rows="3" placeholder="Write a comment…"></textarea></div>
    <button class="btn btn-primary btn-sm" data-act="postLetterComment" style="margin-top:10px">${ic('send')} Post comment</button>
    ${canAnnotate(f) && d.status !== 'landing' ? `<p class="hint">To write an official minute on the page, use <a href="#/file/${f.id}/doc/${d.id}">Read in the file</a>.</p>` : ''}`;
  return pageHead({ crumbs: [FILES_CRUMB(), [f.name, `#/file/${f.id}`], [`Folio ${d.folio}`]], back: [`Back to ${f.name}`, `#/file/${f.id}`], title: `${esc(d.title)} <button class="star ${d.starred ? 'on' : ''}" data-act="starDoc" aria-label="Star letter" aria-pressed="${!!d.starred}">${ic('star')}</button>`, sub: `${KIND[d.kind][0]} · Folio ${esc(d.folio)} in ${esc(f.name)}`, meta }) + `
    <div class="queue-switch seg solid lt-tabs" role="tablist" aria-label="Letter details">${LT_TABS.map(([k, l, i]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-act="letterTab" data-k="${k}">${ic(i)} ${l}</button>`).join('')}</div>
    <div class="lt-grid"><section class="panel glass lt-main">${body}</section><aside class="panel glass lt-side" aria-label="Comments">${side}</aside></div>`;
}
function sidePanel(f) {
  const tab = ui.fileTab === 'cover' && role() !== 'registry' ? 'folios' : ui.fileTab;
  const visibleStickies = f.docs.flatMap(d => d.stickies.filter(seesSticky).map(s => ({ s, d })));
  const minutes = [...f.docs].sort(byFolio).flatMap(d => d.minutes.filter(m => m.n).sort((a, b) => fromRoman(a.n) - fromRoman(b.n)).map(m => ({ m, d })));
  const tabs = [['folios', 'Folios'], ['notes', `Notes ${minutes.length + visibleStickies.length}`], ['movement', 'Movement'], ...(role() === 'registry' ? [['cover', 'Cover']] : []), ['details', 'Details']];
  let body = '';
  if (tab === 'folios') {
    body = `<div class="folio-list">
      <a href="#" data-act="goPage" data-pg="cover" class="on"><span class="mini-cv">${coverHTML(f, 2)}</span><span>Cover<small>Subject and movement sheet</small></span></a>
      ${[...f.docs].sort(byFolio).reverse().map(d => { const ns = d.stickies.filter(seesSticky).length; return `<a href="#" data-act="goPage" data-pg="${d.id}"><span class="fn">${esc(d.folio)}</span><span>${esc(d.title)}<small>${KIND[d.kind][0]}${d.minutes.length ? ` · ${plural(d.minutes.length, 'comment')}` : ''}${ns ? ` · ${plural(ns, 'note')}` : ''}${d.status === 'landing' ? ' · landing' : ''}</small></span></a>`; }).join('')}
    </div>`;
  } else if (tab === 'notes') {
    body = (minutes.map(({ m, d }) => `<div class="note-item" data-act="goPage" data-pg="${d.id}"><span class="n">${m.n}.</span>${esc(m.text)}<div class="by">${avatar(m.by)} ${esc(person(m.by).name)} · ${fmtDT(m.at)} · F.${esc(d.folio)}</div></div>`).join('') +
      visibleStickies.map(({ s, d }) => `<div class="note-item sticky" style="--sn:${stickyCol(s.color)}" data-act="goPage" data-pg="${d.id}">${ic('sticky')} ${esc(s.text)}<div class="by">${avatar(s.by)} ${esc(person(s.by).name)} → ${esc(person(s.to).name)} · F.${esc(d.folio)}</div></div>`).join('')) || '<p class="muted">No comments or sticky notes yet.</p>';
  } else if (tab === 'movement') {
    body = `<table class="mv"><thead><tr><th>Date</th><th>From</th><th>Officer to see</th></tr></thead><tbody>${f.movements.length ? f.movements.map(m => `<tr><td>${fmtDate(m.date)}</td><td>${esc(person(m.from).name)}</td><td>${esc(person(m.to).name)}</td></tr>`).join('') : '<tr><td colspan="3" class="muted">Not routed yet.</td></tr>'}</tbody></table>`;
  } else if (tab === 'cover') {
    body = `<p class="hint" style="margin-top:0">Changes show on the file's cover straight away.</p>
      <div style="display:grid;gap:14px">
        <div class="field"><label for="cv-name">Subject</label><input class="input" id="cv-name" data-cover="name" value="${esc(f.name)}"></div>
        <div class="field"><label for="cv-dept">Department</label><input class="input" id="cv-dept" data-cover="dept" value="${esc(f.cover.dept || '')}" placeholder="e.g., HQS - Administration"><span class="hint">Written on the "Department" line of the cover.</span></div>
        <div class="field"><span class="label">Cover colour</span><div class="swatches" id="cv-sw">${swatches(f.cover.color, 'coverColour')}</div><div class="sw-name">${coverColour(f.cover.color).name}</div></div>
        <div class="field"><label for="cv-h1">Header wording</label><input class="input" id="cv-h1" data-cover="h1" value="${esc(f.cover.h1 || '')}" placeholder="Republic of Kenya"><input class="input" data-cover="h2" value="${esc(f.cover.h2 || '')}" placeholder="Ministry of Health" aria-label="Second header line"><span class="hint">Leave empty to use the usual wording.</span></div>
        <label style="display:flex;gap:10px;align-items:center;font-size:14px"><input type="checkbox" data-change="coverPriority" ${f.priority ? 'checked' : ''}> Mark as priority</label>
      </div>`;
  } else {
    const reqs = S.requests.filter(x => x.fileId === f.id);
    body = `<dl class="kv">
        <dt>File No.</dt><dd class="mono">${esc(f.ref)}</dd><dt>Volume</dt><dd>${esc(f.vol)}</dd><dt>Registry</dt><dd>${regName(f.registry)}</dd>
        <dt>Stage</dt><dd>${STAGES[f.stage].short}</dd><dt>With</dt><dd>${esc(withLabel(f))}</dd><dt>Created by</dt><dd>${esc(person(f.createdBy).name)}</dd>
        <dt>Visible to</dt><dd style="text-transform:capitalize">${esc(f.visibility)}</dd><dt>Size</dt><dd>${fmtSize(fileSizeKB(f))}</dd>
        ${f.cabinet ? `<dt>Location</dt><dd>${esc(f.cabinet)}${f.shelf ? ', ' + esc(f.shelf) : ''}</dd>` : ''}<dt>Updated</dt><dd>${ago(f.updated)}</dd>
      </dl>${f.description ? `<div class="divider"></div><p style="margin:0;font-size:14px" class="muted">${esc(f.description)}</p>` : ''}
      ${reqs.length ? `<div class="divider"></div><h3>File requests</h3>${reqs.map(x => `<div class="note-item" style="cursor:default"><b>${esc(person(x.by).name)}</b> asked for <span class="mono">${esc(x.want)}</span><div class="by">${esc(x.reason)} · <span class="chip ${x.status === 'open' ? 't-amber' : 't-green'}">${x.status === 'open' ? 'Pending' : 'Sent'}</span></div></div>`).join('')}` : ''}`;
  }
  return `<div class="tabs">${tabs.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-act="fileTab" data-k="${k}">${l}</button>`).join('')}</div>${body}`;
}
const swatches = (sel, act) => COVER_COLOURS.map(c => `<button class="sw ${sel === c.id ? 'on' : ''}" style="background:${c.bg}" data-act="${act}" data-v="${c.id}" title="${c.name}" aria-label="${c.name}">${sel === c.id ? ic('check') : ''}</button>`).join('');
function scrollToPage(id, flash) {
  const el = $('#pg-' + id); if (!el) return;
  el.scrollIntoView({ behavior: flash ? 'auto' : 'smooth', block: 'start' });
  if (flash) { el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1500); }
}
let io = null;
function watchPages() {
  if (io) io.disconnect();
  const items = $$('.pg-wrap'); if (!items.length || !('IntersectionObserver' in window)) return;
  io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const id = e.target.id.slice(3); $$('.folio-list a').forEach(a => a.classList.toggle('on', a.dataset.pg === id)); }
  }), { rootMargin: '-35% 0px -60% 0px' });
  items.forEach(i => io.observe(i));
}

/* ---------- Document content & response templates ---------- */
const COAT = 'assets/coat-of-arms.png';
/* Republic of Kenya · Ministry of Health lockup: live text around the crest, so it stays sharp at any size */
const MOH_LOCKUP = `<span class="moh" role="img" aria-label="Republic of Kenya, Ministry of Health"><b>REPUBLIC OF KENYA</b><img src="${COAT}" alt=""><b>MINISTRY OF HEALTH</b></span>`;
const LH = () => `<div class="lh"><img src="${COAT}" alt=""><div class="t">REPUBLIC OF KENYA</div><div class="m">MINISTRY OF HEALTH</div><div class="s">STATE DEPARTMENT FOR MEDICAL SERVICES</div><div class="c">Telegraphic: "MINHEALTH", Nairobi · Tel: +254-20-2717077 · Email: ps@health.go.ke · Afya House, Cathedral Road · P.O. Box 30016-00100, NAIROBI</div></div><hr class="lh-rule">`;
const ORGHEAD = org => `<div class="lh"><div class="m">${esc(org.toUpperCase())}</div><div class="c">P.O. Box 30016 – 00100, Nairobi · info@${esc(org.toLowerCase().replace(/[^a-z]+/g, ''))}.go.ke</div></div><hr class="lh-rule">`;
const REFS = c => `<div class="refs"><span>Ref: ${esc(c.ref)}</span><span>${fmtLong(c.date)}</span></div>`;
const PARAS = c => c.body.map(p => `<p>${esc(p)}</p>`).join('');
const SIG = c => `<div class="sigblock"><div class="line">${c.signed ? esc(c.signer.name.split(' ')[0]) : ''}</div><b>${esc(c.signer.name)}</b><br>${esc(c.signer.title)}${c.signed ? `<div class="stamp">MINISTRY OF HEALTH<br>★ RECEIVED ★<br>${fmtDate(c.date)}<br>STATE DEPT. FOR MEDICAL SERVICES</div>` : ''}</div>`.replace('★ RECEIVED ★', c.outgoing ? '★ OFFICIAL ★' : '★ RECEIVED ★');
function tplHTML(id, c) {
  if (id === 'memo') return `<div class="memo-h"><img src="${COAT}" alt=""><div><b>MINISTRY OF HEALTH</b><span>State Department for Medical Services</span></div><div class="memo-t">MEMO</div></div>
    <table class="memo-grid"><tr><th>TO:</th><td>${esc(c.to)}</td><th>DATE:</th><td>${fmtDay(c.date)}</td></tr><tr><th>FROM:</th><td>${esc(c.signer.name)}${c.signer.title ? ', ' + esc(c.signer.title) : ''}</td><th>REF:</th><td>${esc(c.ref)}</td></tr><tr><th>SUBJECT:</th><td colspan="3"><b>${esc(c.subject)}</b></td></tr></table>${PARAS(c)}${SIG(c)}`;
  if (id === 'circular') return `${LH()}<div class="circ">CIRCULAR No. ${c.circNo || 7}/2026</div>${REFS(c)}<p>To: All Heads of Departments / Directorates</p><h4>${esc(c.subject)}</h4>${PARAS(c)}${SIG(c)}`;
  if (id === 'ack') return `${LH()}${REFS(c)}<p>${esc(c.to)}</p><h4>RE: ACKNOWLEDGEMENT – ${esc(c.subject)}</h4><p>We acknowledge receipt of your letter on the above subject. The matter is receiving attention and you will be advised accordingly.</p>${c.extra ? PARAS(c) : ''}${SIG(c)}`;
  return `${c.org ? ORGHEAD(c.org) : LH()}${REFS(c)}<p>${esc(c.to)}</p><h4>RE: ${esc(c.subject)}</h4>${PARAS(c)}${SIG(c)}`;
}
const INTERNAL = /Directorate|Department|Unit|Management|Resource|Planning|Records|ICT/;
function docCtx(f, d) {
  const p = byName(d.from);
  const internal = d.kind === 'response' || INTERNAL.test(d.from);
  return {
    ref: `${f.ref}/${d.folio}`, date: d.date, to: d.to, subject: d.subject || d.title.toUpperCase(), body: d.body || LOREM,
    signer: p ? { name: p.name, title: p.title } : { name: internal ? 'Head of ' + d.from : 'Authorised Officer', title: 'For: ' + d.from },
    signed: d.signed, org: internal ? '' : d.from, extra: d.kind === 'response' && d.body && d.body !== LOREM, outgoing: d.kind === 'response',
  };
}
function docContent(f, d) {
  if (d.imgs && d.imgs.length) return `<div class="doc-imgs">${d.imgs.map((src, i) => `<img src="${src}" alt="Page ${i + 1} of ${esc(d.title)}" draggable="false">`).join('')}</div>`;
  if (d.kind === 'slip' && typeof slipHTML === 'function') return slipHTML(f, d);
  if (d.kind === 'attachment') return `<div><span class="ext">${esc(d.mime || 'PDF')}</span><h2>${esc(d.title)}</h2><p class="muted">${plural(d.pages, 'page')} · ${fmtSize(d.sizeKB || 200)} · from ${esc(d.from)}<br>Received ${fmtLong(d.date)}</p></div>`;
  if (d.kind === 'response') return tplHTML(d.template || 'letter', docCtx(f, d));
  if (d.kind === 'memo') return tplHTML('memo', docCtx(f, d));
  return tplHTML('letter', docCtx(f, d));
}

/* ---------- Annotation layer: comments (minutes) and sticky notes ---------- */
const handOf = id => HANDS.find(h => h.id === id) || HANDS[0];
const inkOf = id => (INKS.find(i => i.id === id) || INKS[0]).c;
const minuteFs = m => (2.1 * handOf(m.font).scale * m.w / 40).toFixed(3);
const stickyCol = id => (STICKY_COLOURS.find(c => c.id === id) || STICKY_COLOURS[0]).c;
function annoHTML(f, d) {
  const can = canAnnotate(f);
  let h = d.minutes.map(m => minuteHTML(f, d, m, can)).join('') + d.stickies.filter(seesSticky).map(s => stickyHTML(f, d, s)).join('');
  if (ui.sel && ui.sel.d === d.id) { const m = d.minutes.find(x => x.id === ui.sel.id); if (m && can && m.by === meId()) h += toolsHTML(m); }
  return h;
}
function minuteHTML(f, d, m, can) {
  const mov = can && m.by === meId();
  const editing = ui.editing === m.id;
  return `<div class="mn ${mov ? 'movable' : ''} ${ui.sel?.id === m.id ? 'sel' : ''}" data-kind="minute" data-f="${f.id}" data-d="${d.id}" data-id="${m.id}" style="left:${m.x}%;top:${m.y}%;width:${m.w}%;--mnink:${inkOf(m.ink)};font-family:${handOf(m.font).css};font-size:${minuteFs(m)}cqw" ${mov ? 'title="Drag to move · corner to resize · click for ink and hand"' : ''}>
    ${editing ? `<span class="mn-n">${m.n || nextMinuteNo(f, d)}.</span><textarea id="mn-edit" placeholder="Write your comment…" aria-label="Comment text">${esc(m.text)}</textarea>` : `<span class="mn-n">${m.n}.</span>${esc(m.text)}`}
    <div class="mn-sig"><span class="sig">${esc(person(m.by).fullName || person(m.by).name)}</span><span class="mn-role">${esc(PEOPLE[m.by]?.title || '')}</span><span class="mn-dt">${fmtDate(m.at)}</span></div>
    ${mov ? '<span class="rz" aria-hidden="true"></span>' : ''}
  </div>`;
}
function toolsHTML(m) {
  return `<div class="anno-tools" style="left:${m.x}%;top:${m.y}%">
    ${INKS.map(i => `<button class="ink-dot ${m.ink === i.id ? 'on' : ''}" style="background:${i.c}" data-act="mnInk" data-v="${i.id}" title="${i.name} ink" aria-label="${i.name} ink"></button>`).join('')}
    <span class="sep"></span>
    ${HANDS.map(h => `<button class="hand-btn ${m.font === h.id ? 'on' : ''}" style="font-family:${h.css}" data-act="mnFont" data-v="${h.id}" title="${h.name} hand" aria-label="${h.name} hand">Aa</button>`).join('')}
    <span class="sep"></span>
    ${ui.editing === m.id ? `<button class="tool-btn ok" data-act="mnSave" title="Save comment" aria-label="Save comment">${ic('check')}</button><button class="tool-btn" data-act="mnCancel" title="Cancel" aria-label="Cancel">${ic('x')}</button>` : `<button class="tool-btn del" data-act="mnDel" title="Delete comment" aria-label="Delete comment">${ic('trash')}</button>`}
  </div>`;
}
function stickyHTML(f, d, s) {
  const pos = `left:${s.x}%;top:${s.y}%;--sn:${stickyCol(s.color)}`;
  const data = `data-kind="sticky" data-f="${f.id}" data-d="${d.id}" data-id="${s.id}"`;
  if (s.folded) return `<div class="sn folded" style="${pos}" ${data}><button class="sn-tab" data-act="snFold" title="Unfold note from ${esc(person(s.by).name)}" aria-label="Unfold sticky note">${initials(person(s.by).name)}</button></div>`;
  const mov = s.by === meId();
  return `<div class="sn ${mov ? 'movable' : ''}" style="${pos}" ${data}>
    <div class="sn-head"><span class="to">${s.to === 'public' ? 'Everyone' : 'To: ' + esc(person(s.to).name)}</span><button data-act="snFold" title="Fold to see behind it" aria-label="Fold sticky note">${ic('fold')}</button>${canRemoveSticky(s, f) ? `<button data-act="snDel" title="Remove" aria-label="Remove sticky note">${ic('x')}</button>` : ''}</div>
    <div class="sn-text">${esc(s.text)}</div>
    <div class="sn-foot">${esc(person(s.by).name)} · ${fmtDate(s.at)}</div>
  </div>`;
}
function repaintLayer(fid, did) {
  const f = getFile(fid), d = getDoc(f, did), el = $('#anno-' + did);
  if (el && d) el.innerHTML = annoHTML(f, d);
  if (ui.editing) { const t = $('#mn-edit'); if (t && document.activeElement !== t) { t.focus({ preventScroll: true }); t.setSelectionRange(t.value.length, t.value.length); } }
}
const refreshSide = f => { const s = $('#side'); if (s) s.innerHTML = sidePanel(f); };
function selMinute() {
  if (!ui.sel) return {};
  const f = getFile(ui.sel.f), d = getDoc(f, ui.sel.d); return { f, d, m: d?.minutes.find(x => x.id === ui.sel.id) };
}

/* Drag to move, drag the corner to resize */
let drag = null;
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('.mn.movable, .sn.movable');
  if (!el) {
    if (ui.sel && !ui.editing && !e.target.closest('.anno-tools')) { const s = ui.sel; ui.sel = null; repaintLayer(s.f, s.d); }
    return;
  }
  if (e.target.closest('button, textarea')) return;
  const f = getFile(el.dataset.f), d = getDoc(f, el.dataset.d);
  const item = el.dataset.kind === 'minute' ? d.minutes.find(x => x.id === el.dataset.id) : d.stickies.find(x => x.id === el.dataset.id);
  const box = el.parentElement.getBoundingClientRect();
  drag = { el, kind: el.dataset.kind, f: f.id, d: d.id, id: item.id, item, rz: !!e.target.closest('.rz'), sx: e.clientX, sy: e.clientY, ox: item.x, oy: item.y, ow: item.w, lw: box.width, lh: box.height, moved: false };
  el.setPointerCapture?.(e.pointerId); el.classList.add('dragging'); e.preventDefault();
});
document.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = (e.clientX - drag.sx) / drag.lw * 100, dy = (e.clientY - drag.sy) / drag.lh * 100;
  if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 3) drag.moved = true;
  if (!drag.moved) return;
  drag.el.parentElement.querySelector('.anno-tools')?.style.setProperty('display', 'none');
  if (drag.rz) {
    drag.item.w = +clamp(drag.ow + dx, 16, 100 - drag.item.x).toFixed(2);
    drag.el.style.width = drag.item.w + '%'; drag.el.style.fontSize = minuteFs(drag.item) + 'cqw';
  } else {
    const w = drag.el.offsetWidth / drag.lw * 100, h = drag.el.offsetHeight / drag.lh * 100;
    drag.item.x = +clamp(drag.ox + dx, 0, 100 - w).toFixed(2); drag.item.y = +clamp(drag.oy + dy, 0, Math.max(0, 100 - h)).toFixed(2);
    drag.el.style.left = drag.item.x + '%'; drag.el.style.top = drag.item.y + '%';
  }
});
document.addEventListener('pointerup', () => {
  if (!drag) return;
  const g = drag; drag = null; g.el.classList.remove('dragging');
  if (g.moved) save();
  if (g.kind === 'minute') { ui.sel = { f: g.f, d: g.d, id: g.id }; repaintLayer(g.f, g.d); }
});

/* ==========================================================================
   File Movement / My Queue
   ========================================================================== */
function fileRow(f, cols) {
  return `<tr data-href="#/file/${f.id}" data-s="${esc([regName(f.registry), ...liveDocs(f).map(d => d.title + ' ' + (d.from || ''))].join(' '))}">
    <td><div class="fname"><span class="thumb-cover">${coverHTML(f, 2)}</span><div><b>${esc(f.name)} ${f.priority ? `<span class="flag">${ic('flag')}</span>` : ''}</b><small class="mono">${esc(f.ref)}</small></div></div></td>
    ${cols.includes('stage') ? `<td>${stageChip(f.stage)}</td>` : ''}
    ${cols.includes('with') ? `<td>${f.withUser === 'registry' ? 'Registry Officer' : esc(person(f.withUser).name)}${f.delegatedBy ? `<small class="sub">delegated by ${esc(person(f.delegatedBy).name)}</small>` : ''}</td>` : ''}
    ${cols.includes('docs') ? `<td>${liveDocs(f).length} of ${f.docs.length}</td>` : ''}
    ${cols.includes('sent') ? `<td>${esc(person(f.sentBy).name)}</td>` : ''}
    ${cols.includes('since') ? `<td data-d="${f.updated}">${fmtDT(f.updated)}</td>` : ''}
    <td style="text-align:right"><a class="btn btn-light btn-xs" href="#/file/${f.id}">Open</a></td>
  </tr>`;
}
function fileTable(files, cols, emptyText, key) {
  if (!files.length) return `<div class="tbl-wrap"><div class="empty">${ic('checkCircle')}<div>${emptyText}</div></div></div>`;
  const head = { stage: 'Stage', with: 'With', docs: 'Documents', sent: 'Sent by', since: 'Since' };
  const at = c => cols.indexOf(c) + 1;
  const spec = { key: key || 'filetable', search: 'Search files – name, reference, letter, sender or officer…', facets: ['stage', 'with', 'sent'].filter(c => cols.includes(c)).map(c => [at(c), head[c]]), date: cols.includes('since') ? [at('since'), 'Since', 'Until'] : null };
  return tfWrap(spec, `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>File</th>${cols.map(c => `<th>${head[c]}</th>`).join('')}<th></th></tr></thead><tbody>${files.map(f => fileRow(f, cols)).join('')}</tbody></table></div>`);
}
/* My Queue is one page with two tabs: My Queue and File Movement */
function queueHead(which, sub) {
  const QN = { routing: 'File Movement', approvals: 'Pending Approvals', subs: 'My Submissions' };
  return pageHead({ crumbs: [['My Queue', QN[which] ? '#/queue' : ''], ...(QN[which] ? [[QN[which]]] : [])], title: 'My Queue', sub, right: '' }) +
    `<div class="queue-switch seg solid" role="tablist" aria-label="My Queue">${[['queue', '#/queue', 'My Queue', 'listChecks', myQueue().length + notesForMe().length], ['routing', '#/routing', 'File Movement', 'route', 0],
      ['approvals', '#/queue?tab=approvals', 'Pending Approvals', 'checkCircle', (typeof myApprovals === 'function' ? myApprovals().length : 0) + (role() === 'registry' ? S.requests.filter(x => x.status === 'open').length : 0)],
      ['subs', '#/queue?tab=subs', 'My Submissions', 'upload', 0]].map(([k, h, l, i, n]) => `<button role="tab" aria-selected="${which === k}" class="${which === k ? 'on' : ''}" data-href="${h}">${ic(i)} ${l}${n ? ` <span class="n">${n}</span>` : ''}</button>`).join('')}</div>`;
}
/* File Movement: the movement register — one row each time a file leaves the Registry for an officer */
const isRegistryId = id => id === 'registry' || (PEOPLE[id] && PEOPLE[id].role === 'registry');
function movementRows() {
  const rows = [];
  S.files.filter(f => !f.draft).forEach(f => {
    const mv = [...f.movements].sort((a, b) => a.date.localeCompare(b.date));
    mv.forEach((m, i) => {
      if (!isRegistryId(m.from) || isRegistryId(m.to) || (PEOPLE[m.to] && PEOPLE[m.to].role === 'marking')) return;   // whole files go to Action Officers only
      const later = mv.slice(i + 1), cut = later.findIndex(x => isRegistryId(x.from) && !isRegistryId(x.to));
      const span = cut < 0 ? later : later.slice(0, cut);
      const passed = span.find(x => x.from === m.to && !isRegistryId(x.to));
      const ret = span.find(x => isRegistryId(x.to));
      const rm = m.from === 'registry' ? ((REGISTRIES.find(r => r.id === f.registry) || {}).officer || 'john') : m.from;
      rows.push({ f, m, officer: m.to, rm, passed: passed && passed.to, ret: ret && ret.date });
    });
  });
  const me_ = meId(), r = role();
  return rows.filter(x => r === 'registry' || x.officer === me_ || x.passed === me_).sort((a, b) => b.m.date.localeCompare(a.m.date));
}
function viewRouting(q = {}) {
  const reg = 'electronic';   /* the physical register is no longer shown here */
  const rows = movementRows();
  const out = rows.filter(x => !x.ret).length;
  const who = id => { const p = person(id); return `${esc(p.name)}<small class="sub">${esc(p.title || '')}</small>`; };
  const regTabs = role() === 'registry' ? fmTabs('electronic') : '', regTabsOld = `<div class="fm-head"><nav class="set-tabs" aria-label="File movement registers">${[['electronic', 'Electronic File Movement Register', 'route'], ['physical', 'Physical File Movement Register', 'archive']].map(([k, l, i]) => `<a class="set-tab ${reg === k ? 'on' : ''}" href="#/routing${k === 'physical' ? '?stage=physical' : ''}" ${reg === k ? 'aria-current="page"' : ''}>${ic(i)} ${l}</a>`).join('')}</nav>${reg === 'physical' && role() === 'registry' ? `<button class="btn btn-primary" data-act="handOver">${ic('send')} Hand over</button>` : ''}</div>`;
  if (reg === 'physical') return queueHead('routing', 'Physical files, and single documents taken out of them, and where they are. Each handover is acknowledged by the person who receives it, and each return is acknowledged by the Registry Officer.') + regTabs + physicalRegister(ui.phTab || 'open', k => `data-act="phTab" data-k="${k}"`);
  return queueHead('routing', role() === 'registry' ? 'The electronic file movement register: every time a whole file leaves the Registry for an Action Officer, who received it, and when it came back.' : 'Every file the Registry sent you, when you received it, and when it went back.') + regTabs + `
    <section class="panel glass">
      <div class="panel-h"><h2>Electronic file movement register</h2><span class="muted">${plural(rows.length, 'movement')} · ${out} out of the Registry</span></div>
      ${simpleTable(['Date', 'Reference', 'Subject', 'Action Officer', 'RM', 'Receiving Officer', 'Date', 'Returned'], rows.map(x => `<tr data-href="#/file/${x.f.id}">
        <td data-d="${x.m.date}">${fmtDT(x.m.date)}</td><td class="mono"><b>${esc(x.f.ref)}</b></td><td><a href="#/file/${x.f.id}"><b>${esc(x.f.name)}</b></a></td>
        <td data-v="${esc(person(x.officer).name)}">${who(x.officer)}</td><td>${esc(person(x.rm).name)}</td>
        <td>${esc(person(x.officer).name)}${x.passed ? `<small class="sub">Passed to ${esc(person(x.passed).name)}</small>` : ''}</td>
        <td>${fmtDT(x.m.date)}</td>
        <td data-v="${x.ret ? 'Returned' : 'Not returned'}">${x.ret ? `<span class="chip t-green">${ic('check')} ${fmtDT(x.ret)}</span>` : '<span class="chip t-amber">Not returned</span>'}</td></tr>`),
        'No file has left the Registry yet.', { key: 'mvreg', search: 'Search – reference, subject or officer', date: [0, 'Sent from', 'Sent to'], facets: [[3, 'Action Officer'], [7, 'Returned']], paged: true })}
    </section>`;
}
function viewQueue(q) {
  const tab = q.tab === 'landing' ? 'act' : (q.tab || 'act');   /* the Landing Queue has been removed */
  const r = role();
  const reqs = r === 'registry' ? S.requests.filter(x => x.status === 'open') : S.requests.filter(x => x.by === meId());
  const subs = r === 'registry' ? S.files.flatMap(f => f.docs.filter(d => d.uploadedBy === meId() || (f.createdBy === meId() && d.kind !== 'response')).map(d => ({ f, d })))
    : S.files.flatMap(f => f.docs.filter(d => d.kind === 'response' && d.from === me().name).map(d => ({ f, d })));
  const notes = notesForMe();
  const tabs = [['act', r === 'marking' ? 'Letters to Mark' : 'Files to Act On', myQueue().length], ['notes', 'Notes for Me', notes.length], ['approvals', 'Pending Approvals', reqs.filter(x => x.status === 'open').length], ['subs', 'My Submissions', subs.length]];
  let body = '';
  if (tab === 'act' && r === 'marking') body = (typeof lettersToMarkPanel === 'function' && lettersToMarkPanel()) || `<div class="empty">${ic('checkCircle')}<div>No letters waiting for you to mark.</div></div>`;
  else if (tab === 'act') body = `<p class="muted" style="margin:0 0 14px">Files sent to you that are waiting for your ${r === 'marking' ? 'marking' : r === 'action' ? 'action' : 'routing'}.</p>` + fileTable(myQueue(), ['stage', 'with', 'docs', 'sent', 'since'], 'Nothing waiting for you.', 'queue-act');
  if (tab === 'notes') body = notes.length ? `<div class="results">${notes.map(({ f, d, s }) => `<a class="result card" href="#/file/${f.id}/doc/${d.id}" style="border-left:8px solid ${stickyCol(s.color)}"><span class="pg">${ic('sticky')}</span><div><b>${esc(s.text)}</b><small>From ${esc(person(s.by).name)} · Folio ${esc(d.folio)} in ${esc(f.name)} · ${ago(s.at)}</small></div></a>`).join('')}</div>` : '<div class="card empty">No sticky notes addressed to you.</div>';
  if (tab === 'approvals') body = (typeof approvalsTable === 'function' ? approvalsTable() : '') + (reqs.length ? `<h3 class="sub-h">File requests</h3>` : '') + (reqs.length ? `<div class="results">${reqs.map(x => { const f = getFile(x.fileId); return `<div class="result card" style="cursor:default"><span class="pg">${ic('filePlus')}</span><div><b>${esc(person(x.by).name)} requested <span class="mono">${esc(x.want)}</span></b><small>${f ? `For ${esc(f.name)} · ` : ''}${esc(x.reason)} · ${ago(x.at)}</small></div>
      <span style="margin-left:auto">${r === 'registry' && x.status === 'open' ? `<button class="btn btn-primary btn-sm" data-act="approveReq" data-id="${x.id}">${ic('send')} Send file</button>` : `<span class="chip ${x.status === 'open' ? 't-amber' : 't-green'}">${x.status === 'open' ? 'Pending' : 'Sent to you'}</span>`}</span></div>`; }).join('')}</div>` : (typeof approvalsTable === 'function' ? '' : `<div class="card empty">No requests.</div>`));
  if (tab === 'subs') body = subs.length ? `<div class="results">${subs.map(({ f, d }) => `<a class="result card" href="#/file/${f.id}/doc/${d.id}"><span class="pg">${ic('file')}</span><div><b>${esc(d.title)}</b><small>Folio ${esc(d.folio)} in ${esc(f.name)} · ${fmtDT(d.date)}</small></div><span style="margin-left:auto" class="chip ${KIND[d.kind][1]}">${KIND[d.kind][0]}</span></a>`).join('')}</div>` : '<div class="card empty">You have not submitted anything yet.</div>';
  if (['approvals', 'subs'].includes(tab)) return queueHead(tab, { approvals: 'Requests waiting for your approval.', subs: 'What you have uploaded or written, and where it is now.' }[tab]) + `<section class="panel glass">${body}</section>`;
  return queueHead('queue', 'Everything assigned to you.') + `
    <section class="panel glass"><div class="tabs">${tabs.filter(([k]) => k === 'act' || k === 'notes').map(([k, l, n]) => `<button class="${tab === k ? 'on' : ''}" data-href="#/queue?tab=${k}">${l} <span class="n">${n}</span></button>`).join('')}</div>${body}</section>`;
}

/* ==========================================================================
   Registers, movements, bring-ups, access (Registry quick actions)
   ========================================================================== */
const simpleTable = (head, rows, empty, tf) => { if (!rows.length) return `<div class="tbl-wrap"><div class="empty">${ic('checkCircle')}<div>${empty}</div></div></div>`;
  const t = `<div class="tbl-wrap"><table class="tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  return tf ? tfWrap(tf, t) : t; };

/* --------------------------------------------------------------------------
   Table search and filters — the same bar above every table.
   spec: { key, search: placeholder | false, date: [col, 'From label', 'To label'], facets: [[col, 'Label'], …], extra: html }
   Rows are filtered in place (no re-render), so typing keeps its focus.
   A cell can give its filter value in data-v and its date in data-d (ISO);
   a row can add hidden search text in data-s.
   -------------------------------------------------------------------------- */
ui.tf = {};
function tfBar(s) {
  const id = `tf-${s.key}`, st = ui.tf[s.key] || {};
  const dates = s.date ? [['from', s.date[1] || 'From'], ['to', s.date[2] || 'To']].map(([k, l]) => `<div class="tf-f tf-d"><label for="${id}-${k}">${l}</label><input class="input" type="date" id="${id}-${k}" data-tf-${k} value="${esc(st[k] || '')}"></div>`).join('') : '';
  const q = s.search === false ? '' : `<div class="tf-f tf-q"><label for="${id}-q">Search</label><span class="input-icon">${ic('search')}<input class="input" id="${id}-q" data-tf-q value="${esc(st.q || '')}" placeholder="${esc(s.search || 'Search this table')}" autocomplete="off"></span></div>`;
  const fac = (s.facets || []).map(([c, l]) => `<div class="tf-f"><label for="${id}-c${c}">${l}</label><select class="select" id="${id}-c${c}" data-tf-col="${c}"><option value="">All</option></select></div>`).join('');
  const nf = (s.facets || []).length + (s.date ? 1 : 0), act = Object.values(st.fac || {}).filter(Boolean).length + (st.from || st.to ? 1 : 0);
  const tog = nf ? `<button type="button" class="btn btn-light btn-sm tf-toggle" data-act="tfToggle" data-k="${s.key}" aria-expanded="${!!st.open}">${ic('filter')} Filters${act ? ` <span class="count">${act}</span>` : ''}</button>` : '';
  return `<div class="tf${st.open ? ' is-open' : ''}" data-tf="${s.key}"${s.date ? ` data-tf-date="${s.date[0]}"` : ''}${s.paged ? ' data-tf-paged="1"' : ''}><div class="tf-row">${dates}${q}${tog}${fac}${s.extra || ''}</div>
    <div class="tf-meta"><span class="tf-count" aria-live="polite"></span><button class="link-btn tf-clear" data-act="tfClear" data-k="${s.key}" hidden>${ic('x')} Clear filters</button>${s.paged ? `<span class="tf-pager"><label class="sr" for="${id}-ps">Rows per page</label><select class="select" id="${id}-ps" data-tf-ps>${[10, 25, 50].map(n => `<option value="${n}" ${(st.ps || 10) === n ? 'selected' : ''}>${n} / page</option>`).join('')}</select><button type="button" class="btn btn-light btn-icon btn-xs" data-act="tfPage" data-k="${s.key}" data-d="-1" aria-label="Previous page">${ic('chevL')}</button><span class="tf-pg"></span><button type="button" class="btn btn-light btn-icon btn-xs" data-act="tfPage" data-k="${s.key}" data-d="1" aria-label="Next page">${ic('chevR')}</button></span>` : ''}</div></div>`;
}
const tfWrap = (s, table) => `<div class="tf-block">${tfBar(s)}${table}</div>`;
function tfCell(td) {
  if (!td) return '';
  if (td.dataset.v !== undefined) return td.dataset.v;
  const chip = td.querySelector('.chip');
  let t;
  if (chip) t = chip.textContent;
  else { const c = td.cloneNode(true); c.querySelectorAll('.av, small, .sub, button, svg').forEach(x => x.remove()); t = c.textContent; }
  return t.replace(/\s+/g, ' ').trim();
}
function tfRows(block) { return [...block.querySelectorAll('table.tbl > tbody > tr')].filter(r => !r.classList.contains('tf-none')); }
function tfApply(block) {
  const bar = block.querySelector('.tf'); if (!bar) return;
  const st = ui.tf[bar.dataset.tf] || {}, rows = tfRows(block), dc = bar.dataset.tfDate;
  const q = (st.q || '').trim().toLowerCase(), fac = Object.entries(st.fac || {}).filter(([, v]) => v);
  let n = 0;
  rows.forEach(r => {
    const cells = r.children;
    let ok = !q || (r.textContent + ' ' + (r.dataset.s || '')).toLowerCase().includes(q);
    if (ok) ok = fac.every(([c, v]) => tfCell(cells[c]) === v);
    if (ok && dc !== undefined && (st.from || st.to)) { const d = ((cells[dc] && cells[dc].dataset.d) || '').slice(0, 10); ok = !!d && (!st.from || d >= st.from) && (!st.to || d <= st.to); }
    r.hidden = !ok; if (ok) n++;
  });
  const active = !!(q || fac.length || st.from || st.to);
  const body = block.querySelector('table.tbl > tbody');
  let none = body && body.querySelector('.tf-none');
  if (body && !n && rows.length) { if (!none) { none = document.createElement('tr'); none.className = 'tf-none'; none.innerHTML = `<td colspan="${rows[0].children.length}"><div class="empty">${ic('search')}<div>Nothing matches these filters. Try fewer filters or another word.</div></div></td>`; body.appendChild(none); } }
  else if (none) none.remove();
  const word = x => `${x} ${x === 1 ? 'entry' : 'entries'}`;
  if (bar.dataset.tfPaged) {
    const ps = st.ps || 10, pages = Math.max(1, Math.ceil(n / ps)); st.pg = Math.min(Math.max(1, st.pg || 1), pages);
    let k = 0; rows.forEach(r => { if (!r.hidden) { k++; if (k <= (st.pg - 1) * ps || k > st.pg * ps) r.hidden = true; } });
    const a = n ? (st.pg - 1) * ps + 1 : 0, b = Math.min(n, st.pg * ps);
    bar.querySelector('.tf-count').textContent = `Showing ${a}–${b} of ${word(n)}${active ? ` (filtered from ${rows.length})` : ''}`;
    bar.querySelector('.tf-pg').textContent = `${st.pg} / ${pages}`;
    bar.querySelectorAll('[data-act=tfPage]').forEach(btn => { btn.disabled = (+btn.dataset.d < 0 ? st.pg <= 1 : st.pg >= pages); });
  } else
  bar.querySelector('.tf-count').textContent = active ? `${n} of ${word(rows.length)}` : word(rows.length);
  bar.querySelector('.tf-clear').hidden = !active;
}
let tfObs = null;
/* Phone layout: every table becomes stacked cards; each cell carries its column name */
function labelTables() {
  document.querySelectorAll('#app table.tbl').forEach(t => {
    const hs = [...t.querySelectorAll(':scope > thead > tr > th')].map(th => th.textContent.trim());
    if (!hs.length) return;
    t.classList.add('rc');
    t.querySelectorAll(':scope > tbody > tr').forEach(tr => [...tr.children].forEach((td, i) => { if (td.dataset.label === undefined) td.dataset.label = hs[i] || ''; }));
  });
}
function tfInit() {
  if (tfObs) tfObs.disconnect();
  labelTables();
  document.querySelectorAll('.tf-block').forEach(block => {
    const bar = block.querySelector('.tf'); if (!bar) return;
    const st = ui.tf[bar.dataset.tf] || (ui.tf[bar.dataset.tf] = { fac: {} }), rows = tfRows(block);
    bar.querySelectorAll('select[data-tf-col]').forEach(sel => {
      const c = sel.dataset.tfCol, cur = (st.fac || {})[c] || '';
      const vals = [...new Set(rows.map(r => tfCell(r.children[c])).filter(v => v && v !== '—'))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      if (cur && !vals.includes(cur)) vals.unshift(cur);
      const html = `<option value="">All</option>${vals.map(v => `<option ${v === cur ? 'selected' : ''}>${esc(v)}</option>`).join('')}`;
      if (sel.dataset.built !== html) { sel.innerHTML = html; sel.dataset.built = html; }
      sel.value = cur;
    });
    tfApply(block);
  });
  if (tfObs) tfObs.observe(document.body, { childList: true, subtree: true });
}
function tfWatch() {
  if (tfObs) return;
  let queued = false;
  tfObs = new MutationObserver(muts => {
    if (queued || !muts.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches?.('.tf-block, tr, .tbl-wrap, table') || n.querySelector?.('.tf-block, table.tbl'))))) return;
    queued = true; requestAnimationFrame(() => { queued = false; tfInit(); });
  });
  tfObs.observe(document.body, { childList: true, subtree: true });
}
function tfInput(t) {
  const bar = t.closest('.tf'); if (!bar) return false;
  const st = ui.tf[bar.dataset.tf] || (ui.tf[bar.dataset.tf] = { fac: {} });
  if (t.hasAttribute('data-tf-q')) st.q = t.value;
  else if (t.hasAttribute('data-tf-from')) st.from = t.value;
  else if (t.hasAttribute('data-tf-to')) st.to = t.value;
  else if (t.dataset.tfCol !== undefined) (st.fac || (st.fac = {}))[t.dataset.tfCol] = t.value;
  else if (t.hasAttribute('data-tf-ps')) { st.ps = +t.value; st.pg = 1; }
  else return false;
  if (!t.hasAttribute('data-tf-ps')) st.pg = 1;
  tfApply(bar.closest('.tf-block'));
  return true;
}
const fileLink = f => `<a href="#/file/${f.id}"><b>${esc(f.name)}</b></a><small class="sub mono">${esc(f.ref)}</small>`;
function viewInward() {
  const rows = S.files.flatMap(f => f.docs.filter(d => d.kind !== 'response').map(d => ({ f, d }))).sort((a, b) => b.d.date.localeCompare(a.d.date));
  return pageHead({ crumbs: [['Inward Register']], title: 'Inward Mail Register', sub: 'A report of every document filed through Upload — Single, Bulk and Email. To add an entry, upload the document and fill in its details.', right: `<button class="btn btn-white" data-act="regExcel" data-k="inward">${ic('download')} Download Excel</button><a class="btn btn-glass" style="color:#fff" href="#/senders">${ic('users')} Mail Senders</a>${role() === 'registry' ? `<a class="btn btn-white" href="#/upload">${ic('upload')} Upload document</a>` : ''}` }) +
    `<section class="panel glass">${simpleTable(['No.', 'Received', 'From', 'Subject', 'File', 'Folio', 'Status'], [...(S.letters || []).filter(l => !l.fileId).map(l => `<tr data-href="${letterOpen(l)}"><td class="mono">${letterNo(l)}</td><td data-d="${l.received}">${fmtDay(l.received)}</td><td>${esc(l.from)}</td><td>${esc(l.title)}</td><td><span class="muted">Not filed yet</span></td><td class="mono">—</td><td><span class="chip ${LETTER_STAGE[l.stage][1]}">${LETTER_STAGE[l.stage][0]}</span></td></tr>`), ...rows.map(({ f, d }, i) => `<tr data-href="#/file/${f.id}/doc/${d.id}"><td class="mono">IN/26/${String(d.serial || rows.length - i).padStart(3, '0')}</td><td data-d="${d.date}">${fmtDay(d.date)}</td><td>${esc(d.from)}</td><td>${esc(d.title)}</td><td>${fileLink(f)}</td><td class="mono">${esc(d.folio)}</td><td><span class="chip t-green">Filed</span></td></tr>`)], 'No mail registered.', { key: 'inward', search: 'Received from, subject or reference', date: [1, 'Received from', 'Received to'], facets: [[2, 'From'], [4, 'File'], [6, 'Status']] })}</section>`;
}
function viewOutward() {
  const rows = S.files.flatMap(f => f.docs.filter(d => d.kind === 'response').map(d => ({ f, d }))).sort((a, b) => b.d.date.localeCompare(a.d.date));
  return pageHead({ crumbs: [['Outward Register']], title: 'Outward Mail Register', sub: 'Every letter sent outside the Ministry. Only the HR Registry sends letters outside: use Send outside on an HR Registry file.', right: `<button class="btn btn-white" data-act="regExcel" data-k="outward">${ic('download')} Download Excel</button><a class="btn btn-white" href="#/senders">${ic('users')} Mail Senders</a>` }) +
    `<section class="panel glass">${simpleTable(['Date', 'To', 'Subject', 'Written by', 'File', 'Folio', 'Dispatch'], rows.map(({ f, d }) => `<tr><td data-d="${d.date}">${fmtDay(d.date)}</td><td>${esc(d.to)}</td><td><a href="#/file/${f.id}/doc/${d.id}">${esc(d.title)}</a></td><td>${esc(d.from)}</td><td>${fileLink(f)}</td><td class="mono">${esc(d.folio)}</td><td data-v="${S.dispatch[d.id] ? 'Sent' : 'Waiting'}">${S.dispatch[d.id] ? (x => `<span class="chip t-green">${ic('check')} Sent ${fmtDay(typeof x === 'string' ? x : x.at)}</span>${typeof x === 'object' && x.to ? `<small class="sub">${esc(x.how)} to ${esc(x.to)}${x.remarks ? ' · ' + esc(x.remarks) : ''}</small>` : ''}`)(S.dispatch[d.id]) : role() === 'registry' ? `<button class="btn btn-primary btn-xs" data-act="sendOutside" data-f="${f.id}" data-d="${d.id}">${ic('send')} Send outside</button>` : '<span class="chip t-amber">Waiting</span>'}</td></tr>`), 'Nothing to dispatch.', { key: 'outward', search: 'Sent to, subject or reference', date: [0, 'Sent from', 'Sent to'], facets: [[1, 'To'], [3, 'Written by'], [4, 'File'], [6, 'Dispatch']] })}</section>`;
}
function viewMovements() {
  const files = S.files.filter(involved);
  const rows = files.filter(f => !ui.mvFile || f.id === ui.mvFile).flatMap(f => f.movements.map(m => ({ f, m }))).sort((a, b) => b.m.date.localeCompare(a.m.date));
  return pageHead({ crumbs: [['Movement Sheets']], title: 'Movement Sheets', sub: 'Every move written on the movement sheets.', right: `<label class="lbl-select">${ic('folder')}<select data-change="mvFile" aria-label="File"><option value="">All files</option>${files.map(f => `<option value="${f.id}" ${ui.mvFile === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}</select></label>` }) +
    `<section class="panel glass">${simpleTable(['Date', 'File', 'From', 'Officer to see', "Officer's initials"], rows.map(({ f, m }) => `<tr data-href="#/file/${f.id}"><td data-d="${m.date}">${fmtDT(m.date)}</td><td>${fileLink(f)}</td><td>${esc(person(m.from).name)}</td><td>${m.to === 'registry' ? 'Registry' : `${avatar(m.to)} ${esc(person(m.to).name)}`}</td><td style="font-family:var(--hand);font-size:18px">${m.to === 'registry' ? '' : initials(person(m.to).name)}</td></tr>`), 'No movements yet.', { key: 'movements', search: 'Search movements – file, reference or officer', date: [0, 'Moved from', 'Moved to'], facets: [[1, 'File'], [2, 'From'], [3, 'Officer to see']] })}</section>`;
}
function viewBringup() {
  const list = myBringups().sort((a, b) => a.done - b.done || a.date.localeCompare(b.date));
  const end = new Date(); end.setHours(23, 59, 59);
  const when = iso => { const d = -daysSince(iso); return d > 0 ? `in ${plural(Math.ceil(d), 'day')}` : d > -1 ? 'today' : ago(iso); };
  return pageHead({ crumbs: [['Bring-up Diary']], title: 'Bring-up Diary', sub: 'Files that need to come back to an officer on a date.', right: role() === 'registry' ? `<button class="btn btn-white" data-act="addBringup">${ic('plus')} Add bring-up</button>` : '' }) +
    `<section class="panel glass">${simpleTable(['Due', 'File', 'Note', 'For', 'Set by', 'Status', ''], list.map(b => { const f = getFile(b.fileId); const due = new Date(b.date) <= end; return `<tr><td data-d="${b.date}" data-v="${fmtDay(b.date)}"><b>${fmtDay(b.date)}</b><small class="sub">${when(b.date)}</small></td><td>${fileLink(f)}</td><td>${esc(b.note)}</td><td>${esc(person(b.for).name)}</td><td>${esc(person(b.by).name)}</td><td>${b.done ? '<span class="chip t-green">Done</span>' : due ? '<span class="chip t-red">Due</span>' : '<span class="chip t-blue">Upcoming</span>'}</td><td>${!b.done && (role() === 'registry' || b.for === meId()) ? `<button class="btn btn-light btn-xs" data-act="bringupDone" data-id="${b.id}">${ic('check')} Done</button>` : ''}</td></tr>`; }), 'No bring-ups.', { key: 'bringup', search: 'Search bring-ups – file, note or officer', date: [0, 'Due from', 'Due to'], facets: [[1, 'File'], [3, 'For'], [4, 'Set by'], [5, 'Status']] })}</section>`;
}
/* Service charter: access requests are answered within two working days */
const CHARTER_DAYS = 2;
function addWorkingDays(iso, n) { const d = new Date(iso); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d.toISOString(); }
function charterChip(a) {
  const due = addWorkingDays(a.at, CHARTER_DAYS);
  if (a.status !== 'open') return `<span class="muted">Answered</span>`;
  const late = new Date(due) < new Date();
  return `<span class="chip ${late ? 't-red' : 't-teal'}">${late ? 'Overdue' : 'Due'} ${fmtDay(due)}</span>`;
}
function viewAccess() {
  const canDecide = ['registry', 'marking'].includes(role());
  const list = canDecide ? S.access : S.access.filter(a => a.by === meId());
  return pageHead({ crumbs: [['Access Requests']], title: 'Access Requests', sub: `Read-only access to a file, with an expiry date. Service charter: every request is answered within ${CHARTER_DAYS} working days.`, right: `<button class="btn btn-white" data-act="requestAccess">${ic('lock')} Request access</button>` }) +
    `<section class="panel glass">${simpleTable(['Officer', 'File', 'Reason', 'Duration', 'Requested', 'Answer by (service charter)', 'Status', ''], list.map(a => { const f = getFile(a.fileId); return `<tr><td><div class="fname">${avatar(a.by)}<div><b>${esc(person(a.by).name)}</b><small>${esc(PEOPLE[a.by]?.dept || '')}</small></div></div></td><td>${fileLink(f)}</td><td>${esc(a.reason)}</td><td>${plural(a.days, 'day')}</td><td data-d="${a.at}">${ago(a.at)}</td><td data-d="${addWorkingDays(a.at, CHARTER_DAYS)}">${charterChip(a)}</td><td data-v="${{ open: 'Pending', approved: 'Approved', declined: 'Declined' }[a.status] || a.status}">${a.status === 'open' ? '<span class="chip t-amber">Pending</span>' : a.status === 'approved' ? `<span class="chip t-green">Until ${fmtDay(a.expires)}</span>` : '<span class="chip t-red">Declined</span>'}</td><td style="white-space:nowrap">${canDecide && a.status === 'open' ? `<button class="btn btn-primary btn-xs" data-act="accessDecide" data-id="${a.id}" data-v="approved">Approve</button> <button class="btn btn-light btn-xs" data-act="accessDecide" data-id="${a.id}" data-v="declined">Decline</button>` : ''}</td></tr>`; }), 'No access requests.', { key: 'access', search: 'Search requests – officer, file or reason', date: [4, 'Requested from', 'Requested to'], facets: [[0, 'Officer'], [1, 'File'], [5, 'Status']] })}</section>`;
}

/* ==========================================================================
   Mail Senders: the names offered under "Received From" (live MailSenders)
   ========================================================================== */
const SENDER_AS = { sender: 'Sender', recipient: 'Recipient', both: 'Sender & recipient' };
function senderUses(name) { const n = name.toLowerCase(); return S.files.flatMap(f => f.docs).filter(d => (d.from || '').toLowerCase() === n || (d.kind === 'response' && (d.to || '').toLowerCase().startsWith(n))).length + Object.values(S.dispatch).filter(x => x && x.to && x.to.toLowerCase() === n).length; }
function viewSenders() {
  const M = ui.senders;
  const list = S.senders.filter(x => M.off || x.on).sort((a, b) => a.name.localeCompare(b.name));
  const reg = role() === 'registry';
  return pageHead({ crumbs: [['Inward Mail Register', '#/inward'], ['Mail Senders']], title: 'Mail Senders', sub: 'The names offered under Received From in the Inward Mail Register, and under Send to when letters are sent outside.' }) + `
    ${reg ? `<section class="panel glass add-row"><label class="sr" for="ms-new">Name of the person or office</label><input class="input" id="ms-new" placeholder="Name of the person or office"><button class="btn btn-primary" data-act="senderAdd">${ic('plus')} Add a sender</button></section>` : ''}
    <section class="panel glass">${simpleTable(['Name', 'Used as', 'Register entries', 'Status', ''], list.map(x => `<tr class="${x.on ? '' : 'is-off'}">
      <td>${M.edit === x.id ? `<div class="inline-edit"><input class="input" id="ms-edit" value="${esc(x.name)}" aria-label="Rename"><button class="btn btn-primary btn-xs" data-act="senderSave" data-id="${x.id}">Save</button><button class="btn btn-light btn-xs" data-act="senderEdit" data-id="">Cancel</button></div>` : `<b>${esc(x.name)}</b>`}</td>
      <td>${SENDER_AS[x.as]}</td><td>${senderUses(x.name)}</td><td><span class="chip ${x.on ? 't-green' : 't-neutral'}">${x.on ? 'In use' : 'Switched off'}</span></td>
      <td>${reg && M.edit !== x.id ? `<div class="row-btns"><button class="btn btn-light btn-xs" data-act="senderEdit" data-id="${x.id}">${ic('pen')} Edit</button><button class="btn btn-light btn-xs" data-act="senderToggle" data-id="${x.id}">${x.on ? 'Switch off' : 'Switch on'}</button></div>` : ''}</td></tr>`), 'No names found.', { key: 'senders', search: 'Find a name', facets: [[1, 'Used as'], [3, 'Status']], extra: `<label class="check-inline tf-check"><input type="checkbox" data-change="sendersOff" ${M.off ? 'checked' : ''}> Show switched-off names</label>` })}</section>`;
}
/* ==========================================================================
   File grid: what was marked on a file, step by step (live MarkGridPage)
   ========================================================================== */
function gridRows(f) {
  const docs = [...liveDocs(f)].sort(byFolio);
  const near = date => docs.filter(d => d.date <= date).pop() || docs[0];
  return f.movements.map((m, i) => { const d = near(m.date); const ack = f.movements[i + 1] && f.movements[i + 1].from === m.to;
    return { date: m.date, folio: d ? d.folio : '—', doc: d ? d.title : '—', step: i + 1, to: m.to === 'registry' ? 'Registry' : person(m.to).name, initials: m.to === 'registry' ? '—' : initials(person(m.to).name), ack: ack || f.stage === 'filed' ? 'Yes' : '—' }; });
}
function viewGrid(q) {
  const f = getFile(q.file || q.id) || S.files.find(x => !x.draft && x.movements.length);
  const rows = gridRows(f);
  return pageHead({ crumbs: [FILES_CRUMB(), [f.name, `#/file/${f.id}`], ['File grid']], title: 'File grid', sub: `${esc(f.name)} · ${esc(f.ref)}`, back: [`Back to ${f.name}`, `#/file/${f.id}`], right: `<button class="btn btn-white" data-act="gridExcel" data-id="${f.id}">${ic('download')} Download Excel</button>` }) + `
    <section class="panel glass dense">${simpleTable(['Date', 'Folio', 'Document', 'Step', 'Officer to see', 'Initials', 'Acknowledged'], rows.map(r => `<tr><td data-d="${r.date}">${fmtDT(r.date)}</td><td class="mono">${esc(r.folio)}</td><td>${esc(r.doc)}</td><td>${r.step}</td><td>${esc(r.to)}</td><td class="mono">${esc(r.initials)}</td><td>${r.ack === 'Yes' ? `<span class="chip t-green">${ic('check')} Yes</span>` : '—'}</td></tr>`), 'Nothing has been marked on this file yet.', { key: 'grid-' + f.id, search: 'Search – folio, document or officer', date: [0, 'Marked from', 'Marked to'], facets: [[1, 'Folio'], [4, 'Officer to see'], [6, 'Acknowledged']] })}</section>`;
}

/* ==========================================================================
   Physical Files (File Movement Register) — live wording
   ========================================================================== */
const HO_STATUS = { SENT: ['On its way – waiting for receipt', 't-amber'], RECEIVED: ['Received – with the holder', 't-blue'], RETURNED: ['Returned, to acknowledge', 't-violet'], CLOSED: ['Back in records', 't-neutral'], DISPUTED: ['Receiver says they don\'t have it', 't-red'] };
const hoWith = h => h.toKind === 'room' ? esc(h.room) : `${avatar(h.to)} ${esc(person(h.to).name)}`;
/* Physical Files: one page with File location and File Census tabs */
/* File Movement Register: the electronic and the physical register side by side */
const fmTabs = cur => `<div class="fm-head"><nav class="set-tabs" aria-label="File movement registers">${[['electronic', '#/routing', 'Electronic File Movement', 'route'], ['physical', '#/physical', 'Physical File Movement', 'archive']].map(([k, h, l, i]) => `<a class="set-tab ${cur === k ? 'on' : ''}" href="${h}" ${cur === k ? 'aria-current="page"' : ''}>${ic(i)} ${l}</a>`).join('')}</nav></div>`;
function physHead(which, sub, right = '') {
  return pageHead({ crumbs: [['Physical File Register', which === 'census' ? '#/physical' : ''], ...(which === 'census' ? [['File Census']] : [])], title: which === 'census' ? 'File Census' : 'Physical File Register', sub, right }) + (role() === 'registry' && !(typeof isHrHead === 'function' && isHrHead()) && which !== 'census' ? fmTabs('physical') : '') +
    `<div class="queue-switch seg solid" role="tablist" aria-label="Physical Files">${[['location', '#/physical', 'File location', 'archive'], ['census', '#/census', 'File Census', 'checkCircle']].map(([k, h, l, i]) => `<button role="tab" aria-selected="${which === k}" class="${which === k ? 'on' : ''}" data-href="${h}">${ic(i)} ${l}</button>`).join('')}</div>`;
}
function physicalRegister(tab, tabAttr) {
  const mine = role() === 'registry' && !(typeof isHrHead === 'function' && isHrHead()) ? () => true : h => h.to === meId() || h.by === meId();
  const tabs = [['open', 'Open', x => x.status !== 'CLOSED'], ['SENT', 'Waiting for receipt', x => x.status === 'SENT' || x.status === 'DISPUTED'], ['RECEIVED', 'With holders', x => x.status === 'RECEIVED'], ['RETURNED', 'Returned, to acknowledge', x => x.status === 'RETURNED'], ['CLOSED', 'Closed', x => x.status === 'CLOSED']];
  const pick = tabs.find(t => t[0] === tab) || tabs[0];
  const all = S.handovers.filter(mine), list = all.filter(pick[2]).sort((a, b) => b.sent.localeCompare(a.sent));
  const canTake = h => h.to === meId() || (role() === 'registry' && h.toKind === 'room' && !(typeof isHrHead === 'function' && isHrHead()));
  const act = h => h.status === 'SENT' && canTake(h) ? `<button class="btn btn-primary btn-xs" data-act="hoReceive" data-id="${h.id}">${ic('check')} Acknowledge receipt</button>`
    : h.status === 'SENT' ? `<span class="muted" style="font-size:13px">Waiting for ${h.toKind === 'room' ? esc(h.room) : esc(person(h.to).fullName || person(h.to).name)} to confirm</span>`
    : h.status === 'RECEIVED' && canTake(h) ? `<button class="btn btn-light btn-xs" data-act="hoReturn" data-id="${h.id}">${ic('undo')} Return to records</button>`
    : h.status === 'RETURNED' && role() === 'registry' ? `<button class="btn btn-primary btn-xs" data-act="hoAckReturn" data-id="${h.id}">${ic('checkCircle')} Acknowledge return</button>` : '';
  return `<section class="panel glass dense"><div class="tabs">${tabs.map(([k, l, fn]) => `<button class="${pick[0] === k ? 'on' : ''}" ${tabAttr(k)}>${l} <span class="n">${all.filter(fn).length}</span></button>`).join('')}</div>
    ${simpleTable(['Physical file', 'Electronic copy', 'Moving', 'Document', 'Status', 'With', 'Sent', 'Returned'], list.map(h => { const f = getFile(h.fileId); const d = h.docId && getDoc(f, h.docId); const st = STAGES[f.stage] || STAGES.registry;
      return `<tr><td>${fileLink(f)}<small class="sub">${esc(f.room || f.location || '')}</small></td><td data-v="${esc(st.short)}"><span class="chip t-${st.tone}">${esc(st.short)}</span></td><td>${h.what === 'file' ? 'Whole file' : 'Single document'}</td><td>${d ? `Folio ${esc(d.folio)} · ${esc(d.title)}` : '<span class="muted">All documents in the file</span>'}</td>
        <td><span class="chip ${HO_STATUS[h.status][1]}">${HO_STATUS[h.status][0]}</span>${h.received ? `<small class="sub">Received ${fmtDT(h.received)}</small>` : ''}${h.closed ? `<small class="sub">Acknowledged ${fmtDT(h.closed)}</small>` : ''}${act(h) ? `<div style="margin-top:8px">${act(h)}</div>` : ''}</td>
        <td><div class="fname">${hoWith(h)}</div>${h.purpose ? `<small class="sub">${esc(h.purpose)}</small>` : ''}</td><td data-d="${h.sent}">${fmtDT(h.sent)}</td><td>${h.returned ? fmtDT(h.returned) : '—'}</td></tr>`; }), 'Nothing here.', { key: 'physical', search: 'Search – file, reference, document or holder', date: [5, 'Sent from', 'Sent to'], facets: [[0, 'Physical file'], [1, 'Moving'], [3, 'Status'], [4, 'With']] })}
    </section>`;
}
function viewPhysical(q) {
  return physHead('location', 'Where every physical file, and any single document taken out of it, is now. Each handover is acknowledged by the person who receives it, and each return is acknowledged by the Registry Officer.', `<button class="btn btn-white" data-act="handOver">${ic('send')} Hand over</button>`) +
    physicalRegister(q.tab || 'open', k => `data-href="#/physical?tab=${k}"`);
}
function handOverModal() {
  const o = ui.ho; const f = getFile(o.fileId);
  modal(`${mHead('send', 'Hand over a paper file', 'The person who receives it confirms the handover. The file stays on the register until it comes back.')}
    <div class="modal-b">
      <div class="field"><label for="ho-file">Physical file <span class="req">*</span></label><select class="select" id="ho-file" data-change="hoFile"><option value="">Select a file…</option>${S.files.filter(x => !x.draft && x.state !== 'Disposed').map(x => `<option value="${x.id}" ${x.id === o.fileId ? 'selected' : ''}>${esc(x.ref)} — ${esc(x.name)}</option>`).join('')}</select></div>
      <fieldset class="field radios"><legend class="label">What is being handed over</legend>
        <label><input type="radio" name="ho-what" value="file" data-change="hoWhat" ${o.what === 'file' ? 'checked' : ''}> Whole file, with all its documents</label>
        <label><input type="radio" name="ho-what" value="document" data-change="hoWhat" ${o.what === 'document' ? 'checked' : ''}> A single document</label></fieldset>
      ${o.what === 'document' ? `<div class="field"><label for="ho-doc">Document <span class="req">*</span></label><select class="select" id="ho-doc" data-change="hoDoc" ${f ? '' : 'disabled'}><option value="">${f ? 'Select a document in this file…' : 'Choose the file first'}</option>${f ? f.docs.map(d => `<option value="${d.id}" ${o.docId === d.id ? 'selected' : ''}>Folio ${esc(d.folio)} – ${esc(d.title)}</option>`).join('') : ''}</select></div>` : ''}
      <fieldset class="field radios"><legend class="label">Hand over to <span class="req">*</span></legend>
        <label><input type="radio" name="ho-to" value="officer" data-change="hoToKind" ${o.toKind === 'officer' ? 'checked' : ''}> An officer</label>
        <label><input type="radio" name="ho-to" value="room" data-change="hoToKind" ${o.toKind === 'room' ? 'checked' : ''}> A room or office</label></fieldset>
      ${o.toKind === 'officer' ? `<div class="field"><label for="ho-off" class="sr">Officer</label><select class="select" id="ho-off" data-change="hoTo"><option value="">Select an officer…</option>${peopleOpts(p => p.id !== meId(), o.to)}</select></div>`
        : `<div class="field"><label for="ho-room">Room or office</label><input class="input" id="ho-room" data-ho="room" value="${esc(o.room)}"></div>`}
      <div class="field"><label for="ho-purpose">Purpose</label><input class="input" id="ho-purpose" data-ho="purpose" value="${esc(o.purpose)}"></div>
      ${o.err ? `<p class="form-err" role="alert">${esc(o.err)}</p>` : ''}
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Close</button><button class="btn btn-primary" data-act="hoSave">${ic('send')} Hand over</button></div>`, '', '#ho-file');
}
function rackModal(h) {
  const f = getFile(h.fileId);
  modal(`${mHead('checkCircle', 'Confirm the file is back', `${esc(f.name)} is back with the Registry.`)}
    <div class="modal-b"><div class="field"><label for="rk">Rack or shelf where the file is kept (optional):</label><input class="input" id="rk" value="${esc(f.location)}"></div></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="hoAckSave" data-id="${h.id}">${ic('check')} Acknowledge return</button></div>`, '', '#rk');
}

/* ==========================================================================
   Files & Records: open, close, dispose — each approved by the Director of Records first (a new volume needs no approval)
   ========================================================================== */
const REC_TYPES = { OPEN: ['Open a new file', 'File opening'], CLOSE: ['Close a file', 'File closing'], DISPOSE: ['Dispose of a closed file', 'File disposal'] };
/* Only two reasons to open a file: the subject has no file yet, or the file has gone past the folio limit (a new volume, no approval). A file is closed when its matter is concluded, it is full, or another file supersedes it. */
const REC_REASONS = { get OPEN() { return [OPEN_NEW, OPEN_FULL()]; }, get CLOSE() { return ['Matter concluded', CLOSE_FULL(), SUPERSEDED]; }, DISPOSE: ['Retention period has ended', 'Duplicate of another file', 'Transferred to the National Archives'] };
const REC_STATUS = { 'Awaiting approval': 't-amber', Completed: 't-green', Approved: 't-green', Rejected: 't-red', Cancelled: 't-neutral', 'Could not be applied': 't-red' };
/* Folios per volume: when a volume reaches this, it is full and a new volume is opened */
const maxFolios = () => S.maxFolios || 200;
const isFull = f => liveDocs(f).length >= maxFolios();
const ARCHIVES = 'Transferred to the National Archives';
const DIRECTOR_RECORDS = 'Director, Records Management';
const LC_TABS = [['requests', 'Requests', 'send'], ['files', 'Files', 'folders'], ['disposal', 'Due for disposal', 'trash'], ['registers', 'Registers', 'book']];
/* The registers on the Files & Records page: each one a list of rows for the chosen year */
const LC_REGS = { open: 'File opening register', close: 'File closing register', dispose: 'File disposal register', inward: 'Inward mail register', outward: 'Outward mail register' };
function lcRegister(kind, year) {
  const inYear = d => d && new Date(d).getFullYear() === +year;
  const approved = t => S.recReqs.filter(x => x.type === t && x.status === 'Approved' && inYear(x.decision));
  const docs = S.files.flatMap(f => f.docs.map(d => ({ f, d }))).filter(({ d }) => d.status !== 'landing' && inYear(d.date)).sort((a, b) => a.d.date.localeCompare(b.d.date));
  if (kind === 'open') return { head: ['No.', 'Date opened', 'Reference', 'Subject', 'Registry', 'Opened by'],
    rows: S.files.filter(f => !f.draft && inYear(f.created)).sort((a, b) => a.created.localeCompare(b.created)).map((f, i) => [i + 1, fmtDay(f.created), f.ref, f.name, regName(f.registry), person(f.createdBy).name]) };
  const by = x => x.decidedBy === 'dor' ? DIRECTOR_RECORDS : person(x.decidedBy).name;
  if (kind === 'close') return { head: ['No.', 'Date closed', 'Reference', 'Subject', 'Reason', 'Approved by'],
    rows: approved('CLOSE').map((x, i) => { const f = getFile(x.fileId) || {}; return [i + 1, fmtDay(x.decision), f.ref || (x.series ? x.series + '/…' : '—'), f.name || x.subject || '—', x.reason, by(x)]; }) };
  if (kind === 'dispose') return { head: ['No.', 'Date disposed', 'Reference', 'Subject', 'Reason', 'Carton box', 'Certificate', 'Approved by'],
    rows: S.recReqs.filter(x => x.type === 'DISPOSE' && ['Approved', 'Completed'].includes(x.status) && inYear(x.decision)).map((x, i) => { const f = getFile(x.fileId) || {}; return [i + 1, fmtDay(x.decision), f.ref || (x.series ? x.series + '/…' : '—'), f.name || x.subject || '—', x.reason, x.box || '—', x.cert ? x.cert.name : 'Awaiting', by(x)]; }) };
  const list = docs.filter(({ d }) => kind === 'inward' ? d.kind !== 'response' : d.kind === 'response');
  return { head: ['No.', 'Date', kind === 'inward' ? 'From' : 'To', 'Subject', 'File', 'Folio'],
    rows: list.map(({ f, d }, i) => [`${kind === 'inward' ? 'IN' : 'OUT'}/${year}/${String(i + 1).padStart(3, '0')}`, fmtDay(d.date), (kind === 'inward' ? d.from : d.to) || '—', d.title, f.ref, d.folio]) };
}
const lcYears = () => [...new Set([new Date().getFullYear(), ...S.files.flatMap(f => [f.created, ...f.docs.map(d => d.date)]).filter(Boolean).map(d => new Date(d).getFullYear())])].sort((a, b) => b - a);
/* Mail and file-lifecycle figures for a year — shown on the Reports Dashboard */
function lcStats() {
  const R = ui.rec; R.year = R.year || new Date().getFullYear();
    const inYear = d => d && new Date(d).getFullYear() === +R.year;
    const docs = S.files.flatMap(f => f.docs).filter(d => inYear(d.date));
    const inward = docs.filter(d => d.kind !== 'response'), outward = docs.filter(d => d.kind === 'response');
    const internal = inward.filter(d => INTERNAL.test(d.from)).length;
    const end = new Date(); end.setHours(0, 0, 0, 0);
    const done = t => S.recReqs.filter(x => x.type === t && ['Approved', 'Completed'].includes(x.status) && inYear(x.decision)).length;
    const stat = (l, v, i, tone) => `<div class="lc-stat card"><span class="lc-ic ${tone}">${ic(i)}</span><span class="l">${l}</span><b>${v}</b></div>`;
    const months = [...Array(12)].map((_, m) => [new Date(R.year, m, 1).toLocaleDateString('en-GB', { month: 'long' }), m]);
    const byMonth = list => months.map(([l, m]) => [l, list.filter(d => new Date(d.date).getMonth() === m).length]).filter(([, v]) => v);
    const bars = (t, data) => { const max = Math.max(1, ...data.map(x => x[1])); return `<section class="set-panel glass lc-card lc-month"><h3>${t}</h3>${data.length ? data.map(([l, v]) => `<div class="lc-bar"><span>${l}</span><i style="--w:${(v / max) * 100}%"></i><b>${v}</b></div>`).join('') : '<p class="muted">No entries.</p>'}</section>`; };
    return `      <h3 class="lc-h">Mail</h3><div class="lc-stats">${stat('Inward mail', inward.length, 'inboxIn', 't-teal')}${stat('Internal', internal, 'building', 't-teal')}${stat('External', inward.length - internal, 'mail', 't-teal')}${stat('Inward uploaded to EDMS', inward.length, 'upload', 't-teal')}${stat('Outward mail', outward.length, 'send', 't-sky')}${stat('Outward uploaded to EDMS', outward.length, 'upload', 't-sky')}</div>
      <h3 class="lc-h">Files</h3>${(() => {
        const yr = [['Files opened', done('OPEN'), '#/records?tab=registers'], ['Files closed', done('CLOSE'), '#/records?tab=registers'], ['Files disposed', done('DISPOSE'), '#/records?tab=registers']];
        const now = [['Open files', S.files.filter(f => !f.draft && f.state === 'Open').length, '#/records?tab=files'], ['Closed files', S.files.filter(f => !f.draft && f.state === 'Closed').length, '#/records?tab=files'],
          ...LIFE.map(L => [`${L} files`, S.files.filter(f => !f.draft && f.state !== 'Disposed' && activity(f) === L).length, '#/files']),
          ['Awaiting approval', S.recReqs.filter(x => x.status === 'Awaiting approval').length, '#/records?tab=requests'], ['Bring-ups overdue', S.bringups.filter(b => !b.done && new Date(b.date) < end).length, '#/bringup']];
        const max = Math.max(1, ...yr.map(x => x[1]), ...now.map(x => x[1]));
        const chart = (label, rows) => `<div class="hbars lc-fbars" role="table" aria-label="${label}">${rows.map(([l, n, h]) => `<a class="hbar" role="row" href="${h}" title="${l}: ${plural(n, 'file')}"><span class="hb-l" role="cell">${l}</span><span class="hb-track" role="cell"><span class="hb-fill" style="width:${n ? Math.max(4, n / max * 100) : 0}%"></span></span><span class="hb-n" role="cell">${n}</span></a>`).join('')}</div>`;
        return `<div class="lc-two"><section class="set-panel glass lc-card lc-month"><h3>In ${R.year}</h3>${chart('Files opened, closed and disposed in ' + R.year, yr)}</section>
          <section class="set-panel glass lc-card lc-month"><h3>Right now</h3>${chart('Files right now', now)}</section></div>`; })()}
      <div class="lc-two">${bars('Inward mail by month', byMonth(inward))}${bars('Outward mail by month', byMonth(outward))}</div>`;
}
/* Closed File Register: every closed file, why it was closed and where it is now. Closed is not dormant – the stage shows how much it is still used. */
function viewClosedRegister() {
  const closed = S.files.filter(f => !f.draft && f.state === 'Closed');
  const req = f => S.recReqs.filter(x => x.type === 'CLOSE' && x.fileId === f.id && x.status === 'Approved').pop();
  const rows = closed.map(f => { const q = req(f), when = f.closedAt || q?.decision, sup = getFile(f.supersededBy || q?.supersededBy); return { f, q, when, sup, why: f.closeReason || q?.reason || '—' }; }).sort((a, b) => (b.when || '').localeCompare(a.when || ''));
  return pageHead({ crumbs: [['Closed File Register']], title: 'Closed File Register', sub: `${plural(closed.length, 'closed file')}. A closed file takes no new folios. Its stage – Current, Semi-Current or Non-Current – shows how much it is still used.`,
      right: `<a class="btn btn-white" href="#/records?tab=requests">${ic('send')} File opening &amp; closure request</a><button class="btn btn-white" data-act="closedExcel">${ic('download')} Download Excel</button>` }) +
    `<section class="panel glass">${simpleTable(['No.', 'Reference', 'Subject', 'Date closed', 'Reason for closing', 'Approved by', 'Stage', 'Location', ''], rows.map(({ f, q, when, sup, why }, i) => `<tr>
      <td class="mono">CF/${String(rows.length - i).padStart(3, '0')}</td><td class="mono"><b>${esc(f.ref)}</b><small class="sub">Vol. ${esc(f.vol)} · ${liveDocs(f).length} folios</small></td>
      <td><a href="#/file/${f.id}"><b>${esc(f.name)}</b></a>${f.legalHold ? '<small class="sub"><span class="chip t-red">Legal hold</span></small>' : ''}</td>
      <td data-d="${when || ''}">${when ? fmtDay(when) : '—'}</td><td data-v="${esc(why)}">${esc(why)}${sup ? `<small class="sub">Replaced by <a href="#/file/${sup.id}" class="mono">${esc(sup.ref)}</a> – ${esc(sup.name)}</small>` : ''}</td>
      <td>${q ? esc(q.decidedBy === 'dor' ? DIRECTOR_RECORDS : person(q.decidedBy).name) : '—'}</td><td data-v="${activity(f)}">${actChip(f, true)}</td>
      <td>${esc(f.location)}${f.box ? `<small class="sub mono">Box ${esc(f.box)}</small>` : ''}</td>
      <td>${f.legalHold ? '' : `<button class="btn btn-light btn-xs" data-act="recAsk" data-k="DISPOSE" data-id="${f.id}">${ic('trash')} Dispose</button>`}</td></tr>`),
      'No closed files yet.', { key: 'closedreg', search: 'Search closed files – reference, subject or reason', date: [3, 'Closed from', 'Closed to'], facets: [[4, 'Reason'], [6, 'Stage']] })}</section>`;
}
function viewRecords(q) {
  const tab = LC_TABS.some(([k]) => k === q.tab) ? q.tab : 'requests', R = ui.rec;
  R.year = R.year || new Date().getFullYear(); R.reg = R.reg || 'open';
  const yearSel = id => `<select class="select lc-year" id="${id}" data-change="recYear" aria-label="Year">${lcYears().map(y => `<option ${+R.year === y ? 'selected' : ''}>${y}</option>`).join('')}</select>`;
  let body = '';
  if (tab === 'requests') {
    const myReg = f => role() !== 'registry' || (me().registry === 'hr' ? f.registry === 'hr' : f.registry !== 'hr');   /* each Registry sees only its own files */
    const pool = R.type === 'CLOSE' ? S.files.filter(f => !f.draft && f.state === 'Open' && myReg(f)) : S.files.filter(f => !f.draft && f.state === 'Closed' && !f.legalHold);
    body = `<section class="set-panel glass lc-card">
        <div class="lc-grid">
          <div class="field"><label for="rq-type">What do you want to do?</label><select class="select" id="rq-type" data-change="recType">${Object.entries(REC_TYPES).map(([k, [l]]) => `<option value="${k}" ${R.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          ${R.type === 'OPEN' && R.reason === OPEN_FULL() ? `<div class="field lc-span2"><label for="rq-vfile">File that is full <span class="req">*</span></label><select class="select" id="rq-vfile" data-change="recFile"><option value="">Select the file…</option>${S.files.filter(f => !f.draft && f.state === 'Open' && !f.nextVolId).sort((a, b) => liveDocs(b).length - liveDocs(a).length).map(f => `<option value="${f.id}" ${R.fileId === f.id ? 'selected' : ''}>${esc(f.ref)} — ${esc(f.name)} · Vol. ${esc(f.vol)} · ${liveDocs(f).length} folios</option>`).join('')}</select><span class="hint">${ic('info')} A file past ${maxFolios()} folios continues in a new volume. It opens straight away – no approval is needed.</span></div>`
          : R.type === 'OPEN' ? `<div class="field lc-span2 lc-plan"><span class="label">Where it sits in the file plan <span class="req">*</span></span>${planPicker('rq', 'new', 'Choose the class, then the sub-class (if it has one), then give the subject of the file.')}
          ${planLeaf('rq') && planCurrent(planLeaf('rq')) ? `<span class="hint">${ic('info')} This file is already open (Vol. ${esc(planCurrent(planLeaf('rq')).vol)}). For more space, open a new volume – no approval is needed.</span>` : ''}</div>`
          : `<div class="field lc-span2"><label for="rq-file">File <span class="req">*</span></label><select class="select" id="rq-file" data-change="recFile"><option value="">Select a file…</option>${pool.map(f => `<option value="${f.id}" ${R.fileId === f.id ? 'selected' : ''}>${esc(f.ref)} — ${esc(f.name)}</option>`).join('')}</select>${R.type === 'DISPOSE' ? `<span class="hint">${pool.length ? '' : 'Only closed files can be disposed of. Close the file first. '}Files under legal hold are not listed – they are suspended from disposal.</span>` : !pool.length ? '<span class="hint">There are no open files.</span>' : ''}</div>`}
          <div class="field ${(R.type === 'DISPOSE' && R.reason === ARCHIVES) || (R.type === 'CLOSE' && R.reason === SUPERSEDED) ? 'lc-span2' : 'lc-span3'}"><label for="rq-reason">${R.type === 'OPEN' ? 'Reason for opening' : R.type === 'CLOSE' ? 'Reason for closing' : 'Reason'} <span class="req">*</span></label><select class="select" id="rq-reason" data-change="recReason"><option value="">Select a reason…</option>${REC_REASONS[R.type].map(x => `<option ${R.reason === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          ${R.type === 'CLOSE' && R.reason === SUPERSEDED ? `<div class="field"><label for="rq-sup">Superseded by <span class="req">*</span></label><select class="select" id="rq-sup" data-change="recSup"><option value="">The file that replaces it…</option>${S.files.filter(f => !f.draft && f.state === 'Open' && f.id !== R.fileId).map(f => `<option value="${f.id}" ${R.sup === f.id ? 'selected' : ''}>${esc(f.ref)} — ${esc(f.name)}</option>`).join('')}</select><span class="hint">New correspondence on this subject goes to that file. The closed file points to it.</span></div>` : ''}
          ${R.type === 'DISPOSE' && R.reason === ARCHIVES ? `<div class="field"><label for="rq-box">Archival carton box number <span class="req">*</span></label><input class="input mono" id="rq-box" placeholder="e.g. KNA/MOH/2026/014" value="${esc(R.box || '')}" data-rec="box"><span class="hint">The box the file is packed in for the National Archives.</span></div>` : ''}
        </div>
        ${R.err ? `<p class="form-err" role="alert">${esc(R.err)}</p>` : ''}
        <div class="lc-foot"><span class="muted lc-who">${ic('user')} Approved by the ${DIRECTOR_RECORDS}</span>${R.type === 'OPEN' && R.reason === OPEN_FULL() ? `<button class="btn btn-primary" data-act="newVolume" data-id="${R.fileId}" ${R.fileId ? '' : 'disabled'}>${ic('layers')} Open new volume</button>` : `<button class="btn btn-primary" data-act="recSend">${ic('send')} Send for approval</button>`}</div>
      </section>
      <section class="set-panel glass lc-card"><div class="set-ph"><h2>${ic('listChecks')} Requests</h2><span class="muted">${plural(S.recReqs.filter(x => x.status === 'Awaiting approval').length, 'request')} awaiting approval</span></div>
      ${simpleTable(['Request', 'File', 'Status', 'Submitted', 'Decision', ''], [...S.recReqs].sort((a, b) => b.at.localeCompare(a.at)).map(x => { const f = x.fileId && getFile(x.fileId);
        const sub = x.status === 'Awaiting approval' ? `With the ${DIRECTOR_RECORDS}` : x.type === 'OPEN' && x.status === 'Approved' ? (x.fileId ? 'File created' : 'Ready – create the file') : x.type === 'CLOSE' && x.status === 'Approved' ? `Closed · now Semi-Current${x.supersededBy && getFile(x.supersededBy) ? ' · superseded by ' + esc(getFile(x.supersededBy).ref) : ''}` : x.type === 'DISPOSE' && x.status === 'Approved' ? 'Upload the National Archives certificate to complete' : x.status === 'Completed' ? `Certificate: ${esc(x.cert?.name || '')}` : '';
        const act = x.status === 'Awaiting approval' ? `<span class="row-btns"><button class="btn btn-primary btn-xs" data-act="recDecide" data-id="${x.id}" data-k="Approved" title="Decide as the ${DIRECTOR_RECORDS}">${ic('check')} Approve</button><button class="btn btn-light btn-xs" data-act="recDecide" data-id="${x.id}" data-k="Rejected">${ic('x')} Reject</button><button class="btn btn-light btn-xs" data-act="recCancel" data-id="${x.id}">Cancel</button></span>`
          : x.type === 'OPEN' && x.status === 'Approved' ? (x.fileId ? `<a class="btn btn-light btn-xs" href="#/file/${x.fileId}">${ic('folder')} Open file</a>` : `<button class="btn btn-primary btn-xs" data-act="newFileTy" data-id="${x.id}">${ic('folderPlus')} Create file</button>`)
          : x.type === 'DISPOSE' && x.status === 'Approved' ? `<label class="btn btn-primary btn-xs rec-cert">${ic('upload')} Upload certificate<input type="file" class="sr" accept=".pdf,.png,.jpg,.jpeg" data-change="recCert" data-id="${x.id}"></label>` : '';
        return `<tr><td data-v="${REC_TYPES[x.type][1]}"><b>${REC_TYPES[x.type][1]}</b><small class="sub">${esc(x.reason)}${x.box ? ` · Box ${esc(x.box)}` : ''}</small></td><td>${f ? fileLink(f) : `<b>${esc(x.subject)}</b><small class="sub mono">${esc(x.series)}/…</small>`}</td>
          <td data-v="${x.status}"><span class="chip ${REC_STATUS[x.status]}">${x.status}</span>${sub ? `<small class="sub">${sub}</small>` : ''}</td><td data-d="${x.at}">${fmtDT(x.at)}</td>
          <td>${x.decision ? `${fmtDay(x.decision)}<small class="sub">${esc(x.decidedBy === 'dor' ? DIRECTOR_RECORDS : person(x.decidedBy).name)}${x.note ? ' · ' + esc(x.note) : ''}</small>` : '—'}</td>
          <td>${act}</td></tr>`; }),
        'No requests yet.', { key: 'recreqs', search: 'Search requests – subject, file or reason', date: [3, 'Submitted from', 'Submitted to'], facets: [[0, 'Request'], [2, 'Status']] })}</section>`;
  } else if (tab === 'files') {
    const list = S.files.filter(f => !f.draft);
    body = `<section class="set-panel glass lc-card lc-files"><p class="lc-rules">${ic('info')}<span>Open and Closed say whether folios can still be added. The stage says how much the file is used: <b>Current</b> – in regular use; <b>Semi-Current</b> – referred to now and then; <b>Non-Current</b> – no longer needed, due for appraisal. A closed file is not dormant: closing needs the ${DIRECTOR_RECORDS}'s approval and the file becomes Semi-Current. A file under <b>legal hold</b> is suspended from disposal – place it from <a href="#/records?tab=disposal">Due for disposal</a>. A volume is full at <b>${maxFolios()} folios</b>.</span>${role() === 'registry' ? `<button class="btn btn-light btn-sm lc-ingest" data-act="ingest">${ic('layers')} ${S.captureDone ? 'Existing files captured' : 'Import existing files'}</button>` : ''}</p>${simpleTable(['Reference', 'Subject', 'State', 'Stage', 'Location', 'Folios', 'Box', ''], list.map(f => {
      const a = activity(f), full = isFull(f);
      const acts = [f.state !== 'Disposed' ? `<select class="select select-xs" data-change="setLife" data-id="${f.id}" aria-label="Stage of ${esc(f.name)}" title="${LIFE_NOTE[a]}">${LIFE.map(x => `<option ${x === a ? 'selected' : ''}>${x}</option>`).join('')}</select>` : '',
        f.state === 'Open' ? `<button class="btn btn-light btn-xs" data-act="recAsk" data-k="CLOSE" data-id="${f.id}">${ic('lock')} Close</button>` : '',
        f.state === 'Closed' ? `<button class="btn btn-light btn-xs" data-act="recAsk" data-k="DISPOSE" data-id="${f.id}" ${f.legalHold ? 'disabled title="Suspended from disposal: legal hold"' : ''}>${ic('trash')} Dispose</button>` : '',
        full && f.state === 'Open' && !f.nextVolId ? `<button class="btn btn-light btn-xs" data-act="newVolume" data-id="${f.id}">${ic('layers')} New volume</button>` : ''].join('');
      return `<tr><td class="mono"><b>${esc(f.ref)}</b><small class="sub">Vol. ${esc(f.vol)}</small></td><td><a href="#/file/${f.id}"><b>${esc(f.name)}</b></a>${f.legalHold ? '<small class="sub"><span class="chip t-red">Legal hold</span></small>' : ''}</td><td data-v="${f.state}"><span class="chip ${f.state === 'Open' ? 't-green' : f.state === 'Closed' ? 't-amber' : 't-neutral'}">${f.state}</span></td>
        <td data-v="${a}">${actChip(f)}</td><td>${esc(f.location)}</td><td data-v="${liveDocs(f).length}">${liveDocs(f).length} / ${maxFolios()}${full ? '<small class="sub"><span class="chip t-amber">Full</span></small>' : ''}</td><td class="mono">${esc(f.box || '—')}</td><td><div class="row-btns">${acts}</div></td></tr>`; }),
      'No files.', { key: 'recfiles', search: 'Search files – reference, subject or location', facets: [[2, 'All files'], [3, 'All stages']], paged: true })}</section>`;
  } else if (tab === 'disposal') {
    /* Due for disposal: closed and Non-Current files, the most recent first. Legal hold is placed here, on the disposal queue only. */
    const due = S.files.filter(f => !f.draft && f.state !== 'Disposed' && (f.state === 'Closed' || activity(f) === 'Non-Current') && (role() !== 'registry' || (me().registry === 'hr' ? f.registry === 'hr' : f.registry !== 'hr')))
      .sort((a, b) => (b.closedAt || b.updated || '').localeCompare(a.closedAt || a.updated || ''));
    body = `<section class="set-panel glass lc-card lc-files"><p class="lc-rules">${ic('info')}<span>Files that are closed or Non-Current, <b>the most recent first</b>. Place a <b>legal hold</b> on a file here to suspend it from disposal; lift it when the matter is over. Only closed files can be disposed of.</span></p>${simpleTable(['Reference', 'Subject', 'Closed', 'Stage', 'Location', 'Box', ''], due.map(f => `<tr>
      <td class="mono"><b>${esc(f.ref)}</b><small class="sub">Vol. ${esc(f.vol)}</small></td><td><a href="#/file/${f.id}"><b>${esc(f.name)}</b></a>${f.legalHold ? '<small class="sub"><span class="chip t-red">Legal hold</span></small>' : ''}</td>
      <td data-d="${f.closedAt || f.updated || ''}">${f.closedAt ? fmtDay(f.closedAt) : f.state === 'Closed' ? '—' : `<span class="muted">Open</span><small class="sub">Last used ${fmtDay(f.updated)}</small>`}</td><td data-v="${activity(f)}">${actChip(f)}</td><td>${esc(f.location || '—')}</td><td class="mono">${esc(f.box || '—')}</td>
      <td><span class="row-btns"><button class="btn btn-xs ${f.legalHold ? 'btn-hold' : 'btn-light'}" data-act="legalHold" data-id="${f.id}" aria-pressed="${!!f.legalHold}">${ic('lock')} ${f.legalHold ? 'Lift legal hold' : 'Legal hold'}</button>${f.state === 'Closed' ? `<button class="btn btn-light btn-xs" data-act="recAsk" data-k="DISPOSE" data-id="${f.id}" ${f.legalHold ? 'disabled title="Suspended from disposal: legal hold"' : ''}>${ic('trash')} Dispose</button>` : `<button class="btn btn-light btn-xs" data-act="recAsk" data-k="CLOSE" data-id="${f.id}">${ic('lock')} Close first</button>`}</span></td></tr>`),
      'Nothing is due for disposal.', { key: 'recdue', search: 'Search – reference, subject or location', facets: [[3, 'All stages']], paged: true })}</section>`;
  } else if (tab === 'registers') {
    const { head, rows } = lcRegister(R.reg, R.year);
    body = `<section class="set-panel glass lc-card"><div class="lc-tools">
        <select class="select lc-reg" id="lc-reg" data-change="recReg" aria-label="Register">${Object.entries(LC_REGS).map(([k, l]) => `<option value="${k}" ${R.reg === k ? 'selected' : ''}>${l}</option>`).join('')}</select>${yearSel('lc-ry')}
        <button class="btn btn-light lc-dl" data-act="recRegExcel">${ic('download')} Download Excel</button></div>
      ${simpleTable(head, rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 || head[i] === 'Reference' || head[i] === 'File' ? ' class="mono"' : ''}>${esc(c)}</td>`).join('')}</tr>`), `No entries in the ${LC_REGS[R.reg].toLowerCase()} for ${R.year}.`, { key: 'lcreg-' + R.reg, search: 'Search this register', paged: true })}</section>`;
  }
  return pageHead({ crumbs: [['Overview', '#/'], ['Files & Records']], title: 'Files and records', sub: 'Open, close and dispose of files. Each one is approved by the Director of Records first; a new volume needs no approval.', back: ['Back to Overview', '#/'] }) + `
    <nav class="set-tabs" aria-label="Files & Records sections">${LC_TABS.map(([k, l, i]) => `<a class="set-tab ${k === tab ? 'on' : ''}" href="#/records?tab=${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(i)} ${l}</a>`).join('')}</nav>
    <div class="lc">${body}</div>`;
}

/* ==========================================================================
   File census: check every physical file against its recorded location
   ========================================================================== */
const CEN_STATUS = { FOUND: ['Found', 't-green'], MISSING: ['Missing', 't-red'], NONE: ['Not checked', 't-neutral'] };
function viewCensus(q) {
  const C = ui.census; const cur = S.censuses.find(c => c.id === (q.id || C.id));
  const list = [...S.censuses].sort((a, b) => b.at.localeCompare(a.at));
  const detail = cur ? (() => {
    const n = k => cur.items.filter(i => i.status === k).length;
    return `<section class="panel glass dense"><div class="panel-h"><div><h2>${esc(cur.title)}</h2><p class="muted" style="margin:2px 0 0">${fmtDay(cur.date)} · ${cur.covers === 'hr' ? 'Personnel files only' : 'All files'} · ${esc(cur.by)}</p></div>
      <div class="right"><span class="chip t-green">${n('FOUND')} found</span><span class="chip t-red">${n('MISSING')} missing</span><span class="chip t-neutral">${n('NONE')} not checked</span>
      <button class="btn btn-light btn-sm" data-act="censusExcel" data-id="${cur.id}">${ic('download')} Download Excel</button>${cur.closed ? '' : `<button class="btn btn-primary btn-sm" data-act="censusClose" data-id="${cur.id}">${ic('lock')} Close census</button>`}</div></div>
      ${simpleTable(['File reference', 'Subject', 'Recorded location', 'Status', 'Found at', 'Officer', ''], cur.items.map((it, i) => { const f = getFile(it.fileId);
        return `<tr><td class="mono">${esc(f.ref)}</td><td><a href="#/file/${f.id}"><b>${esc(f.name)}</b></a></td><td>${esc(it.recorded)}</td><td><span class="chip ${CEN_STATUS[it.status][1]}">${CEN_STATUS[it.status][0]}</span>${it.remarks ? `<small class="sub">${esc(it.remarks)}</small>` : ''}</td><td>${esc(it.foundAt || '—')}</td><td>${esc(it.officer || '—')}</td>
          <td>${cur.closed ? '' : `<div class="row-btns"><button class="btn btn-light btn-xs" data-act="censusMark" data-c="${cur.id}" data-i="${i}" data-k="FOUND">${ic('check')} Found</button><button class="btn btn-light btn-xs" data-act="censusMark" data-c="${cur.id}" data-i="${i}" data-k="MISSING">${ic('x')} Missing</button></div>`}</td></tr>`; }), 'No files in this census.', { key: 'census-' + cur.id, search: 'Search – reference, subject or location', facets: [[2, 'Recorded location'], [3, 'Status'], [5, 'Officer']] })}</section>`;
  })() : `<section class="panel glass"><div class="empty">${ic('checkCircle')}<div>Choose a census to check files.</div></div></section>`;
  return physHead('census', 'Check every physical file against its recorded location. Missing files are reported.') + `
    <div class="census">
      <aside class="panel glass">
        <div class="field"><label for="cn-title">Title</label><input class="input" id="cn-title" placeholder="e.g. Room 3 census, October" value="${esc(C.title)}" data-cn="title"></div>
        <div class="two"><div class="field"><label for="cn-date">Census date</label><input class="input" type="date" id="cn-date" value="${esc(C.date)}" data-cn="date"></div>
          <div class="field"><label for="cn-cov">Covers</label><select class="select" id="cn-cov" data-change="cnCovers"><option value="all" ${C.covers === 'all' ? 'selected' : ''}>All files</option><option value="hr" ${C.covers === 'hr' ? 'selected' : ''}>Personnel files only</option></select></div></div>
        <div class="field"><label for="cn-by">Conducted by</label><input class="input" id="cn-by" placeholder="Office and P/NO" value="${esc(C.by)}" data-cn="by"></div>
        <button class="btn btn-primary" data-act="censusStart">${ic('plus')} Start a new census</button>
        <h3 style="margin:22px 0 10px">Censuses</h3>
        ${list.length ? `<div class="results">${list.map(c => `<button class="result card ${cur && cur.id === c.id ? 'on' : ''}" data-act="censusOpen" data-id="${c.id}"><span class="pg">${ic('checkCircle')}</span><div><b>${esc(c.title)}</b><small>${fmtDay(c.date)} · ${c.closed ? 'Closed' : 'Open for checking'}</small></div></button>`).join('')}</div>` : '<p class="muted">No censuses yet.</p>'}
      </aside>
      ${detail}
    </div>`;
}
function censusMarkModal(c, i, k) {
  const it = c.items[i], f = getFile(it.fileId);
  modal(`${mHead(k === 'FOUND' ? 'check' : 'x', k === 'FOUND' ? 'File found' : 'File missing', `${esc(f.ref)} — ${esc(f.name)}`)}
    <div class="modal-b">${k === 'FOUND' ? `<div class="field"><label for="cm-at">Where was the file found? (room, cabinet, shelf)</label><input class="input" id="cm-at" value="${esc(it.foundAt || it.recorded)}"></div>` : `<div class="field"><label for="cm-rem">Remarks (optional):</label><input class="input" id="cm-rem" value="${esc(it.remarks || '')}"></div>`}
      <div class="field"><label for="cm-off">Name of the inventory officer:</label><input class="input" id="cm-off" value="${esc(it.officer || me().name)}"></div></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="censusMarkSave" data-c="${c.id}" data-i="${i}" data-k="${k}">${ic('check')} Save</button></div>`, '', k === 'FOUND' ? '#cm-at' : '#cm-rem');
}

/* ==========================================================================
   Upload (Single / Bulk / From Email, two steps)
   ========================================================================== */
const MAILBOX = [
  { id: 'e1', from: 'Clerk of the Senate', subject: 'Follow-up: Senate Health Committee', att: 'Senate_followup.pdf' },
  { id: 'e2', from: 'Kenyatta National Hospital', subject: 'Request for cold-chain equipment', att: 'KNH_request.pdf' },
  { id: 'e3', from: 'CodexAI Company Limited', subject: 'EDRMS training attendance list', att: 'Attendance.xlsx' },
];
const CONF_LEVELS = ['Top Secret', 'Secret', 'Confidential', 'Restricted'];
const AI_PHASES = n => [`Importing ${n}`, 'Reading the text (OCR)', 'Finding the sender, reference, dates and subject (AI)', 'Checking for duplicates and related folios'];
const ORGS = [[/knh|kenyatta/i, 'Kenyatta National Hospital', 'KNH'], [/senate/i, 'Clerk of the Senate', 'SEN'], [/nys|youth/i, 'National Youth Service', 'NYS'], [/codex|attendance|edrms/i, 'CodexAI Company Limited', 'CDX'], [/invoice|acme|delivery/i, 'ACME Company Ltd', 'ACME'], [/mbagathi/i, 'Mbagathi Hospital', 'MBH'], [/kemsa|supplies/i, 'Kenya Medical Supplies Authority', 'KEMSA'], [/treasury|budget/i, 'The National Treasury', 'TNT'], [/who\b|world health/i, 'World Health Organization', 'WHO']];
const isoDay = d => new Date(Date.now() - d * 864e5).toISOString().slice(0, 10);
const sentence = t => t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : t;
/* Simulated OCR + AI: reads the file name, the email it came from and the file it is going into */
function aiExtract(x, f) {
  const h = [...x.name].reduce((a, c) => a + c.charCodeAt(0), 0);
  const mail = MAILBOX.find(m => m.id === x.id);
  const org = ORGS.find(o => o[0].test(x.name + ' ' + (mail?.from || '')));
  const base = x.name.replace(/\.[^.]+$/, '').replace(/[_\-]+/g, ' ').replace(/\s+/g, ' ').trim();
  let subj = mail?.subject || sentence(org ? base.replace(new RegExp(`\\b${org[2]}\\b`, 'i'), '').replace(/\s+/g, ' ').trim() || base : base);
  if (subj.split(' ').length < 2) subj = sentence(`${subj} – ${org ? 'letter from ' + org[1] : 'correspondence'}`);
  const source = mail?.from || org?.[1] || '';
  const abbr = org?.[2] || (source ? initials(source) : 'REF');
  const words = subj.toLowerCase().split(/\W+/).filter(w => w.length > 4);
  const xrefs = S.files.flatMap(ff => ff.docs.map(d => ({ ff, d }))).filter(({ d }) => words.some(w => (d.title + ' ' + (d.subject || '')).toLowerCase().includes(w))).slice(0, 2).map(({ d }) => d.id);
  const conf = /confidential|contract|salary|disciplin/i.test(x.name) ? 'Confidential' : (f?.confidentiality || 'Restricted');
  const sugg = { subject: mail ? 97 : 86 + h % 10, sender_ref_no: 78 + h % 15, sender_ref_date: 74 + h % 18 };
  if (source) sugg.source_name = mail ? 98 : 88 + h % 9;
  if (xrefs.length) sugg.cross_refs = 70 + h % 20;
  if (conf !== (f?.confidentiality || 'Restricted')) sugg.confidentiality_level = 72;
  const ext = (x.name.split('.').pop() || 'pdf').toUpperCase();
  return {
    serial_no: '', date_received: isoDay(0), source_name: source, sender_ref_no: `${abbr}/ADM/${10 + h % 80}/${1 + h % 30}`, sender_ref_date: isoDay(2 + h % 6),
    subject: subj, folio_no: '', class_code: '', subclass: '', hr_cat: '', confidentiality_level: conf, restricted: [], cross_refs: xrefs, enclosures: [],
    _suggested: sugg, _touched: {}, _ocr: 88 + h % 11, _pages: ext === 'PDF' ? 1 + h % 4 : 1, _ext: ext,
    _summary: `${ext === 'XLSX' ? 'A spreadsheet' : 'A letter'} from ${source || 'a sender the AI could not read'} about ${subj.toLowerCase()}.${xrefs.length ? ` It looks related to ${plural(xrefs.length, 'earlier folio')}.` : ''}`,
  };
}
/* The live system's own check, word for word */
function validateMeta(m) {
  if (!m.date_received) return 'Date Received is required.';
  if (!m.source_name.trim()) return 'Received From is required.';
  if (!m.subject.trim()) return 'Subject is required.';
  if (m._hr && !m.hr_cat) return 'Choose the HR letter category.';
  if (m.enclosures.some(e => !e.description.trim() && (e.quantity.trim() || e.kept_at.trim()))) return 'Give each enclosure a description, or remove it.';
  if (m.serial_no !== '' && !(Number(m.serial_no) >= 1)) return 'S/NO must be a positive number, or left blank to auto-generate.';
  return null;
}
const docById = id => { for (const f of S.files) { const d = f.docs.find(x => x.id === id); if (d) return { f, d }; } return null; };
function viewUpload(q) {
  const head = sub => pageHead({ crumbs: [['Mail management']], back: ['Back to Overview', '#/'], title: 'Upload Document', sub });
  const u = ui.upload;
  if (q.file && !u.fileId) u.fileId = q.file;
  const f = getFile(u.fileId);
  const total = S.files.reduce((a, ff) => a + ff.docs.length, 0);
  const fileOpts = `<option value="">Search or select file…</option>${S.files.filter(ff => !ff.draft && ff.state !== 'Disposed').map(ff => `<option value="${ff.id}" ${u.fileId === ff.id ? 'selected' : ''} ${isFull(ff) ? 'disabled' : ''}>${esc(ff.name)} — ${esc(ff.ref)}${isFull(ff) ? ' (full – open a new volume)' : ''}</option>`).join('')}`;
  let step, foot;
  if (u.step === 1) {
    step = `<div class="up-body">
      ${f ? `<div class="up-into">${ic('folder')}<span>Uploading into <b>${esc(f.name)}</b> <small class="mono">${esc(f.ref)}</small></span><button class="link-btn" data-act="upClearFile">Upload as a new letter instead</button></div>` : `<p class="up-lead">${ic('mail')}<span>Upload a letter or document, send it for marking and file later.</span></p>`}
      ${u.tab === 'email' ? `<div class="field"><span class="label">Find Emails</span><span class="hint" style="color:var(--ink-2)">Connect a mailbox to search it for attachments. Only what you search for is read — nothing else in your inbox is touched, and nothing is ever sent or modified.</span>
        <div class="mbx">${[['gmail', 'Gmail'], ['outlook', 'Outlook']].map(([k, l]) => { const on = (u.mbx || {})[k]; return `<div class="mbx-card card"><span class="mbx-ic">${ic('mail')}</span><div><b>${l}</b><small>${on ? `Connected · ${esc(me().name.toLowerCase().replace(/\s+/g, '.'))}@health.go.ke` : 'Not connected'}</small></div><button class="btn ${on ? 'btn-light' : 'btn-outline'} btn-sm" data-act="mbxToggle" data-k="${k}">${on ? 'Disconnect' : 'Connect'}</button></div>`; }).join('')}</div>
        ${!Object.values(u.mbx || {}).some(Boolean) ? `<p class="muted" style="margin:4px 0 0">Connect Gmail or Outlook to see emails with attachments.</p>`
        : `<label class="input-icon" style="margin-top:4px">${ic('search')}<input class="input" id="mbx-q" value="${esc(u.mq || '')}" placeholder="Search emails – sender, subject or attachment" data-input="mbxQuery" autocomplete="off"><span class="sr">Search emails</span></label>
        <div class="results" id="mbx-list">${MAILBOX.filter(m => !u.mq || (m.subject + ' ' + m.from + ' ' + m.att).toLowerCase().includes(u.mq.toLowerCase())).map(m => `<label class="result card" style="cursor:pointer"><input type="checkbox" data-change="mailPick" value="${m.id}" ${u.files.some(x => x.id === m.id) ? 'checked' : ''}><span class="pg">${ic('mail')}</span><div><b>${esc(m.subject)}</b><small>${esc(m.from)} · ${esc(m.att)}</small></div></label>`).join('') || '<p class="muted">No emails match.</p>'}</div>`}
        <button class="btn btn-light btn-sm" style="justify-self:start" data-act="mbxRefresh">${ic('refresh')} Refresh</button></div>`
      : `<div class="field up-drop"><span class="label">Add Document${u.tab === 'bulk' ? 's' : ''}</span><span class="hint" style="color:var(--ink-2)">${u.tab === 'bulk' ? 'Drop several files at once – each becomes its own folio' : 'OCR and AI start as soon as the import finishes.'}</span>
        ${`<label class="dropzone" id="dropzone"><input type="file" class="sr" data-change="pickUpload" ${u.tab === 'bulk' ? 'multiple' : ''} accept=".pdf,.docx,.xlsx,.png,.jpg,.jpeg,.txt">
          ${u.files.length ? `<div style="display:grid;gap:8px">${u.files.map(x => `<div class="file-chosen">${ic('file')}<div><b>${esc(x.name)}</b><br><small class="muted">${esc(x.size)}</small></div></div>`).join('')}<span class="hint">Click to choose different file${u.tab === 'bulk' ? 's' : ''}</span></div>`
          : `<div><div class="cloud"><span>${ic('arrowUp')}</span></div><p>Drop file${u.tab === 'bulk' ? 's' : ''} here or click to browse</p><p class="muted">PDF, DOCX, XLSX, PNG, JPG up to 100 MB</p></div>`}
        </label>`}</div>`}
      ${u.err ? `<p class="form-err" role="alert">${esc(u.err)}</p>` : ''}
    </div>`;
    foot = `<button class="btn btn-light" data-act="upCancel">Cancel</button><button class="btn btn-primary" data-act="upNext" ${u.files.length ? '' : 'aria-disabled="true"'}>Next: Details${u.tab === 'email' ? ` (${u.files.length})` : ''} ${ic('arrowR')}</button>`;
  } else if (u.step === 'ai') {
    const ph = AI_PHASES(u.files.length === 1 ? u.files[0].name : plural(u.files.length, 'document'));
    step = `<div class="ai-run" aria-live="polite"><div class="ai-orb">${ic('sparkles')}</div><h3>Reading your document${u.files.length > 1 ? 's' : ''}</h3><p class="muted" style="margin:0">OCR and AI start as soon as the import finishes. You can check everything on the next step.</p>
      <ol class="ai-steps">${ph.map((t, i) => `<li class="${i < u.phase ? 'done' : i === u.phase ? 'run' : ''}"><span class="st">${i < u.phase ? ic('check') : ''}</span>${esc(t)}</li>`).join('')}</ol></div>`;
    foot = `<button class="btn btn-light" data-act="upBack">${ic('chevL')} Back</button>`;
  } else {
    const m = u.metas[u.idx], x = u.files[u.idx], n = u.files.length;
    const ai = k => m._suggested[k] && !m._touched[k] ? `<span class="ai-chip" title="Suggested by AI from the document">${ic('sparkles')} AI · ${m._suggested[k]}%</span>` : '';
    const cls = k => m._suggested[k] && !m._touched[k] ? 'ai' : '';
    const nAi = Object.keys(m._suggested).filter(k => !m._touched[k]).length;
    const restrictedUi = ['Confidential', 'Secret'].includes(m.confidentiality_level);
    const allDocs = S.files.flatMap(ff => ff.docs.map(d => ({ ff, d }))).filter(({ d }) => !m.cross_refs.includes(d.id));
    const tip = t => `<span class="info-tip" tabindex="0" role="note" title="${esc(t)}" aria-label="${esc(t)}">${ic('info')}</span>`;
    const xq = (u.xq || '').trim().toLowerCase();
    const xHits = xq ? allDocs.filter(({ ff, d }) => [d.title, d.from || '', d.senderRef || '', d.edms, ff.name, ff.ref, 'f.' + d.folio, 'folio ' + d.folio].join(' ').toLowerCase().includes(xq)).slice(0, 6) : [];
    const pageCtx = { ref: m.sender_ref_no, date: (m.sender_ref_date || m.date_received) + 'T09:00', to: 'The Principal Secretary, State Department for Medical Services', subject: (m.subject || '').toUpperCase(), body: LOREM.slice(0, 3), signer: { name: 'Authorised Officer', title: 'For: ' + (m.source_name || '—') }, signed: false, org: m.source_name || 'Sender' };
    const upPageHTML = isSampleDoc(x.name) ? `<img src="${extPages({ files: [x.name] })[0]}" alt="Preview of ${esc(x.name)}">` : x.url ? `<img src="${x.url}" alt="Preview of ${esc(x.name)}">` : `<div class="page"><div class="folio-box"><b>${f ? `Folio ${esc(String(+nextFolio(f) + u.idx))}` : 'New letter'}</b>${esc(m._ext)}</div><div class="content">${tplHTML('letter', pageCtx)}</div></div>`;
    ui.upPage = upPageHTML;
    step = `<div class="det det2">
      <aside class="det-prev">
        <div class="det-prev-h"><b>The document</b>${m._signed ? `<span class="up-stamped">${ic('checkCircle')} Stamped and signed</span>` : `<button class="btn btn-primary btn-sm" data-act="upSignDoc">${ic('stamp')} Stamp and sign</button>`}</div>
        <div class="viewer${u.full ? ' is-full' : ''}">
          <div class="viewer-bar"><span class="vb-name">${esc(x.name)} · ${plural(m._pages, 'page')}</span>
            <button class="vb-btn" data-act="upAnnot" aria-label="Annotate" title="Annotate">${ic('pen')}</button>
            <button class="vb-btn" data-act="upDl" aria-label="Download" title="Download">${ic('download')}</button>
            <button class="vb-btn" data-act="print" aria-label="Print" title="Print">${ic('printer')}</button>
            <button class="vb-btn vb-on" data-act="upFull" aria-label="${u.full ? 'Exit full screen' : 'Full screen'}" title="${u.full ? 'Exit full screen' : 'Full screen'}">${ic(u.full ? 'x' : 'expand')}</button></div>
          <div class="viewer-page up-stp">${upPageHTML}${m._marks ? marksOverlay(m._marks, 1, 0) : ''}</div>
        </div>
        <div class="ai-box"><b>${ic('sparkles')} AI summary</b><p>${esc(m._summary)}</p><small>OCR confidence ${m._ocr}% · ${f ? `going into ${esc(f.name)}` : 'saved as a new letter'}</small></div>
      </aside>
      <div class="det-form">
        ${n > 1 ? `<div class="pager"><button class="btn btn-light btn-sm btn-icon" data-act="upDoc" data-d="-1" ${u.idx === 0 ? 'disabled' : ''} aria-label="Previous document">${ic('chevL')}</button>Document ${u.idx + 1} of ${n} <span class="muted">· ${esc(x.name)}</span><button class="btn btn-light btn-sm btn-icon" data-act="upDoc" data-d="1" ${u.idx === n - 1 ? 'disabled' : ''} aria-label="Next document">${ic('chevR')}</button></div>` : ''}
        ${nAi ? `<div class="ai-banner">${ic('sparkles')} AI filled ${plural(nAi, 'field')} from the document. Check ${nAi === 1 ? 'it' : 'them'} before saving.</div>` : ''}
        <div class="field"><label for="um-source_name">Received From <span class="req">*</span> ${tip('The person or office that sent it. Pick a saved name or type a new one – new names are added to Mail Senders.')} ${ai('source_name')}</label>
          <span class="combo"><input class="input ${cls('source_name')}" id="um-source_name" data-um="source_name" value="${esc(m.source_name)}" placeholder="Select, or type a new name to add…" list="um-senders" autocomplete="off">${ic('chevD')}</span><datalist id="um-senders">${S.senders.filter(x => x.on).map(x => `<option value="${esc(x.name)}"></option>`).join('')}</datalist>
          ${m.source_name && !S.senders.some(x => x.name.toLowerCase() === m.source_name.trim().toLowerCase()) ? `<span class="hint">${ic('plus')} “${esc(m.source_name.trim())}” will be added to Mail Senders.</span>` : ''}</div>
        <div class="two"><div class="field"><label for="um-sender_ref_no">Reference Number ${tip('The sender’s own reference, as printed on the letter.')} ${ai('sender_ref_no')}</label><input class="input ${cls('sender_ref_no')}" id="um-sender_ref_no" data-um="sender_ref_no" value="${esc(m.sender_ref_no)}" placeholder="e.g. KNH/ADM/22/14"></div>
          <div class="field"><label for="um-sender_ref_date">Reference Date ${tip('The date written on the letter.')} ${ai('sender_ref_date')}</label><input class="input ${cls('sender_ref_date')}" type="date" id="um-sender_ref_date" data-um="sender_ref_date" value="${esc(m.sender_ref_date)}"></div></div>
        <div class="field"><label for="um-subject">Subject <span class="req">*</span> ${ai('subject')}</label><input class="input ${cls('subject')}" id="um-subject" data-um="subject" value="${esc(m.subject)}" placeholder="What the letter is about"></div>
        ${f && f.registry === 'hr' ? `<div class="field"><label for="um-hr_cat">HR letter category <span class="req">*</span> ${tip('What kind of personnel letter this is. Used to sort the letters in HR files.')}</label><select class="select" id="um-hr_cat" data-um="hr_cat"><option value="">Choose a category…</option>${HR_CATS.map(x => `<option ${m.hr_cat === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>` : ''}
        ${f ? `<div class="field"><span class="label">Where Filed ${tip('The file this document goes into. It becomes the next folio there.')}</span>
          ${u.changing ? `<select class="select" data-change="upMoveFile" aria-label="Choose another file">${S.files.filter(ff => !ff.draft).map(ff => `<option value="${ff.id}" ${ff.id === u.fileId ? 'selected' : ''}>${esc(ff.name)} — ${esc(ff.ref)}</option>`).join('')}</select>`
          : `<div class="where-filed">${ic('folder')}<span><b>${esc(f?.name || '')}</b><small>${esc(f?.ref || '')} · ${esc(regName(f?.registry))}</small></span><button class="link-btn" data-act="upChangeFile">Change</button></div>`}</div>` : `<div class="field"><span class="label">Where Filed</span><div class="where-filed">${ic('mail')}<span><b>Not filed yet</b><small>You choose the file after the Marking Officer marks it and sends it back.</small></span></div></div>`}
        <div class="field"><span class="label">Cross-references ${tip('Link this document to related letters in any file.')} ${ai('cross_refs')}</span>
          ${m.cross_refs.length ? `<div class="x-chips">${m.cross_refs.map(id => { const r = docById(id); return r ? `<span class="x-chip">${esc(r.f.name)} · F.${esc(r.d.folio)} ${esc(r.d.title)}<button data-act="rmXref" data-id="${id}" aria-label="Remove cross-reference">${ic('x')}</button></span>` : ''; }).join('')}</div>` : ''}
          <div class="xr-search"><label class="input-icon">${ic('search')}<input class="input" id="xr-q" value="${esc(u.xq || '')}" placeholder="Search by subject, sender, reference no., file or folio…" data-input="xrQuery" autocomplete="off"><span class="sr">Search documents to cross-reference</span></label>
            ${xq ? `<div class="xr-list" role="listbox">${xHits.map(({ ff, d }) => `<button type="button" role="option" data-act="addXrefId" data-id="${d.id}">${ic('file')}<span><b>${esc(d.title)}</b><small>${esc(ff.name)} · Folio ${esc(d.folio)}${d.from ? ' · ' + esc(d.from) : ''}</small></span></button>`).join('') || `<div class="xr-none"><p class="muted">No document matches “${esc(u.xq)}”.</p><button type="button" class="btn btn-outline btn-sm" data-act="xrAsNote">${ic('sticky')} Add a note instead</button></div>`}</div>` : ''}</div></div>
        <div class="xt-up" id="xt-box"><span class="label">Can't find the document? Add a note instead</span>
          ${(m._xtyped || []).length ? `<div class="x-chips">${m._xtyped.map((x, i) => `<span class="x-chip">${ic('sticky')} ${x.ref && x.ref !== 'Note' ? esc(x.ref) + (x.note ? ' – ' : '') : ''}${esc(x.note || '')}<button data-act="rmXrefTyped" data-i="${i}" aria-label="Remove cross-reference ${esc(x.ref)}">${ic('x')}</button></span>`).join('')}</div>` : ''}
          <div class="enc-row xt-inputs"><input class="input" id="xt-note" placeholder="Note, e.g. Refers to our letter of 3 March on cold chain boxes" aria-label="Cross-reference note" value="${esc(u.xtNote || '')}"><input class="input" id="xt-ref" placeholder="Reference, if known" aria-label="Reference, if known" value="${esc(u.xtRef || '')}"><button class="btn btn-outline btn-sm" data-act="addXrefTyped">${ic('plus')} Add note</button></div></div>
        <div class="field"><span class="label">Enclosures ${tip('Items that came with the letter, such as a bound report or a CD.')}</span>
          ${m.enclosures.map((e, i) => `<div class="enc-row"><input class="input" data-enc="${i}:description" value="${esc(e.description)}" placeholder="Description" aria-label="Enclosure ${i + 1} description"><input class="input" data-enc="${i}:quantity" value="${esc(e.quantity)}" placeholder="Quantity" aria-label="Enclosure ${i + 1} quantity"><input class="input" data-enc="${i}:kept_at" value="${esc(e.kept_at)}" placeholder="Kept at" aria-label="Enclosure ${i + 1} kept at"><button class="btn btn-light btn-sm btn-icon" data-act="rmEnc" data-i="${i}" aria-label="Remove enclosure">${ic('trash')}</button></div>`).join('')}
          <button class="btn btn-outline btn-sm" style="justify-self:start" data-act="addEnc">${ic('plus')} Add an enclosure</button></div>
        <div class="field"><label for="um-confidentiality_level">Confidentiality ${tip('Who may open it. Confidential and Secret can be limited to named people.')} ${ai('confidentiality_level')}</label><select class="select ${cls('confidentiality_level')}" id="um-confidentiality_level" data-change="umConf">${CONF_LEVELS.map(c => `<option ${m.confidentiality_level === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
        ${restrictedUi ? `<div class="field"><span class="label">Restricted to <span class="muted" style="font-weight:500">(optional – only these people can open it)</span></span><div class="restrict">${Object.values(PEOPLE).map(pp => `<label><input type="checkbox" data-change="umRestrict" value="${pp.id}" ${m.restricted.includes(pp.id) ? 'checked' : ''}> ${esc(pp.title || pp.name)}</label>`).join('')}</div></div>` : ''}
        <fieldset class="reg-box"><legend>Registry details</legend>
          <div class="three"><div class="field"><label for="um-date_received">Date Received <span class="req">*</span></label><input class="input" type="date" id="um-date_received" data-um="date_received" value="${esc(m.date_received)}"></div>
            <div class="field"><label for="um-serial_no">S/NO ${tip('Inward Register number. Leave blank and it is given the next number.')}</label><input class="input" id="um-serial_no" data-um="serial_no" inputmode="numeric" value="${esc(m.serial_no)}" placeholder="Auto"></div>
            <div class="field"><label for="um-folio_no">Folio No <span class="auto-chip">${ic('zap')} Automatic</span></label><input class="input auto-val" id="um-folio_no" value="${f ? esc(String(+nextFolio(f) + u.idx)) : 'Given when filed'}" readonly aria-readonly="true"></div></div>
          <span class="hint">${f ? `The folio is the next number in ${esc(f.name)}${n > 1 ? ' — each document takes the next one' : ''}.` : 'The folio is given when the letter is filed.'}</span></fieldset>
        ${u.err ? `<p class="form-err" role="alert">${esc(u.err)}</p>` : ''}
      </div>
    </div>`;
    foot = `<button class="btn btn-light" data-act="upBack">${ic('chevL')} Back</button><button class="btn btn-light" data-act="upCancel">Cancel</button>${f ? `<button class="btn btn-primary" data-act="upSave">${ic('check')} Save ${n > 1 ? plural(n, 'document') : 'document'}</button>` : `<button class="btn btn-outline" data-act="upSave">${ic('check')} Save only</button><button class="btn btn-primary" data-act="upSave" data-send="1">${ic('send')} Save and send to a Marking Officer</button>`}`;
  }
  const s2 = u.step !== 1;
  return head(`${plural(S.files.length, 'File')} · ${plural(total, 'Document')}${S.drafts.length ? ` · <a style="color:#fff;text-decoration:underline" href="#" data-act="openDrafts">${plural(S.drafts.length, 'draft')}</a>` : ''}`) + `
    <div class="upload-wrap">
      <div class="up-tabs" role="tablist">${[['single', 'file', 'Single Document'], ['bulk', 'layers', 'Bulk Upload'], ['email', 'mail', 'Import from Email'], ...(role() === 'registry' ? [['officers', 'users', 'From Officers'], ...(typeof isHrHead === 'function' && isHrHead() ? [] : [['outside', 'globe', 'From SAGAS']])] : [])].map(([k, i, l]) => `<button class="${u.tab === k ? 'on' : ''}" data-act="upTab" data-k="${k}" ${s2 ? 'disabled' : ''}>${ic(i)} <span>${l}</span></button>`).join('')}</div>
      ${u.tab === 'outside' && typeof outsideView === 'function' ? outsideView() : u.tab === 'officers' && typeof corrLists === 'function' ? `<section class="up-card glass up-officers"><div class="uo-h"><h2>Correspondence from officers</h2><p class="muted">Letters, memos, circulars and notices officers have started. Record each in the Inward Register and file it, then send it on.</p></div>${corrLists()}</section>` : `<section class="up-card glass">
        <div class="stepper"><span class="bar" style="width:${s2 ? 'calc(100% - 140px)' : '0'}"></span><div class="s on ${s2 ? 'done' : ''}"><i>${s2 ? ic('check') : '1'}</i>${{ email: 'Find Emails' }[u.tab] || 'Upload'}</div><div class="s ${s2 ? 'on' : ''}"><i>2</i>Details</div></div>
        ${step}
        <div class="up-foot">${foot}</div>
      </section>`}
    </div>`;
}
function runAI() {
  const u = ui.upload; u.step = 'ai'; u.phase = 0; render();
  const tick = () => {
    if (ui.upload !== u || u.step !== 'ai') return;
    u.phase++;
    if (u.phase >= 4) { const f = getFile(u.fileId); u.metas = u.files.map(x => aiExtract(x, f)); u.idx = 0; u.err = ''; u.step = 2; render(); toast('Details filled in from the document – check them before saving'); return; }
    if (parseHash().parts[0] === 'upload') render();
    setTimeout(tick, 700);
  };
  setTimeout(tick, 700);
}
function filedModal(f, docs) {
  const one = docs.length === 1, d = docs[0];
  closeModal();
  const o = document.createElement('div'); o.className = 'overlay'; o.id = 'overlay';
  o.innerHTML = `<div class="modal confirm" role="dialog" aria-modal="true" aria-labelledby="fd-t"><span class="ic ok">${ic('check')}</span><h3 id="fd-t">Document${one ? '' : 's'} filed</h3>
    <p>${one ? `“${esc(d.title)}” is now folio ${esc(d.folio)} in ${esc(f.name)}.` : `${docs.length} documents are now folios ${esc(docs[0].folio)}–${esc(docs[docs.length - 1].folio)} in ${esc(f.name)}.`}</p>
    <div class="row"><button class="btn btn-outline" data-act="upDash">Back to dashboard</button><button class="btn btn-primary" data-act="upGoFile" data-f="${f.id}" data-d="${d.id}">${ic('folder')} Proceed to file</button></div>
    ${one ? `<button class="link-btn" data-act="upSign" data-f="${f.id}" data-d="${d.id}">${ic('stamp')} Sign or stamp it first</button>` : ''}</div>`;
  document.body.appendChild(o); o.querySelector('.btn-primary').focus();
}

/* ==========================================================================
   User guide & settings
   ========================================================================== */
function viewGuide() {
  const mode = ui.guideMode || 'guide';
  const sw = `<div class="qb qb-seg qb-manual-switch" role="group" aria-label="User Manual"><button type="button" aria-pressed="${mode === 'guide'}" data-act="guideMode" data-k="guide">${ic('book')} Guide</button><button type="button" aria-pressed="${mode === 'tour'}" data-act="guideMode" data-k="tour">${ic('play')} Tutorial mode</button></div>`;
  if (mode === 'tour') {
    return pageHead({ crumbs: [['User Manual']], title: 'User Manual', sub: 'Tutorial mode walks you through each journey on the real screens.' }) + `
      <div class="manual-wrap">${sw}
      <section class="tour-list">${TUTORIAL.map((j, n) => `<article class="tour-card glass">
        <button class="tour-thumb" data-act="tutPage" data-id="${j.id}" aria-label="Screenshots of ${esc(j.title)}"><img src="${tutShot(j.steps[0])}" alt="" loading="lazy"></button>
        <div class="tour-card__b"><span class="chip t-blue">${esc(j.who)}</span><h3>${esc(j.title)}</h3><p>${plural(j.steps.length, 'step')} · ${esc(j.summary)}</p>
          <div class="tour-card__btns"><button class="btn btn-primary btn-sm" data-act="tourStart" data-id="${j.id}">${ic('play')} Start</button><button class="btn btn-light btn-sm" data-act="tutPage" data-id="${j.id}">${ic('image')} Screenshots</button></div></div>
      </article>`).join('')}</section>
      <a class="btn btn-outline open-tut" href="#/tutorial">${ic('book')} Open the full tutorial</a></div>`;
  }
  const t = ui.guideQ.trim().toLowerCase();
  const strip = h => h.replace(/<[^>]+>/g, ' ').toLowerCase();
  const secs = GUIDE.filter(g => !t || g.title.toLowerCase().includes(t) || strip(g.body).includes(t));
  const re = t ? new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi') : null;
  const hl = h => re ? h.replace(/>([^<]+)</g, (m, txt) => '>' + txt.replace(re, x => `<mark>${x}</mark>`) + '<') : h;
  return pageHead({ crumbs: [['User Manual']], title: 'User Manual', sub: 'How to use EDRMS, role by role.', right: `<label class="input-icon" style="min-width:260px">${ic('search')}<input class="input" id="guide-q" data-input="guideQ" value="${esc(ui.guideQ)}" placeholder="Search the guide…"><span class="sr">Search the guide</span></label>` }) + `
    <div class="manual-wrap">${sw}
    <div class="guide">
      <nav class="guide-toc glass">${GUIDE.map(g => `<a href="#" data-act="guideGo" data-id="${g.id}">${ic(g.icon)} ${g.title}</a>`).join('')}</nav>
      <div class="guide-body glass">${secs.length ? secs.map(g => `<article id="g-${g.id}"><h2><span class="ic">${ic(g.icon)}</span>${g.title}</h2>${hl(g.body)}</article>`).join('') : '<p class="muted">Nothing in the guide matches that. Try Q-BITS AI → Chat.</p>'}</div>
    </div></div>`;
}
/* ==========================================================================
   Tutorial page (/tutorial): every journey, step by step, with screenshots
   ========================================================================== */
const tutShot = st => `assets/tutorial/${st.id}.webp`;
function viewTutorial(id) {
  const J = TUTORIAL.find(j => j.id === id) || TUTORIAL[0], n = TUTORIAL.indexOf(J), next = TUTORIAL[n + 1];
  return pageHead({ crumbs: [['User Manual', '#/guide'], ['User Tutorial']], title: 'User Tutorial', sub: 'The main journeys in EDRMS, with a screenshot of every step.', back: ['Back to User Manual', '#/guide'] }) + `
    <div class="tut-page">
      <nav class="tut-nav glass" aria-label="Journeys">${TUTORIAL.map(j => `<a href="#/tutorial/${j.id}" class="${j === J ? 'on' : ''}" ${j === J ? 'aria-current="page"' : ''}><span class="mi">${ic(j.icon)}</span><span><b>${esc(j.title)}</b><small>${esc(j.who)} · ${plural(j.steps.length, 'step')}</small></span></a>`).join('')}</nav>
      <div class="tut-main">
        <section class="tut-intro glass"><div><span class="chip t-blue">${esc(J.who)}</span><h2>${esc(J.title)}</h2><p>${plural(J.steps.length, 'step')} · ${esc(J.summary)}.${J.role && J.role !== role() ? ` Starting it signs you in as the ${esc(J.who)} demo account.` : ''}</p></div>
          <button class="btn btn-primary" data-act="tourStart" data-id="${J.id}">${ic('play')} Walk me through it</button></section>
        ${J.steps.map((st, k) => `<article class="tut-step card" id="ts-${st.id}">
          <div class="tut-step__t"><span class="n">${k + 1}</span><div><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p>
            <button class="link-btn" data-act="tourStart" data-id="${J.id}" data-step="${k}">${ic('arrowR')} Try this step in the system</button></div></div>
          <button class="tut-step__shot" data-act="tutZoom" data-src="${tutShot(st)}" data-title="${esc(st.title)}" aria-label="Enlarge screenshot: ${esc(st.title)}"><img src="${tutShot(st)}" alt="Screenshot: ${esc(st.title)}" loading="lazy"></button>
        </article>`).join('')}
        ${next ? `<a class="tut-next glass" href="#/tutorial/${next.id}"><span>Next</span><b>${esc(next.title)} ${ic('arrowR')}</b></a>` : `<a class="tut-next glass" href="#/guide"><span>Finished</span><b>Back to the User Manual ${ic('arrowR')}</b></a>`}
      </div>
    </div>`;
}
/* Start the Q-BITS Tour on the live screens. Role journeys sign in as that demo account first. */
function startTour(id, step = 0) {
  const J = TUTORIAL.find(j => j.id === id); if (!J || !window.QBits) return;
  closeModal(); setFab(false);
  if (J.role && J.role !== role()) { S.session = J.role; save(); toast(`Signed in as ${person(ACCOUNTS[J.role]).name} (${ROLE_LABEL[J.role]}) for this tutorial`); }
  const by = st => S.files.find(f => !f.draft && f.stage === st && (st !== 'marking' || f.withUser === meId()) && (st !== 'action' || f.withUser === meId()))?.id || S.files.find(f => !f.draft && f.stage === st)?.id || S.files[0].id;
  const ids = { reg: by('registry'), mk: by('marking'), ac: by('action'), ra: by('returned_action') };
  const journey = { id: J.id, title: J.title, steps: J.steps.map(st => ({ ...st, shot: tutShot(st), path: st.path.replace(/\{(\w+)\}/g, (_, k) => ids[k]) })) };
  render();
  QBits.tour(journey, { step, navigate: p => go('#' + p), location: () => '/' + parseHash().parts.join('/') });
}

/* Settings — header card with Dark mode, a row of tab pills, then one panel per tab */
const emailOf = p => p.email || `${p.name.toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/\s+/g, '.')}@health.go.ke`;
const SET_TABS = () => [
  ...(role() === 'registry' ? ADMIN_TABS : []),
  ['users', 'users', 'User Management'],
  ['prefs', 'settings', 'Preferences'],
  ['registries', 'building', 'Registries'],
  ['accounts', 'mail', 'External Accounts'],
  ...(role() === 'registry' ? [['senders', 'send', 'Mail Senders'], ['records', 'layers', 'Files & Records']] : []),
  ['profile', 'user', 'My Profile'],
  ['away', 'calendar', 'Out of office'],
  ['issues', 'scan', 'Reported Issues'],
  ['demo', 'refresh', 'Demo data'],
];
function viewSettings(q = {}) {
  const p = me(), reg = role() === 'registry';
  const tabs = SET_TABS(), tab = tabs.some(t => t[0] === q.tab) ? q.tab : (tabs.some(t => t[0] === ui.setTab) ? ui.setTab : tabs[0][0]);
  ui.setTab = tab;
  const head = (i, t, right = '') => `<div class="set-ph"><h2>${ic(i)} ${t}</h2>${right}</div>`;
  let body = '';
  if (ADMIN_TABS.some(t => t[0] === tab)) body = adminTab(tab, head);
  else if (tab === 'prefs') body = prefsTab(head);
  else if (tab === 'away' && typeof oooTab === 'function') body = oooTab(head);
  else if (tab === 'users') {
    const ppl = Object.values(PEOPLE).sort(byDesig);
    body = head('users', 'User Management', `<a class="btn btn-dark set-ext" href="#/settings?tab=users" data-act="qbitsUsers">${ic('settings')} Manage in Q-BITS</a>`)
      + `<p class="set-note">Users, roles and departments come from the Q-BITS ERP. Change them there; EDRMS picks them up when the person next signs in.</p>
      <div class="user-grid">${ppl.map(x => { const u = (S.userInfo || {})[x.id] || {}; return `<div class="user-card">${avatar(x.id, 'av-lg')}<div><b>${esc(x.name)}</b><small>${esc(u.email || emailOf(x))} · ${esc(x.title)}</small>${u.phone ? `<small>${ic('phone')} ${esc(u.phone)}</small>` : ''}<span class="chip ghost">${ROLE_LABEL[x.role] || 'Officer'} · ${esc(regName(x.registry) || x.dept || '')}</span></div>${reg ? `<button class="btn btn-light btn-icon btn-xs" data-act="userEdit" data-id="${x.id}" aria-label="Edit ${esc(x.name)}" title="Edit user">${ic('pen')}</button>` : ''}</div>`; }).join('')}</div>`;
  } else if (tab === 'registries') {
    body = head('building', 'Registries', reg ? `<button class="btn btn-primary btn-sm" data-act="regAdd">${ic('plus')} New registry</button>` : '')
      + `<div class="user-grid">${REGISTRIES.map(r => { const fs = S.files.filter(f => f.registry === r.id && !f.draft); const off = Object.values(PEOPLE).filter(x => x.role === 'registry' && x.registry === r.id);
        return `<div class="user-card reg-card"><span class="rc-ic">${ic('building')}</span><div><b>${esc(r.name)}</b><small>${plural(fs.length, 'file')} · ${plural(fs.reduce((a, f) => a + liveDocs(f).length, 0), 'document')}</small><span class="chip ghost">${off.length ? 'Officer: ' + off.map(o => esc(o.name)).join(', ') : 'No registry officer'}</span></div><a class="btn btn-light btn-xs" href="#/files?r=${r.id}">Open</a></div>`; }).join('')}</div>`;
  } else if (tab === 'accounts') {
    const mb = ui.upload?.mbx || {};
    body = head('mail', 'External Accounts') + `<p class="set-note">Connect a mailbox so you can import letters that arrive by email. Only what you search for is read – nothing else in your inbox is touched, and nothing is sent or changed.</p>
      <div class="mbx">${[['gmail', 'Gmail'], ['outlook', 'Outlook / Microsoft 365']].map(([k, l]) => `<div class="mbx-card card"><span class="mbx-ic">${ic('mail')}</span><div><b>${l}</b><small>${mb[k] ? `Connected · ${esc(emailOf(p))}` : 'Not connected'}</small></div><button class="btn ${mb[k] ? 'btn-light' : 'btn-outline'} btn-sm" data-act="mbxToggle" data-k="${k}">${mb[k] ? 'Disconnect' : 'Connect'}</button></div>`).join('')}</div>`;
  } else if (tab === 'senders') {
    body = head('send', 'Mail Senders', `<a class="btn btn-primary btn-sm" href="#/senders">${ic('users')} Manage senders</a>`) + `<p class="set-note">The names used in the Inward and Outward Registers. ${S.senders.filter(x => x.on).length} in use, ${S.senders.filter(x => !x.on).length} switched off.</p>
      <div class="user-grid">${S.senders.filter(x => x.on).slice(0, 8).map(x => `<div class="user-card"><span class="rc-ic">${ic('building')}</span><div><b>${esc(x.name)}</b><small>${esc(x.kind || x.type || 'Sender')}</small></div></div>`).join('')}</div>`;
  } else if (tab === 'records') {
    body = head('layers', 'Files & Records', `<a class="btn btn-primary btn-sm" href="#/records">${ic('layers')} Open Files & Records</a>`) + `<p class="set-note">Opening, closing and disposing of files, and their retention. New files and closing are approved by the ${DIRECTOR_RECORDS}; a new volume needs no approval.</p>
      <div class="field set-max"><label for="set-maxf">Maximum folios per volume</label><div class="set-max-row"><input class="input" type="number" min="20" max="1000" id="set-maxf" value="${maxFolios()}" ${reg ? '' : 'disabled'}><button class="btn btn-light btn-sm" data-act="setMaxFolios" ${reg ? '' : 'disabled'}>${ic('check')} Save</button></div><span class="hint">When a volume reaches this many folios it is full: nothing more can be filed in it, and a new volume is opened.</span></div>
      <div class="user-grid">${[['folderPlus', 'Open a file', `${S.recReqs.filter(x => x.type === 'OPEN').length} requests`], ['lock', 'Close a file', `${S.recReqs.filter(x => x.type === 'CLOSE').length} requests`], ['trash', 'Dispose of a file', `${S.recReqs.filter(x => x.type === 'DISPOSE').length} requests`], ['scan', 'File census', `${(S.censuses || []).length} censuses`]].map(([i, l, n]) => `<a class="user-card" href="#/records"><span class="rc-ic">${ic(i)}</span><div><b>${l}</b><small>${n}</small></div></a>`).join('')}</div>`;
  } else if (tab === 'profile') {
    body = head('user', 'My Profile', `<button class="btn btn-light btn-sm" data-act="changePw">${ic('lock')} Change password</button>`) + `<div class="prof">${avatar(meId(), 'av-xl')}<div><b>${esc(p.name)}</b><span>${esc(p.title)}</span><small>${esc(emailOf(p))}</small></div></div>
      <dl class="kv"><dt>Department</dt><dd>${esc(p.dept)}</dd><dt>Registry</dt><dd>${regName(p.registry)}</dd><dt>Role (from ERP)</dt><dd>${ROLE_LABEL[role()]}</dd><dt>Data scope</dt><dd>${role() === 'registry' ? 'All registries' : 'Files sent to you and the ones you have worked on'}</dd></dl>`;
  } else if (tab === 'issues') {
    body = head('scan', 'Reported Issues', `<button class="btn btn-light btn-sm" data-act="fabCapture">${ic('scan')} Capture screen</button>`) + (S.issues.length ? S.issues.map(x => `<div class="card issue-row">${x.img ? `<img src="${x.img}" alt="Screenshot of the reported issue">` : ''}<div><span class="chip ${x.type === 'Error' ? 't-red' : x.type === 'Question' ? 't-blue' : 't-green'}">${esc(x.type)}</span><p>${esc(x.text || '')}</p><small class="muted">${ago(x.at)}</small></div></div>`).join('') : `<p class="set-note">Nothing reported yet. Use Q-BITS AI › Capture Screen to report a problem with a picture of the page.</p>`);
  } else {
    body = head('refresh', 'Demo data') + `<p class="set-note">Everything you do in this mockup is kept in this browser only. Reset to start the journeys again.</p><button class="btn btn-light" data-act="reset">${ic('refresh')} Reset demo data</button>`;
  }
  const curT = tabs.find(t => t[0] === tab);
  return pageHead({ crumbs: [['Settings', '#/settings'], [curT[2]]], title: 'Settings', sub: curT[2], back: ['Back to Overview', '#/'],
      right: `<div class="set-dark"><span>Dark mode</span>${themeToggle()}</div>` }) + `
    <nav class="set-tabs" aria-label="Settings sections">${tabs.map(([k, i, l]) => `<a class="set-tab ${k === tab ? 'on' : ''}" href="#/settings?tab=${k}" ${k === tab ? 'aria-current="page"' : ''}>${ic(i)} ${l}</a>`).join('')}</nav>
    <section class="set-panel glass">${body}</section>`;
}

/* ==========================================================================
   Modals
   ========================================================================== */
function modal(html, cls = '', focus) {
  closeModal();
  const o = document.createElement('div'); o.className = 'overlay'; o.id = 'overlay';
  o.innerHTML = `<div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div>`;
  o.addEventListener('mousedown', e => { if (e.target === o) closeModal(); });
  document.body.appendChild(o);
  const first = (focus && o.querySelector(focus)) || o.querySelector('input:not([type=hidden]):not([type=checkbox]):not(.sr), textarea');
  first?.focus({ preventScroll: true });
}
function closeModal() { $('#overlay')?.remove(); $('#drawer')?.remove(); }
const mHead = (icon, title, sub) => `<div class="modal-h">${icon ? `<span class="mh-ic">${ic(icon)}</span>` : ''}<div><h3>${title}</h3>${sub ? `<p>${sub}</p>` : ''}</div><button class="btn btn-light btn-icon btn-sm x" data-act="close" aria-label="Close">${ic('x')}</button></div>`;
const peopleOpts = (filter, sel) => Object.values(PEOPLE).filter(filter).sort(byDesig).map(p => `<option value="${p.id}" ${sel === p.id ? 'selected' : ''}>${esc(p.title || p.name)}</option>`).join('');
/* Messages show as a banner under the top bar and stay until closed, or until the next message or page replaces them */
function toast(text) { ui.banner = { text, born: Date.now(), shownOn: location.hash.split('?')[0] }; placeBanner(); }
function placeBanner() {
  $$('.note-banner').forEach(b => b.remove());
  const B = ui.banner; if (!B) return;
  const el = document.createElement('div'); el.className = 'note-banner'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.innerHTML = `${ic('checkCircle')}<span>${esc(B.text)}</span><button type="button" class="nb-x" data-act="bannerClose" aria-label="Close message">${ic('x')}</button>`;
  const head = $('.main > .topbar, .main > .phead, .main > header');
  if (head) head.after(el); else { el.classList.add('floating'); document.body.appendChild(el); }
}

/* --- New File: form on the left, the real cover on the right --- */
function nfFile() {
  const nf = ui.newFile;
  return { id: 'nf', name: nf.name || 'Subject of the file', ref: nf.ref || '', vol: nf.vol, type: 'original', cover: { color: nf.color, dept: nf.dept, h1: nf.h1, h2: nf.h2 }, movements: [] };
}
/* Volumes: the next volume number of a file, and a new-volume form filled from the file it continues */
const nextVol = f => String(Math.max(...S.files.filter(x => x.ref && x.ref === f.ref).map(x => parseInt(x.vol, 10) || 1), parseInt(f.vol, 10) || 1) + 1);
function volFrom(b) { Object.assign(ui.newFile, { type: 'volume', base: b.id, name: b.name, ref: b.ref, vol: nextVol(b), color: b.cover?.color || 'blue', dept: b.cover?.dept || '', h1: b.cover?.h1 || '', h2: b.cover?.h2 || '', reg: b.registry, conf: b.confidentiality, visibility: b.visibility || 'organization', err: '' }); }
const VIS_LABEL = { organization: 'Organization', department: 'Department', personal: 'Personal' };
/* Who can see a file, as set in New File: everyone, one department, or only the person who made it */
const canSee = f => f.visibility === 'personal' ? f.createdBy === meId() : f.visibility === 'department' ? (f.scopeDept || '') === me().dept || f.createdBy === meId() || role() === 'registry' : true;
function newFileModal() {
  if (!ui.newFile && ui.pick) delete ui.pick.nf;
  const nf = ui.newFile || (ui.newFile = { type: 'file', base: '', color: 'blue', visibility: 'organization', name: '', vol: '', ref: '', series: '', desc: '', dept: '', h1: '', h2: '', reg: me().registry || 'main', conf: 'Restricted', cab: '', shelf: '', parent: '', scopeDept: me().dept || '', req: '', err: '' });
  const vol = nf.type === 'volume', base = vol && nf.base && getFile(nf.base), parent = nf.parent && getFile(nf.parent), ty = false;
  const reqs = S.recReqs.filter(q => q.type === 'OPEN' && q.status === 'Approved' && !q.fileId);
  const inp = (k, ph, label) => `<input class="input" id="nf-${k}" data-nf="${k}" value="${esc(nf[k])}" placeholder="${ph}" aria-label="${label}">`;
  modal(`${mHead('folderPlus', vol ? 'New volume' : 'New File', vol ? 'Continue a full file in a new volume. No approval is needed.' : 'Open a new file once its opening is approved. The cover you set up here is the one used on the file.')}
    <div class="modal-b"><div class="nf"><div style="display:grid;gap:16px">
      <div class="mstep"><div class="mstep-h"><i>1</i> Reason for opening a file <span class="req">*</span></div>
        <div class="choice-row nf-why" role="radiogroup" aria-label="Reason for opening a file">${[['file', OPEN_NEW, 'Needs the approval of the ' + DIRECTOR_RECORDS + '.', 'folderPlus'], ['volume', OPEN_FULL(), 'Opens a new volume straight away – no approval.', 'layers']].map(([k, l, sub, i]) => `<button class="choice ${nf.type === k ? 'on' : ''}" role="radio" aria-checked="${nf.type === k}" data-act="nfType" data-k="${k}">${ic(i)}<b>${l}</b>${sub}</button>`).join('')}</div>
        ${vol ? `<div class="field"><label for="nf-base">File that exceeds ${maxFolios()} folios <span class="req">*</span></label><select class="select" id="nf-base" data-change="nfBase"><option value="">Choose the file…</option>${S.files.filter(f => !f.draft && f.state !== 'Disposed').map(f => `<option value="${f.id}" ${nf.base === f.id ? 'selected' : ''}>${esc(f.name)} — ${esc(f.ref)} · Vol. ${esc(f.vol)}${liveDocs(f).length >= maxFolios() ? ' (full)' : ''}</option>`).join('')}</select>
            <span class="hint">${ic('info')} A new volume is the exception: it opens straight away, without approval. It keeps the subject, reference and confidentiality of the file.</span></div>
          ${base ? `<p class="form-note">${ic('layers')} Opens <b>${esc(base.name)}</b> <span class="mono">${esc(base.ref)}</span> · <b>Vol. ${esc(nextVol(base))}</b>. Vol. ${esc(base.vol)} has ${plural(liveDocs(base).length, 'folio')} of ${maxFolios()}.</p>` : ''}`
        : `<p class="muted nf-lead">Start with the class, then the sub-class (if it has one), then the subject of the file. Pick a subject from the plan or type a new one – the reference number follows.</p>
          ${planPicker('nf', 'new')}
          ${(() => { const leaf = planLeaf('nf'); if (!leaf) return ''; const cur = planCurrent(leaf), q = S.recReqs.find(x => x.type === 'OPEN' && x.planRef === leaf && !x.fileId && x.status !== 'Rejected');
            return cur ? `<div class="instruction">${ic('folder')}<div><b>This file is already open</b> – ${esc(cur.name)} Vol. ${esc(cur.vol)}. <a href="#/file/${cur.id}" data-act="close">Open it</a>, or if it exceeds ${maxFolios()} folios choose <b>${OPEN_FULL()}</b> above.</div></div>`
              : q && q.status === 'Approved' ? `<p class="form-note ok">${ic('checkCircle')}<span>Approved by the ${DIRECTOR_RECORDS} on ${fmtDay(q.decision)}. Create the file now.</span></p>`
              : q ? `<p class="form-note">${ic('clock')}<span>Waiting for the ${DIRECTOR_RECORDS} to approve it (sent ${fmtDay(q.at)}).</span></p>`
              : `<p class="form-note">${ic('info')}<span>Every new file is approved by the ${DIRECTOR_RECORDS} first. Press <b>Send for approval</b>; once approved, open this form again to create it.</span></p>`; })()}
          <div class="two" style="grid-template-columns:2fr 1fr"><div class="field"><label for="nf-name">Name / Subject</label>${inp('name', 'Filled in from the file plan', 'Name')}</div><div class="field"><label for="nf-vol">Volume</label>${inp('vol', 'e.g., 1', 'Volume')}</div></div>
          <div class="two"><div class="field"><label for="nf-ref">Reference No.</label><input class="input mono" id="nf-ref" value="${esc(nf.ref)}" placeholder="From the file plan" aria-label="Reference number" readonly></div>
            <div class="field"><label for="nf-max">Maximum folios per volume</label><input class="input" type="number" min="10" max="1000" id="nf-max" data-nf="max" value="${esc(nf.max || maxFolios())}"><span class="hint">When it is full, the next volume opens automatically.</span></div></div>
          <div class="field"><label for="nf-desc">Description <span class="muted" style="font-weight:500">(optional)</span></label><textarea class="textarea" id="nf-desc" data-nf="desc" placeholder="What this file contains">${esc(nf.desc)}</textarea></div>`}
      </div>
      <div class="mstep"><div class="mstep-h"><i>2</i> File cover <small>See it take shape on the right</small></div>
        <div class="field"><label for="nf-dept">Department</label>${inp('dept', 'e.g., HQS - Administration', 'Department')}<span class="hint">Written on the "Department" line of the cover.</span></div>
        <div class="field"><span class="label">Cover colour</span><div class="swatches" id="nf-sw">${swatches(nf.color, 'nfColour')}</div><div class="sw-name" id="nf-swname">${coverColour(nf.color).name}</div></div>
        <div class="field"><span class="label">Header wording <span class="muted" style="font-weight:500">(optional)</span></span><div class="two">${inp('h1', 'Republic of Kenya', 'First header line')}${inp('h2', 'Ministry of Health', 'Second header line')}</div><span class="hint">Leave both empty to use the usual wording. Fill them only for a file that differs, for example a county government.</span></div>
      </div>
      <div class="mstep"><div class="mstep-h"><i>3</i> Where it sits and who can see it</div>
        <div class="field"><label for="nf-parent">Parent File <span class="muted" style="font-weight:500">(optional — leave empty to create at root)</span></label><select class="select" id="nf-parent" data-nf="parent"><option value="">Root (no parent)</option>${S.files.map(f => `<option value="${f.id}" ${nf.parent === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}</select></div>
        ${parent ? `<p class="form-note">${ic('info')} Scope inherited from parent: <span class="chip t-neutral">${esc(VIS_LABEL[parent.visibility || 'organization'])}</span></p>` : `<span class="label">Who can see it</span>
<div class="choice-row">${[['organization', 'Organization', 'Visible to everyone', 'building'], ['department', 'Department', 'Visible to your department', 'users'], ['personal', 'Personal', 'Visible only to you', 'user']].filter(([k]) => !(ty && k === 'personal')).map(([k, l, s, i]) => `<button class="choice ${nf.visibility === k ? 'on' : ''}" data-act="nfVis" data-k="${k}">${ic(i)}<b>${l}</b>${s}</button>`).join('')}</div>
        ${nf.visibility === 'department' ? `<div class="field"><label for="nf-sdept">Department <span class="req">*</span></label><select class="select" id="nf-sdept" data-change="nfScopeDept"><option value="">-- Select Department --</option>${DEPARTMENTS.map(d => `<option ${nf.scopeDept === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select></div>` : ''}`}
        <div class="field"><label for="nf-conf">Confidentiality Level</label><select class="select" id="nf-conf" data-nf="conf" ${ty ? 'disabled' : ''}>${CONF_LEVELS.map(x => `<option ${nf.conf === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      </div>
      <div class="mstep"><div class="mstep-h"><i>4</i> Physical location <small>(optional)</small></div>
        <div class="field"><label for="nf-reg">Registry</label><select class="select" id="nf-reg" data-nf="reg">${REGISTRIES.map(r => `<option value="${r.id}" ${nf.reg === r.id ? 'selected' : ''}>${r.name}</option>`).join('')}</select></div>
        <div class="two">${inp('cab', 'Cabinet', 'Cabinet')}${inp('shelf', 'Shelf', 'Shelf')}</div>
      </div>
    </div>
    <aside class="nf-preview"><div class="h">${ic('book')} Cover preview<small>Check it before you create the file</small></div><div id="nf-cover">${coverHTML(nfFile())}</div>
      <p class="hint">${ic('info')} ${vol ? 'The new volume number shows on the cover.' : 'The reference number appears once you choose the file from the file plan.'}</p></aside>
      ${nf.err ? `<p class="form-err" role="alert" style="grid-column:1/-1">${esc(nf.err)}</p>` : ''}
    </div></div>
    <div class="modal-f"><button class="btn btn-light" data-act="nfCancel">Cancel</button>${vol ? '' : `<button class="btn btn-outline" data-act="createFile" data-draft="1">${ic('fileEdit')} Save as draft</button>`}${!vol && planLeaf('nf') && !planCurrent(planLeaf('nf')) && !S.recReqs.some(x => x.type === 'OPEN' && x.planRef === planLeaf('nf') && !x.fileId && x.status === 'Approved') ? `<button class="btn btn-primary" data-act="nfSendApproval" ${S.recReqs.some(x => x.type === 'OPEN' && x.planRef === planLeaf('nf') && !x.fileId && x.status === 'Awaiting approval') ? 'disabled' : ''}>${ic('send')} Send for approval</button>` : `<button class="btn btn-primary" data-act="createFile">${ic(vol ? 'layers' : 'folderPlus')} ${vol ? 'Open new volume' : 'Create File'}</button>`}</div>`, 'xwide', vol ? '#nf-base' : '#nf-name');
}
const paintNf = () => { const c = $('#nf-cover'); if (c) c.innerHTML = coverHTML(nfFile()); };

/* --- Registry: send file --- */
function sendModal(f, to) {
  const isMark = to === 'marking';
  if (isMark) return submitMarkingModal(f);
  modal(`${mHead('send', isMark ? 'Send to Marking Officer' : 'Send to Action Officer', `${esc(f.name)} · ${esc(f.ref)}`)}
    <div class="modal-b">
      ${!isMark && f.instruction ? `<div class="instruction" style="margin:0">${ic('sticky')}<div><b>Marked to ${esc(person(f.markedTo).name)}</b> – ${esc(f.instruction)}</div></div>` : ''}
      <div class="field"><label for="sd-to">Officer to see</label><select class="select" id="sd-to">${peopleOpts(p => p.role === (isMark ? 'marking' : 'action'), isMark ? 'vera' : (f.markedTo || 'virah'))}</select></div>
      <div class="field"><label for="sd-note">Minute <span class="muted" style="font-weight:500">(optional)</span></label><textarea class="textarea" id="sd-note" placeholder="${isMark ? 'e.g. PS to see' : 'e.g. Follow instructions from the Marking Officer'}"></textarea></div>
      <p class="hint" style="margin:0">The movement sheet on the cover will record today's date, you, and the officer to see.</p>
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmSend" data-id="${f.id}" data-to="${to}">${ic('send')} Send file</button></div>`);
}
/* --- Registry: submit to the Marking Officer, choosing the letters they can see (live FileRoutingSubmit) --- */
function submitMarkingModal(f) {
  const docs = [...liveDocs(f)].sort(byFolio);
  const kept = new Set(f.keptBack || []);
  modal(`${mHead('send', 'Submit to Marking Officer', `${esc(f.name)} · ${esc(f.ref)}`)}
    <div class="modal-b">
      <p class="form-note">${ic('info')} Only the electronic file is sent - the paper file does not move with it.</p>
      <div class="field"><span class="label">Choose the letters <span class="muted" style="font-weight:500">– letters the Marking Officer can see</span></span>
        ${docs.length ? `<div class="pick-list">${docs.map(d => `<label class="pick ${kept.has(d.id) ? 'off' : ''}"><input type="checkbox" data-change="smPick" value="${d.id}" ${kept.has(d.id) ? '' : 'checked'}><span class="fno">F.${esc(d.folio)}</span><span><b>${esc(d.title)}</b><small>${esc(d.from || '')} · ${fmtDay(d.date)}</small><em>Kept back - the Marking Officer will not see it</em></span></label>`).join('')}</div>` : '<p class="muted">This file has no documents you can send.</p>'}</div>
      <div class="field"><label for="sd-to">Send to</label><select class="select" id="sd-to"><option value="">The Marking Officer role</option>${peopleOpts(p => p.role === 'marking', '')}</select><span class="hint">Leave blank to send it to the Marking Officer role.</span></div>
      <div class="field"><label for="sd-note">Comments <span class="muted" style="font-weight:500">(optional)</span></label><textarea class="textarea" id="sd-note" placeholder="e.g. PS to see"></textarea></div>
      <p class="form-err" id="sm-err" role="alert" hidden></p>
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmSend" data-id="${f.id}" data-to="marking" ${docs.length ? '' : 'disabled'}>${ic('send')} Yes, send it</button></div>`, '', '#sd-to');
}
/* --- Registry: send letters outside the organisation (recorded in the Outward Mail Register) --- */
function sendOutsideModal(f, only) {
  const letters = [...liveDocs(f)].sort(byFolio).reverse();
  const pre = only ? [only] : letters.filter(d => d.kind === 'response' && !S.dispatch[d.id]).map(d => d.id);
  const recips = S.senders.filter(x => x.on);
  modal(`${mHead('send', 'Send outside the Ministry', 'Each letter you send is added to the Outward Mail Register.')}
    <div class="modal-b">
      <div class="field"><label for="so-to">Send to <span class="req">*</span></label><input class="input" id="so-to" list="so-senders" placeholder="Search the senders…" autocomplete="off"><datalist id="so-senders">${recips.map(x => `<option value="${esc(x.name)}"></option>`).join('')}</datalist>
        <span class="hint">Only people who are already senders in the Inward Mail Register. Add a name on <a href="#/senders" data-act="close">Mail Senders</a>.</span></div>
      <div class="three"><div class="field"><label for="so-date">Date sent</label><input class="input" type="date" id="so-date" value="${now().slice(0, 10)}"></div>
        <div class="field"><label for="so-ref">Our reference</label><input class="input mono" id="so-ref" value="${esc(f.ref)}"></div>
        <div class="field"><label for="so-how">How</label><select class="select" id="so-how">${['Hand delivery', 'Courier', 'Email', 'Post'].map(x => `<option>${x}</option>`).join('')}</select></div></div>
      <div class="field"><span class="label">Letters being sent</span>
        <div class="pick-list">${letters.map(d => `<label class="pick"><input type="checkbox" name="so-l" value="${d.id}" ${pre.includes(d.id) ? 'checked' : ''}><span class="fno">F.${esc(d.folio)}</span><span><b>${esc(d.title)}</b><small>${d.kind === 'response' ? 'Response' : esc(d.from || '')} · ${fmtDay(d.date)}${S.dispatch[d.id] ? ' · already sent' : ''}</small></span></label>`).join('')}</div></div>
      <div class="field"><label for="so-rem">Remarks <span class="muted" style="font-weight:500">(optional)</span></label><input class="input" id="so-rem"></div>
      <p class="form-err" id="so-err" role="alert" hidden></p>
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="sendOutsideSave" data-id="${f.id}">${ic('send')} Send letters</button></div>`, '', '#so-to');
}

/* --- Marking officer: mark file --- */
function markModal(f) {
  const lastDoc = [...liveDocs(f)].sort(byFolio).pop();
  modal(`${mHead('pen', 'Mark the file', 'Say what should be done and who should do it. The file then goes back to the Registry.')}
    <div class="modal-b">
      <div class="field"><label for="mk-to">Action Officer</label><select class="select" id="mk-to">${peopleOpts(p => p.role === 'action', 'virah')}</select></div>
      <div class="field"><label for="mk-ins">Instruction <span class="req">*</span></label><textarea class="textarea" id="mk-ins" placeholder="e.g. Head NVS – please prepare a response by Friday"></textarea></div>
      <div class="field"><label for="mk-sticky">Sticky note for the officer <span class="muted" style="font-weight:500">(optional)</span></label><input class="input" id="mk-sticky" placeholder="e.g. Urgent"></div>
      <div class="field"><label for="mk-folio">Write the minute on</label><select class="select" id="mk-folio">${liveDocs(f).map(d => `<option value="${d.id}" ${lastDoc && d.id === lastDoc.id ? 'selected' : ''}>Folio ${esc(d.folio)} – ${esc(d.title)}</option>`).join('')}</select>
        <span class="hint">Saved with your signature as the next minute on that letter (each letter's minutes start at I). You can move it on the page afterwards.</span></div>
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmMark" data-id="${f.id}">${ic('undo')} Return to Registry</button></div>`);
}
/* --- Sticky note --- */
const stickySwatches = () => STICKY_COLOURS.map(c => `<button class="sw ${ui.stickyColor === c.id ? 'on' : ''}" style="background:${c.c};color:#333" data-act="snColour" data-v="${c.id}" aria-label="${c.id}">${ui.stickyColor === c.id ? ic('check') : ''}</button>`).join('');
function stickyModal(f, d) {
  const others = Object.values(PEOPLE).filter(p => p.id !== meId());
  modal(`${mHead('sticky', 'Sticky note', `Folio ${esc(d.folio)} · ${esc(d.title)}`)}
    <div class="modal-b">
      <div class="field"><label for="sn-text">Note <span class="req">*</span></label><textarea class="textarea" id="sn-text" placeholder="e.g. Check the attachment before responding" style="font-family:'Kalam',cursive;font-size:17px;background:${stickyCol(ui.stickyColor)};border-radius:6px"></textarea></div>
      <div class="field"><span class="label">Colour</span><div class="swatches" id="sn-sw">${stickySwatches()}</div></div>
      <div class="field"><label for="sn-to">Who is it for?</label><select class="select" id="sn-to"><option value="public">Everyone who opens the file</option><option value="registry">The Registry</option>${others.map(p => `<option value="${p.id}" ${f.markedTo === p.id ? 'selected' : ''}>${esc(p.name)} — ${esc(p.title)}</option>`).join('')}</select><span class="hint">A note for one person is only shown to them and to you.</span></div>
    </div>
    <div class="modal-f"><span class="left hint">Drag it on the page afterwards to place it.</span><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmSticky" data-f="${f.id}" data-d="${d.id}">${ic('sticky')} Add note</button></div>`);
}
/* --- Action officer: responses with templates --- */
function respDefaults(f, folio) {
  const latest = kinds => liveDocs(f).filter(d => kinds.includes(d.kind)).map(d => d.folio).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))[0];
  const base = folio || latest(['letter', 'memo']) || latest(['attachment']) || '1';
  return { fid: f.id, folio: base, tpl: 'letter', to: 'The Principal Secretary, State Department for Medical Services', subject: '', body: '', sign: true, mode: 'write', fname: '' };
}
function respCtx(f, R) {
  return { ref: `${f.ref}/${nextSubFolio(f, R.folio)}`, date: new Date().toISOString(), to: R.to, subject: (R.subject || 'Subject of your response').toUpperCase(),
    body: R.body.trim() ? R.body.trim().split(/\n+/) : ['Write the body of your response here.'], signer: { name: me().name, title: me().title }, signed: R.sign, extra: !!R.body.trim(), outgoing: true };
}
function respondModal(f, folio) {
  if (!ui.resp || ui.resp.fid !== f.id) ui.resp = respDefaults(f, folio);
  else if (folio) ui.resp.folio = folio;
  const R = ui.resp;
  const sources = liveDocs(f).filter(d => d.kind !== 'response');
  modal(`${mHead('reply', 'Responses', 'Reply with a letter, memo or other document. Write a new one or upload one.')}
    <div class="modal-b">
      <div class="seg solid" style="justify-self:start">${[['write', 'Write from a template', 'fileEdit'], ['upload', 'Upload a document', 'upload']].map(([k, l, i]) => `<button class="${R.mode === k ? 'on' : ''}" data-act="respMode" data-k="${k}">${ic(i)} ${l}</button>`).join('')}</div>
      ${R.mode === 'write' ? `<div class="mstep"><div class="mstep-h"><i>1</i> Choose a template</div>
        <div class="tpl-grid">${TEMPLATES.map(t => `<button class="tpl ${R.tpl === t.id ? 'on' : ''}" data-act="pickTpl" data-v="${t.id}"><div class="page" style="overflow:hidden"><div class="content">${tplHTML(t.id, respCtx(f, R))}</div></div><b>${t.name}</b><small>${t.desc}</small></button>`).join('')}</div></div>` : ''}
      <div class="mstep"><div class="mstep-h"><i>${R.mode === 'write' ? 2 : 1}</i> ${R.mode === 'write' ? 'Write it' : 'Your document'}</div>
        <div class="two"><div class="field"><label for="rs-folio">Responding to</label><select class="select" id="rs-folio" data-resp="folio">${sources.map(d => `<option value="${esc(d.folio)}" ${d.folio === R.folio ? 'selected' : ''}>Folio ${esc(d.folio)} – ${esc(d.title)}</option>`).join('')}</select></div>
          <div class="field"><label for="rs-to">Addressed to</label><input class="input" id="rs-to" data-resp="to" value="${esc(R.to)}"></div></div>
        <div class="field"><label for="rs-subject">Subject <span class="req">*</span></label><input class="input" id="rs-subject" data-resp="subject" value="${esc(R.subject)}" placeholder="e.g. Response on the training schedule"></div>
        ${R.mode === 'write' ? `<div class="field"><label for="rs-body">Body</label><textarea class="textarea" id="rs-body" data-resp="body" style="min-height:150px" placeholder="Write your response… Each new line becomes a paragraph.">${esc(R.body)}</textarea></div>`
        : `<label class="dropzone" style="min-height:140px"><input type="file" class="sr" data-change="respFile"><div><div class="cloud" style="width:70px;height:70px"><span style="width:30px;height:30px">${ic('arrowUp')}</span></div><p>${R.fname ? `<b>${esc(R.fname)}</b>` : 'Drop file here or click to browse'}</p></div></label>`}
        <label style="display:flex;gap:10px;align-items:center;font-size:14px"><input type="checkbox" data-resp="sign" ${R.sign ? 'checked' : ''}> Sign and stamp this response</label>
      </div>
    </div>
    <div class="modal-f"><span class="left hint">Saved as folio <b id="rs-next">${esc(nextSubFolio(f, R.folio))}</b></span><button class="btn btn-light" data-act="close">Cancel</button>
      ${R.mode === 'write' ? `<button class="btn btn-light" data-act="viewTpl">${ic('eye')} View template</button>` : ''}<button class="btn btn-primary" data-act="sendResponse">${ic('send')} Send</button></div>`, 'xwide', R.subject ? '#rs-body' : '#rs-subject');
}
function tplPreview() {
  const R = ui.resp, f = getFile(R.fid), t = TEMPLATES.find(x => x.id === R.tpl);
  modal(`${mHead('eye', t.name, 'This is how the response will look in the file.')}
    <div class="modal-b"><div class="preview-page"><article class="page"><div class="folio-box"><b>Folio ${esc(nextSubFolio(f, R.folio))}</b>Draft</div><div class="content">${tplHTML(R.tpl, respCtx(f, R))}</div></article></div></div>
    <div class="modal-f"><button class="btn btn-light left" data-act="backToResp">${ic('chevL')} Back to edit</button><button class="btn btn-light" data-act="downloadTpl">${ic('download')} Download</button><button class="btn btn-primary" data-act="sendResponse">${ic('send')} Send</button></div>`, 'wide');
}
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
async function saveFile(filename, data, mime) {
  if (inFrame && window.claude?.use) {
    try {
      const dl = await window.claude.use('downloads');
      if (dl) { await dl.save({ filename, data }); return true; }
    } catch (e) { if (e?.code === 'declined') return false; toast('This preview could not save the file'); return false; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: mime }));
  a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  return true;
}
function docHTML(name, inner, extraCss = '') {
  const css = 'body{font-family:Georgia,serif;font-size:12pt;line-height:1.5;max-width:680px;margin:40px auto;color:#1b1b1b}.lh{text-align:center}.lh img{width:70px}.lh .t{font-weight:bold;letter-spacing:1px}.lh .m{font-weight:800;font-size:14pt}.lh .c{font-size:8pt;color:#444}.refs span{display:block}table{width:100%;border-collapse:collapse}th{text-align:left;width:15%}h4{text-decoration:underline}.stamp{border:2px solid #b8323a;color:#b8323a;padding:6px;display:inline-block;font:bold 8pt Arial}.memo-h img{width:50px}.memo-t{font-weight:900;letter-spacing:3px;font-size:16pt}.circ{text-align:center;font-weight:bold;letter-spacing:2px}.line{font-family:"Brush Script MT",cursive;font-size:22pt;color:#0a3a8c}' + extraCss;
  const abs = new URL(COAT, location.href).href;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(name)}</title><style>${css}</style></head><body>${inner.split(COAT).join(abs)}</body></html>`;
}
function downloadDoc(name, inner) {
  const base = name.replace(/[^\w\- ]+/g, '').trim().slice(0, 60) || 'response';
  return inFrame ? saveFile(base + '.html', docHTML(name, inner), 'text/html') : saveFile(base + '.doc', '\ufeff' + docHTML(name, inner), 'application/msword');
}
function printFile() {
  const f = currentFile();
  if (!inFrame || !f) { window.print(); return; }
  const pages = [...f.docs].sort(byFolio).reverse().filter(d => d.status !== 'landing').map(d => `<section style="page-break-before:always"><p style="text-align:right;font:bold 10pt Arial">Folio ${esc(d.folio)}</p>${docContent(f, d)}${d.minutes.length ? `<div style="margin-top:20px;font:10pt Arial;border-top:1px solid #ccc;padding-top:8px"><b>Minutes</b>${d.minutes.filter(m => m.n).map(m => `<p>${m.n}. ${esc(m.text)} — ${esc(person(m.by).name)}, ${fmtDate(m.at)}</p>`).join('')}</div>` : ''}</section>`).join('');
  const cover = `<h1 style="font:bold 20pt Arial">${esc(f.name)}</h1><p style="font:11pt Arial">${esc(f.ref)} · Vol. ${esc(f.vol)} · ${regName(f.registry)}</p><table border="1" cellpadding="6" style="font:10pt Arial"><tr><th>Date</th><th>From</th><th>Officer to see</th></tr>${f.movements.map(m => `<tr><td>${fmtDate(m.date)}</td><td>${esc(person(m.from).name)}</td><td>${esc(person(m.to).name)}</td></tr>`).join('')}</table>`;
  saveFile(`${f.name.replace(/[^\w\- ]+/g, '').trim() || 'file'}.html`, docHTML(f.name, cover + pages, '@media print{body{margin:0}}') .replace('</body>', '<script>window.onload=()=>window.print()<\/script></body>'), 'text/html')
    .then(ok => ok && toast('Saved a printable copy – open it to print'));
}
function _oldDownloadDoc(name, inner) {
  const css = 'body{font-family:Georgia,serif;font-size:12pt;line-height:1.5;max-width:640px;margin:40px auto;color:#1b1b1b}.lh{text-align:center}.lh img{width:70px}.lh .t{font-weight:bold;letter-spacing:1px}.lh .m{font-weight:800;font-size:14pt}.lh .c{font-size:8pt;color:#444}.refs span{display:block}table{width:100%;border-collapse:collapse}th{text-align:left;width:15%}h4{text-decoration:underline}.stamp{border:2px solid #b8323a;color:#b8323a;padding:6px;display:inline-block;font:bold 8pt Arial}.memo-h img{width:50px}.memo-t{font-weight:900;letter-spacing:3px;font-size:16pt}.circ{text-align:center;font-weight:bold;letter-spacing:2px}.line{font-family:"Brush Script MT",cursive;font-size:22pt;color:#0a3a8c}';
  const abs = new URL(COAT, location.href).href;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(name)}</title><style>${css}</style></head><body>${inner.split(COAT).join(abs)}</body></html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + html], { type: 'application/msword' }));
  a.download = (name.replace(/[^\w\- ]+/g, '').trim().slice(0, 60) || 'response') + '.doc';
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
}
/* Account menu on the top-right avatar */
const workEmail = p => `${p.name.toLowerCase().replace(/\s+/g, '.')}@health.go.ke`;
const deptLine = p => { const d = (p.dept || regName(p.registry)); return /ministry of health/i.test(d) ? d : `Ministry of Health - ${d}`; };
function openAcct(btn) {
  const p = me(), m = document.createElement('div');
  m.id = 'acct-menu'; m.className = 'acct-menu'; m.setAttribute('role', 'menu'); m.setAttribute('aria-label', 'Account');
  m.innerHTML = `<div class="acct-h">${avatar(meId(), 'av-xl')}<div><b>${esc(p.name)}</b><span>${esc(p.title)}</span><small>${ic('building')} ${esc(deptLine(p))}</small></div></div>
    <button role="menuitem" data-act="myProfile"><span class="i">${ic('user')}</span><span>My Profile</span></button>
    <button role="menuitem" data-act="changePw"><span class="i">${ic('settings')}</span><span>Change Password</span></button>
    ${window.parent === window ? `<button role="menuitem" data-act="screenSizes"><span class="i">${ic('expand')}</span><span>Test screen sizes</span></button>` : ''}
    <button role="menuitem" data-act="logout"><span class="i">${ic('lock')}</span><span>Logout</span></button>`;
  document.body.appendChild(m);
  const z = uiZ(), r = btn.getBoundingClientRect(); m.style.top = (r.bottom + 10) / z + 'px'; m.style.right = Math.max(12, innerWidth - r.right) / z + 'px';
  btn.setAttribute('aria-expanded', 'true'); m.querySelector('button').focus();
}
function closeAcct(focusBtn) { const m = $('#acct-menu'); if (!m) return; m.remove(); const b = $('.ph-ic.me'); if (b) { b.setAttribute('aria-expanded', 'false'); if (focusBtn) b.focus(); } }
function profileModal() {
  const p = me();
  modal(`${mHead('user', 'My Profile', 'Your details as other officers see them.')}
    <div class="modal-b"><div class="profile-card">${avatar(meId(), 'av-xl')}<div><b>${esc(p.name)}</b><span>${esc(p.title)}</span></div></div>
      <dl class="kv">${[['Department', deptLine(p)], ['Role', ROLE_LABEL[role()]], ['Registry', regName(p.registry)], ['Work email', workEmail(p)]].map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>
    <div class="modal-f"><button class="btn btn-primary" data-act="close">Done</button></div>`);
}
function passwordModal() {
  const f = (id, l, ac) => `<div class="field"><label for="${id}">${l}</label><input class="input" type="password" id="${id}" autocomplete="${ac}"><p class="field-err" id="${id}-err" role="alert" hidden></p></div>`;
  modal(`${mHead('lock', 'Change Password', 'Use at least 8 characters, with letters and a number.')}
    <div class="modal-b">${f('pw-cur', 'Current password', 'current-password')}${f('pw-new', 'New password', 'new-password')}${f('pw-conf', 'Confirm new password', 'new-password')}</div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="savePw">${ic('lock')} Change password</button></div>`, '', '#pw-cur');
}
function requestAnyModal() {
  const opts = S.files.filter(x => !x.draft && canSee(x) && !myQueue().includes(x)).map(x => `<option value="${x.id}">${esc(x.name)} — ${esc(x.ref)}</option>`).join('');
  modal(`${mHead('filePlus', 'Request file', 'Ask the Registry to send you a file. They will see your reason.')}
    <div class="modal-b"><div class="field"><label for="ra-file">File you need</label><select class="select" id="ra-file">${opts}</select></div>
      <div class="field"><label for="ra-why">Why you need it <span class="req">*</span></label><textarea class="textarea" id="ra-why" placeholder="e.g. Need the earlier correspondence to respond to the Treasury"></textarea></div></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmRequestAny">${ic('send')} Send request</button></div>`, '', '#ra-file');
}
function requestModal(f) {
  modal(`${mHead('filePlus', 'Request files', 'Ask the Registry for any other files you need to act on this one.')}
    <div class="modal-b"><div class="field"><label for="rq-file">File you need</label><select class="select" id="rq-file">${S.files.filter(x => x.id !== f.id).map(x => `<option value="${esc(x.ref)}">${esc(x.name)} — ${esc(x.ref)}</option>`).join('')}</select></div>
      <div class="field"><label for="rq-why">Why you need it <span class="req">*</span></label><textarea class="textarea" id="rq-why" placeholder="e.g. Need the earlier correspondence to respond"></textarea></div></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmRequest" data-id="${f.id}">${ic('send')} Send request</button></div>`);
}
function delegateModal(f) {
  modal(`${mHead('users', 'Delegate', 'Pass the letter to another officer to act on. They send it back to the Registry when they finish.')}
    <div class="modal-b"><div class="field"><label for="dl-to">Delegate to</label><select class="select" id="dl-to">${peopleOpts(p => p.role === 'action' && p.id !== meId())}</select></div>
      <div class="field"><label for="dl-note">Instruction <span class="req">*</span></label><textarea class="textarea" id="dl-note" placeholder="e.g. Please draft the response and share by Thursday"></textarea></div></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmDelegate" data-id="${f.id}">${ic('users')} Delegate</button></div>`);
}
function doneModal(f) {
  const responses = f.docs.filter(d => d.kind === 'response' && d.from === me().name);
  modal(`${mHead('undo', 'Finish and return to the Registry', 'Use this only when all the work on the file is done.')}
    <div class="modal-b">
      ${responses.length ? `<div class="instruction" style="margin:0;background:#e8f7ef;border-color:#bfe8d1">${ic('checkCircle')}<div>You added ${plural(responses.length, 'response')}: ${responses.map(d => `Folio ${esc(d.folio)}`).join(', ')}</div></div>` : `<div class="instruction" style="margin:0">${ic('sticky')}<div>You have not added a response yet. You can still return the file with a minute.</div></div>`}
      <div class="field"><label for="dn-note">Closing minute <span class="req">*</span></label><textarea class="textarea" id="dn-note" placeholder="e.g. Response sent. File may be put away."></textarea></div>
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmDone" data-id="${f.id}">${ic('undo')} Return to Registry</button></div>`);
}
function bringupModal(fileId) {
  modal(`${mHead('calendar', 'Add a bring-up', 'Choose the date the file should come back to an officer.')}
    <div class="modal-b">
      <div class="field"><label for="bu-file">File</label><select class="select" id="bu-file">${S.files.map(f => `<option value="${f.id}" ${f.id === fileId ? 'selected' : ''}>${esc(f.name)} — ${esc(f.ref)}</option>`).join('')}</select></div>
      <div class="two"><div class="field"><label for="bu-date">Bring up on</label><input class="input" type="date" id="bu-date" value="${new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10)}"></div>
        <div class="field"><label for="bu-for">For</label><select class="select" id="bu-for">${peopleOpts(p => p.role !== 'registry', 'vera')}</select></div></div>
      <div class="field"><label for="bu-note">Why <span class="req">*</span></label><input class="input" id="bu-note" placeholder="e.g. Follow up on the vendor reply"></div>
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmBringup">${ic('calendar')} Add to diary</button></div>`);
}
function accessModal() {
  modal(`${mHead('lock', 'Request access', 'Read-only access to a file for a set number of days.')}
    <div class="modal-b">
      <div class="field"><label for="ac-file">File</label><select class="select" id="ac-file">${S.files.map(f => `<option value="${f.id}">${esc(f.name)} — ${esc(f.ref)}</option>`).join('')}</select></div>
      <div class="field"><label for="ac-days">For how long</label><select class="select" id="ac-days">${[3, 7, 14, 30].map(d => `<option value="${d}">${d} days</option>`).join('')}</select></div>
      <div class="field"><label for="ac-why">Reason <span class="req">*</span></label><textarea class="textarea" id="ac-why"></textarea></div>
    </div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="confirmAccess">${ic('send')} Send request</button></div>`);
}
function confirmBox(title, text, noAct, noLabel, yesAct, yesLabel) {
  closeModal();
  const o = document.createElement('div'); o.className = 'overlay'; o.id = 'overlay';
  o.innerHTML = `<div class="modal confirm" role="dialog" aria-modal="true" aria-labelledby="cb-t"><span class="ic">${ic('fileEdit')}</span><h3 id="cb-t">${title}</h3><p>${text}</p>
    <div class="row"><button class="btn btn-danger-soft" data-act="${noAct}">${noLabel}</button><button class="btn btn-primary" data-act="${yesAct}">${yesLabel}</button></div></div>`;
  o.addEventListener('mousedown', e => { if (e.target === o) closeModal(); });
  document.body.appendChild(o); o.querySelector('.btn-primary').focus();
}
function draftModal() {
  closeModal();
  const o = document.createElement('div'); o.className = 'overlay'; o.id = 'overlay';
  o.innerHTML = `<div class="modal confirm" role="dialog" aria-modal="true"><span class="ic">${ic('fileEdit')}</span><h3>Save as draft?</h3><p>You want to cancel this progress would you like to save a draft</p>
    <div class="row"><button class="btn btn-danger-soft" data-act="draftDelete">Delete Progress</button><button class="btn btn-primary" data-act="draftSave">Save draft</button></div></div>`;
  o.addEventListener('mousedown', e => { if (e.target === o) closeModal(); });
  document.body.appendChild(o);
}
function myQueueFor(r) { const keep = S.session; S.session = r; try { return myQueue().length; } catch (e) { console.error(e); return 0; } finally { S.session = keep; } }
function switchRoleModal() {
  modal(`${mHead('users', 'Switch account', 'In the live system each role is a separate login. The mockup lets you hop between them to follow a file.')}
    <div class="modal-b">${Object.entries(ACCOUNTS).map(([r, pid]) => { const p = PEOPLE[pid]; return `<button class="acct card ${role() === r ? 'on' : ''}" data-act="setRole" data-role="${r}">${avatar(pid, 'av-lg')}<div><b>${esc(p.name)}</b><br><small class="muted">${ROLE_LABEL[r]} · ${esc(p.title)}</small></div><span style="margin-left:auto" class="chip t-blue">${myQueueFor(r)} waiting</span></button>`; }).join('')}</div>
    <div class="modal-f"><button class="btn btn-light left" data-act="logout">${ic('logout')} Sign out</button><button class="btn btn-light" data-act="close">Close</button></div>`);
}
function notifDrawer() {
  closeModal();
  const d = document.createElement('div'); d.id = 'drawer';
  d.innerHTML = `<div class="overlay" style="background:rgba(10,26,60,.15)" data-act="close"></div><aside class="drawer glass" role="dialog" aria-label="Notifications">
    ${mHead('bell', 'Notifications', `${unread()} unread`)}<div class="list">${myNotifs().map(notifCard).join('') || '<p class="muted">No notifications.</p>'}</div>
    <div class="modal-f"><button class="btn btn-light btn-sm" data-act="readAll">${ic('check')} Mark all as read</button></div></aside>`;
  document.body.appendChild(d);
}
function paletteModal() {
  const navs = [['Overview', '#/', 'grid'], ...(role() === 'registry' ? [['Registries & Files', '#/files', 'folders']] : []), ['My Queue', '#/queue', 'listChecks'], ['File Movement', '#/routing', 'route'], ['User Guide', '#/guide', 'book'], ['Upload', '#/upload', 'upload'], ['Bring Up Diary', '#/bringup', 'calendar'], ['Settings', '#/settings', 'settings'], ...(role() === 'registry' ? [['Physical Files', '#/physical', 'archive'], ['Files & Records', '#/records', 'layers'], ['File Census', '#/census', 'checkCircle'], ['Inward Register', '#/inward', 'inboxIn'], ['Outward Register', '#/outward', 'send']] : [])];
  const items = [...navs.map(([l, h, i]) => ({ l, h, i, s: 'Go to' })), ...S.files.map(f => ({ l: f.name, h: `#/file/${f.id}`, i: 'folder', s: f.ref })), ...S.files.flatMap(f => f.docs.map(d => ({ l: d.title, h: `#/file/${f.id}/doc/${d.id}`, i: 'file', s: `Folio ${d.folio} · ${f.name}` })))];
  modal(`<div class="modal-b" style="padding:18px"><label class="input-icon">${ic('search')}<input class="input" id="pal-q" placeholder="Search files, letters and pages…" data-input="palette"></label><div class="list" id="pal-list"></div></div>`, 'palette');
  ui.paletteDraw = term => { const t = term.toLowerCase(); $('#pal-list').innerHTML = items.filter(x => (x.l + ' ' + x.s).toLowerCase().includes(t)).slice(0, 12).map((x, i) => `<a href="${x.h}" class="${i === 0 ? 'on' : ''}" data-act="close">${ic(x.i)}<span><b>${esc(x.l)}</b><br><small class="muted">${esc(x.s)}</small></span></a>`).join('') || '<p class="muted">No matches.</p>'; };
  ui.paletteDraw('');
}

/* ==========================================================================
   AI Support: glowing button → AI chat / Capture screen / User guide
   ========================================================================== */
function renderFab() {
  let el = $('#fab');
  if (!S.session) { el?.remove(); $('#ai-panel')?.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'fab'; document.body.appendChild(el); }
  el.className = ui.fabOpen ? 'open' : '';
  el.className = 'qb-hub' + (ui.fabOpen ? ' is-open' : '');
  const items = [['guide', 'fabGuide', 'User Manual', 'info'], ['report', 'fabCapture', 'Capture Screen', 'scan'], ['chat', 'fabChat', 'Chat', 'chat']];
  el.innerHTML = `<div class="qb-hub__items" aria-hidden="${!ui.fabOpen}">${items.map(([k, act, l, i], n) => `<button class="qb-hub__item qb-hub__item--${k}" data-act="${act}" tabindex="${ui.fabOpen ? 0 : -1}" style="transition-delay:${ui.fabOpen ? (items.length - 1 - n) * 60 : 0}ms"><span class="qb-hub__label">${l}</span><span class="qb-hub__dot">${ic(i)}</span></button>`).join('')}</div>
    <button class="qb-fab" data-act="fabToggle" aria-expanded="${ui.fabOpen}" aria-label="${ui.fabOpen ? 'Close Q-BITS menu' : 'Open Q-BITS AI'}"><span class="qb-fab__icon" aria-hidden="true">${QB_MARK('qb-fab__mark')}</span><span class="qb-fab__text qb-fab__text--closed">Q-BITS AI</span><span class="qb-fab__text qb-fab__text--opened">Ask Q-BITS</span></button>`;

}
function slide(btn, on) {
  btn.classList.toggle('on', on); btn.classList.remove('anim'); void btn.offsetWidth; btn.classList.add('anim');
  setTimeout(() => btn.classList.remove('anim'), 650);
}
function setFab(open) {
  ui.fabOpen = open; const el = $('#fab'); if (!el) return;
  el.classList.toggle('is-open', open);
  const fab = $('.qb-fab', el); fab.setAttribute('aria-expanded', open); fab.setAttribute('aria-label', open ? 'Close Q-BITS menu' : 'Open Q-BITS AI');
  const list = $$('.qb-hub__item', el); list.forEach((b, i) => { b.tabIndex = open ? 0 : -1; b.style.transitionDelay = open ? ((list.length - 1 - i) * 60) + 'ms' : '0ms'; });
  $('.qb-hub__items', el).setAttribute('aria-hidden', !open);
}
/* The chat starts with three things: frequently asked questions, the user guide and support (as in the Q-BITS design system hub) */
function aiStart(act) {
  const roleGuide = { registry: 'registry', marking: 'marking', action: 'action' }[role()] || 'start';
  const guideItems = [['start', 'Getting started'], ['journey', 'How a file moves'], [roleGuide, `For your role: ${ROLE_LABEL[role()] || 'Officer'}`]].filter((x, i, a) => GUIDE.some(g => g.id === x[0]) && a.findIndex(y => y[0] === x[0]) === i);
  return `<div class="ai-start">
    <section><h3><qbits-mascot state="waiting" size="small" once class="ai-head"></qbits-mascot> What do you want to do?</h3><div class="ai-start-faq">${aiHelpers().slice(0, 5).map(q => `<button type="button" data-act="${act}" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></section>
  </div>`;
}
function openChat() {
  setFab(false);
  if ($('#ai-panel')) { $('#ai-panel').remove(); return; }
  ui.aiSeen = true; renderFab();
  if (!ui.chat.length) ui.chat.push({ bot: true, html: `Hi ${esc(me().name.split(' ')[0])}. I'm Q-BITS. Tell me what you want to do, or type your own question.` });
  const p = document.createElement('section'); p.className = 'ai-panel glass'; p.id = 'ai-panel'; p.setAttribute('aria-label', 'AI chat');
  p.innerHTML = `${mHead('sparkles', 'Q-BITS AI', 'Ask, search and get work done')}<div class="ai-msgs" id="ai-msgs" aria-live="polite"></div><div class="faq-chips" id="ai-chips"></div>
    <form class="ai-input" onsubmit="ACT.aiSend();return false"><input class="input" id="ai-q" placeholder="Ask a question…" aria-label="Ask a question" autocomplete="off"><button class="btn btn-primary btn-icon" aria-label="Send">${ic('send')}</button></form>`;
  p.querySelector('[data-act=close]').dataset.act = 'closeChat';
  const hi = p.querySelector('.mh-ic'); if (hi) { hi.innerHTML = '<qbits-mascot state="waiting" size="small" once label="Q-BITS"></qbits-mascot>'; hi.classList.add('is-qbits', 'is-mascot'); }
  document.body.appendChild(p); drawChat(); setTimeout(() => $('#ai-q')?.focus(), 50);
}
function drawChat() {
  const m = $('#ai-msgs'); if (!m) return;
  m.innerHTML = ui.chat.map(c => `<div class="bubble ${c.bot ? 'bot' : 'me'} ${c.typing ? 'typing' : ''}">${c.html}</div>`).join('');
  m.scrollTop = m.scrollHeight;
  const asked = ui.chat.filter(c => !c.bot).map(c => c.q);
  if (!asked.length) { m.insertAdjacentHTML('beforeend', aiStart('aiFaq')); $('#ai-chips').innerHTML = ''; return; }
  $('#ai-chips').innerHTML = aiHelpers().filter(q => !asked.includes(q)).slice(0, 4).map(q => `<button data-act="aiFaq" data-q="${esc(q)}">${esc(q)}</button>`).join('');
}
function aiAnswer(q) {
  const t = q.toLowerCase();
  let best = FAQS.find(f => f.q.toLowerCase() === t), score = best ? 99 : 0;
  if (!best) FAQS.forEach(f => {
    const s = f.keys.reduce((a, k) => a + (t.includes(k) ? 3 : 0), 0) + f.q.toLowerCase().split(/\W+/).filter(w => w.length > 3 && t.includes(w)).length;
    if (s > score) { score = s; best = f; }
  });
  if (!best || score < 2) return `I couldn't find that in the guide. You can browse the User Guide, or capture the screen to report it to support.<div class="links"><a class="btn btn-light btn-xs" href="#/guide">${ic('book')} User guide</a><button class="btn btn-light btn-xs" data-act="fabCapture">${ic('scan')} Capture screen</button></div>`;
  return `${best.a}<div class="links">${best.link ? `<a class="btn btn-light btn-xs" href="${best.link[0]}">${best.link[1]}</a>` : ''}<a class="btn btn-light btn-xs" href="#/guide?s=${best.guide}">${ic('book')} Read in the guide</a></div>`;
}
function aipAsk(q) {
  if (!q || !q.trim()) return;
  if (!ui.chat.length) ui.chat.push({ bot: true, html: `Hi ${esc(me().name.split(' ')[0])}. Ask me anything about EDRMS.` });
  ui.chat.push({ html: esc(q), q }); ui.chat.push({ bot: true, typing: true, html: 'Thinking…' }); drawAIPage();
  setTimeout(() => { ui.chat.pop(); ui.chat.push({ bot: true, html: aiReply(q) }); if (parseHash().parts[0] === 'ai') { render(); $('#aip-q')?.focus(); } }, 450);
}
function aiAsk(q) {
  if (!q.trim()) return;
  ui.chat.push({ html: esc(q), q }); ui.chat.push({ bot: true, typing: true, html: 'Thinking…' }); drawChat();
  setTimeout(() => { ui.chat.pop(); ui.chat.push({ bot: true, html: aiReply(q) }); drawChat(); }, 450);
}
/* Q-BITS AI page (#/ai) — the side-nav Q-BITS AI button opens this, as in the Q-Bits ERM */
const AI_CAN = [['folder', 'Find files and letters', 'By name, reference, sender or folio'], ['route', 'Explain where a file is', 'Who has it, and what happens next'], ['book', 'Answer how-to questions', 'From the EDRMS user guide'], ['zap', 'Point out what needs you', 'Files waiting, notes and bring-ups']];
function aiAttention() {
  const list = insights();
  return `Here is what needs your attention:<ul class="ai-list">${list.map(x => `<li>${esc(x.text)} ${x.target.startsWith('#') ? `<a href="${x.target}">${x.cta}</a>` : ''}</li>`).join('')}</ul>`;
}
/* Helper prompts: "I want to…" requests for working through the system, by role */
function aiHelpers() {
  const list = typeof wPrompts === 'function' ? wPrompts() : [['', 'Upload a document'], ['', 'Search for a file']];
  return list.map(x => { const l = x[1].replace(/\?$/, '');
    if (/^show\b/i.test(l)) return l;
    if (/^(upload|search|open|track|start|request|trace|create|change|file)\b/i.test(l)) return 'I want to ' + l[0].toLowerCase() + l.slice(1);
    if (/^what/i.test(l)) return x[1];
    return 'Show me ' + l[0].toLowerCase() + l.slice(1); });
}
function aiHelperReply(q) {
  const t = q.toLowerCase();
  let it = /search|trace|find/.test(t) && !/user/.test(t) ? { go: role() === 'digit' ? '#/digit?tab=files' : '#/files', label: 'Search for a file', desc: 'Type the subject, reference or P/NO in the search box at the top of the list. You can also ask me here, for example "where is the measles file".' } : null;
  if (!it && typeof wIntent === 'function') it = wIntent(q);
  if (!it) return null;
  return `${esc(it.desc)}<div class="ai-go"><a class="btn btn-primary btn-sm" href="${it.go}" data-act="closeChatSoft">Take me to ${esc(it.label)} ${ic('arrowR')}</a></div>`;
}
function aiReply(q) {
  if (/^(i want to|show me)\b/i.test(q)) { const h = aiHelperReply(q); if (h) return h; }
  return /attention|need(s)? me|waiting|today|to do|my files/i.test(q) ? aiAttention() : aiAnswer(q);
}
function aipMsgs() {
  if (!ui.chat.some(c => !c.bot)) return `<div class="aip-empty">
      <img src="assets/qbits-mark-on-mint.png" alt="" class="aip-mark">
      <h2>Ask Q-BITS</h2><p>Ask about files, letters and how EDRMS works. Answers come from the user guide and the files you can see.</p>
      ${aiStart('aipAsk')}
    </div>`;
  return ui.chat.map(c => `<div class="bubble ${c.bot ? 'bot' : 'me'} ${c.typing ? 'typing' : ''}">${c.bot ? '<img src="assets/qbits-mark-on-mint.png" alt="" class="aip-av">' : ''}<div>${c.html}</div></div>`).join('');
}
function viewAI() {
  const asked = ui.chat.filter(c => !c.bot).map(c => c.q);
  return pageHead({ crumbs: [['Q-BITS AI']], title: 'Q-BITS AI', sub: 'Your assistant for EDRMS: find files, follow their movement and learn how things work.' }) + `
  <div class="aipage">
    <section class="aip-chat ai-panel-like" aria-label="Chat with Q-BITS AI">
      <div class="aip-msgs" id="aip-msgs" aria-live="polite">${aipMsgs()}</div>
      <form class="aip-input" onsubmit="ACT.aipSend();return false">
        <label class="sr" for="aip-q">Ask Q-BITS</label>
        <input class="input" id="aip-q" placeholder="Ask Q-BITS anything about your files…" autocomplete="off">
        <button class="btn btn-primary" type="submit">${ic('send')} Ask</button>
      </form>
    </section>
    <aside class="aip-side">
      <section class="aip-card"><div class="aip-card-h"><h2>Conversation</h2>${ui.chat.some(c => !c.bot) ? `<button class="btn btn-light btn-sm" data-act="aipNew">${ic('plus')} New chat</button>` : ''}</div>
        <p class="muted">${ui.chat.filter(c => !c.bot).length ? `${plural(ui.chat.filter(c => !c.bot).length, 'question')} so far. The chat pop-up from the Q-BITS AI button shares this conversation.` : 'Nothing asked yet. The chat pop-up from the Q-BITS AI button shares this conversation.'}</p></section>
      <section class="aip-card"><h2>Try asking</h2><div class="aip-sugg">${FAQS.filter(f => !asked.includes(f.q)).slice(0, 5).map(f => `<button data-act="aipAsk" data-q="${esc(f.q)}">${esc(f.q)}</button>`).join('')}</div></section>
      <section class="aip-card"><h2>What I can do</h2><ul class="aip-can">${AI_CAN.map(([i, t, d]) => `<li><span class="mh-ic">${ic(i)}</span><div><b>${t}</b><small>${d}</small></div></li>`).join('')}</ul></section>
    </aside>
  </div>`;
}
function drawAIPage() { const m = $('#aip-msgs'); if (!m) return; m.innerHTML = aipMsgs(); m.scrollTop = m.scrollHeight; }
/* Screen capture with highlights, for reporting issues */
async function captureScreen(keep) {
  setFab(false); $('#ai-panel')?.remove(); closeModal();
  if (!keep) ui.cap = { type: 'Error', text: '', attach: true };
  if (!window.html2canvas) { toast('Screen capture is not available here'); return; }
  const fab = $('#fab'); if (fab) fab.style.visibility = 'hidden';
  toast('Capturing this screen…');
  await new Promise(r => setTimeout(r, 120));
  $('.toast-wrap')?.remove();
  try {
    const canvas = await html2canvas(document.body, { x: scrollX, y: scrollY, width: innerWidth, height: innerHeight, windowWidth: innerWidth, windowHeight: innerHeight, scale: Math.min(2, devicePixelRatio || 1), useCORS: true, logging: false, ignoreElements: el => el.id === 'fab' || el.classList?.contains('toast-wrap'),
      /* the screenshot tool cannot draw masks or glass: give the Q-BITS buttons a plain teal look in the picture */
      onclone: doc => { const st = doc.createElement('style'); st.textContent = '.qb-side-ai__rim{display:none!important}.qb-side-ai{background:#00827E!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#fff!important;border:1.5px solid #a7e6e4!important}.qb-side-ai .qb-mark-svg path,.qb-side-ai .qb-mark-svg circle{stroke:#fff!important}.qb-side-ai__label{color:#fff!important}'; doc.head.appendChild(st); } });
    ui.cap.src = canvas.toDataURL('image/png'); ui.capRects = [];
  } catch (e) { console.error(e); ui.cap.src = ''; ui.cap.attach = false; toast('Could not capture this screen – you can still send a report'); }
  finally { if (fab) fab.style.visibility = ''; }
  captureModal();
}
const pageName = () => { const { parts, q } = parseHash(); return '/' + (parts.length ? parts.join('/') + (Object.values(q)[0] ? '/' + Object.values(q)[0] : '') : 'home'); };
function captureModal() {
  const C = ui.cap;
  modal(`${mHead('scan', 'Report an issue', '')}
    <div class="modal-b">
      ${C.src ? `<div class="cap-stage ${C.attach ? '' : 'off'}"><img src="${C.src}" alt="Screenshot of the page you were on" id="cap-img"><canvas id="cap-cv" aria-label="Drag to highlight part of the screenshot"></canvas></div>` : ''}
      <div class="cap-row">
        ${C.src ? `<label class="check"><input type="checkbox" id="cap-attach" data-change="capAttach" ${C.attach ? 'checked' : ''}> Attach screenshot</label><span class="hint">Drag on the screenshot to highlight the problem</span>
        ${ui.capRects.length ? `<button class="btn btn-light btn-xs" data-act="capUndo">${ic('undo')} Undo highlight</button>` : ''}` : '<span class="hint">No screenshot attached.</span>'}
        <div class="right"><button class="btn btn-outline btn-sm" data-act="capRetake">${ic('refresh')} Retake</button>${C.src ? `<button class="btn btn-outline btn-sm" data-act="capDownload">${ic('download')} Download</button>` : ''}</div>
      </div>
      <div class="field"><span class="label" id="cap-type-l">Type</span><div class="type-seg" role="radiogroup" aria-labelledby="cap-type-l">${['Error', 'Question', 'Suggestion'].map(t => `<button role="radio" aria-checked="${C.type === t}" class="${C.type === t ? 'on' : ''}" data-act="capType" data-v="${t}">${t}</button>`).join('')}</div></div>
      <div class="field"><label for="cap-text">Describe the issue <span class="req">*</span></label><textarea class="textarea" id="cap-text" data-capt="1" rows="5" placeholder="What were you trying to do, and what happened?">${esc(C.text)}</textarea></div>
      <p class="hint" style="margin:0">Page: <span class="mono">${esc(pageName())}</span></p>
    </div>
    <div class="modal-f"><button class="btn btn-outline" data-act="close">Cancel</button><button class="btn btn-dark" data-act="capSubmit">${ic('send')} Send report</button></div>`, 'wide', '#cap-text');
  const img = $('#cap-img'), cv = $('#cap-cv'); if (!img) return;
  const setup = () => { cv.width = img.naturalWidth; cv.height = img.naturalHeight; drawCap(); };
  img.complete ? setup() : img.addEventListener('load', setup);
  let start = null;
  const pt = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * cv.width, y: (e.clientY - r.top) / r.height * cv.height }; };
  cv.addEventListener('pointerdown', e => { if (!ui.cap.attach) return; start = pt(e); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!start) return; const p = pt(e); drawCap({ x: start.x, y: start.y, w: p.x - start.x, h: p.y - start.y }); });
  cv.addEventListener('pointerup', e => { if (!start) return; const p = pt(e); const r = { x: start.x, y: start.y, w: p.x - start.x, h: p.y - start.y }; start = null; if (Math.abs(r.w) > 6 && Math.abs(r.h) > 6) { ui.capRects.push(r); if (ui.capRects.length === 1) { ui.cap.text = val('cap-text'); captureModal(); return; } } drawCap(); });
}
function drawCap(extra) {
  const cv = $('#cap-cv'); if (!cv) return; const g = cv.getContext('2d');
  g.clearRect(0, 0, cv.width, cv.height);
  const lw = Math.max(3, cv.width / 400);
  [...ui.capRects, ...(extra ? [extra] : [])].forEach(r => { g.fillStyle = 'rgba(229,56,59,.12)'; g.strokeStyle = '#e5383b'; g.lineWidth = lw; g.fillRect(r.x, r.y, r.w, r.h); g.strokeRect(r.x, r.y, r.w, r.h); });
}
function composeCap(maxW) {
  const img = $('#cap-img'), cv = $('#cap-cv'); const scale = Math.min(1, maxW / img.naturalWidth);
  const out = document.createElement('canvas'); out.width = img.naturalWidth * scale; out.height = img.naturalHeight * scale;
  const g = out.getContext('2d'); g.drawImage(img, 0, 0, out.width, out.height); g.drawImage(cv, 0, 0, out.width, out.height); return out;
}

/* ==========================================================================
   Actions (event delegation)
   ========================================================================== */
const val = id => ($('#' + id)?.value || '').trim();
function need(id, label) {
  const v = val(id);
  if (!v) { const el = $('#' + id); el?.focus(); el?.style.setProperty('box-shadow', '0 0 0 3px rgba(229,56,59,.35)'); toast(label + ' is required'); }
  return v;
}
const now = () => new Date().toISOString();
const currentFile = () => getFile(parseHash().parts[1]);

const ACT = {
  close: () => closeModal(),
  demoFill: el => { const e = $('#lg-email'), pw = $('#lg-pass'); e.value = el.dataset.email; pw.value = DEMO_PASSWORD; ui.lgErr = ''; $('.login-err')?.remove(); $('.login-form .btn-primary').focus(); },
  bannerClose: () => { ui.banner = null; $$('.note-banner').forEach(b => b.remove()); },
  login: () => {
    const email = ($('#lg-email')?.value || '').trim().toLowerCase(), pass = $('#lg-pass')?.value || '';
    ui.lgEmail = email;
    const r = LOGINS[email];
    if (!email || !pass) ui.lgErr = 'Enter your work email and password.';
    else if (!r) ui.lgErr = 'That email does not have an EDRMS account. Check it, or ask your administrator.';
    else if (pass !== DEMO_PASSWORD) ui.lgErr = 'That password is not right. Try again.';
    else { ui.lgErr = ''; ui.lgEmail = ''; S.session = r; S.as = LOGIN_AS[email] || null; ui.welcome = null; save(); go('#/home'); return; }
    render(); setTimeout(() => (r && email ? $('#lg-pass') : $('#lg-email'))?.focus(), 0);
  },
  logout: () => { closeAcct(); S.session = null; S.as = null; save(); closeModal(); ui.fabOpen = false; history.replaceState(null, '', '#login'); render(); },
  switchRole: () => switchRoleModal(),
  screenSizes: () => { location.href = 'preview.html' + (location.hash || ''); },
  acctMenu: el => { if ($('#acct-menu')) closeAcct(); else openAcct(el); },
  myProfile: () => { closeAcct(); profileModal(); },
  changePw: () => { closeAcct(); passwordModal(); },
  savePw: () => {
    const cur = $('#pw-cur').value, nw = $('#pw-new').value, cf = $('#pw-conf').value; const err = (id, m) => { const e = $('#' + id + '-err'); e.textContent = m; e.hidden = !m; return !!m; };
    let bad = err('pw-cur', cur ? '' : 'Enter your current password.');
    bad = err('pw-new', nw.length >= 8 && /\d/.test(nw) && /[A-Za-z]/.test(nw) ? '' : 'Use at least 8 characters, with letters and a number.') || bad;
    bad = err('pw-conf', cf && cf === nw ? '' : 'The two new passwords do not match.') || bad;
    if (bad) return; closeModal(); toast('Password changed. Use the new one next time you sign in.');
  },
  setRole: el => {
    S.session = el.dataset.role; S.as = null; save(); closeModal(); ui.upload = freshUpload(); ui.resp = null; ui.sel = null; ui.editing = null; ui.chat = [];
    $('#ai-panel')?.remove();
    if (parseHash().parts[0] === 'upload' && S.session !== 'registry') history.replaceState(null, '', '#overview');
    render(); toast(`Now signed in as ${me().name} (${ROLE_LABEL[S.session]})`);
  },
  openNav: () => document.body.classList.add('nav-open'),
  closeNav: () => {
    if (innerWidth <= 920) { document.body.classList.remove('nav-open'); return; }
    const mini = document.body.classList.toggle('side-mini');
    try { localStorage.setItem('edrms-side-mini', mini ? '1' : '0'); } catch (e) { /* storage blocked */ }
  },
  palette: () => paletteModal(),
  openNotifs: () => notifDrawer(),
  iconMenu: el => { const m = $('#icon-menu'); if (m) { m.remove(); el.setAttribute('aria-expanded', 'false'); return; }
    const box = el.closest('.ph-icons'), z = uiZ(), r = el.getBoundingClientRect();
    const items = [...box.querySelectorAll('.ph-ic:not(.ph-more):not(.me)')].map(b => { const lbl = /approvals/.test(b.getAttribute('href') || '') ? 'My tasks' : (b.getAttribute('aria-label') || b.title || '').replace(/,.*$/, ''), badge = b.querySelector('.badge')?.textContent || '';
      return `<button role="menuitem" class="t-teal" data-proxy="${[...box.children].indexOf(b)}"><span class="i">${b.querySelector('svg')?.outerHTML || ''}</span><span>${esc(lbl === 'Search' ? 'Search' : lbl)}</span>${badge ? `<span class="count">${badge}</span>` : ''}</button>`; }).join('');
    document.body.insertAdjacentHTML('beforeend', `<div id="icon-menu" class="more-menu icon-menu" role="menu" style="top:${(r.bottom + 8) / z}px;right:${Math.max(8, innerWidth - r.right) / z}px">${items}<a role="menuitem" class="qb-side-ai im-qb" href="#/home" title="Q-BITS AI"><span class="qb-side-ai__rim" aria-hidden="true"></span>${QB_MARK('qb-side-ai__mark')}<span class="qb-side-ai__label">Q-BITS AI</span></a></div>`);
    el.setAttribute('aria-expanded', 'true');
    const menu = $('#icon-menu');
    menu.addEventListener('click', e => { const it = e.target.closest('[data-proxy]'); if (!it) return; const target = box.children[+it.dataset.proxy]; menu.remove(); el.setAttribute('aria-expanded', 'false'); target?.click(); });
    setTimeout(() => document.addEventListener('click', function off(e) { if (!e.target.closest('#icon-menu') && !e.target.closest('.ph-more')) { $('#icon-menu')?.remove(); el.setAttribute('aria-expanded', 'false'); document.removeEventListener('click', off); } }), 0);
    menu.querySelector('button')?.focus(); },
  openNotif: el => { const n = S.notifications.find(x => x.id === el.dataset.id); if (n) { n.read = true; save(); if (typeof notifModal === 'function') notifModal(n); else { closeModal(); go(n.href || (n.fileId ? `#/file/${n.fileId}` : '#/queue')); } } },
  phTab: el => { ui.phTab = el.dataset.k; render(); },
  notifGo: el => { const n = S.notifications.find(x => x.id === el.dataset.id); if (n) { n.read = true; save(); } closeModal(); go(el.dataset.to); },
  seeMinute: el => { ui.hlMin = `${el.dataset.doc}:${el.dataset.n}`; go(`#/file/${el.dataset.file}/letter/${el.dataset.doc}`);
    setTimeout(() => { const m = document.querySelector('.note-item.hl'); if (m) m.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 80); },
  readAll: () => { myNotifs().forEach(n => n.read = true); save(); closeModal(); render(); },
  reset: () => { const keep = S.session; S = seedState(); S.session = keep; ensureIds(); save(); render(); toast('Demo data reset'); },

  /* dashboard */
  dashTab: el => { ui.dash.tab = el.dataset.k; $('#route-panel').innerHTML = routePanel(); },
  dashFilter: () => { ui.dash.filter = !ui.dash.filter; if (!ui.dash.filter) ui.dash.stage = ''; $('#route-panel').innerHTML = routePanel(); },
  dashSort: () => { ui.dash.dir = ui.dash.dir === 'desc' ? 'asc' : 'desc'; $('#route-panel').innerHTML = routePanel(); },
  quickRespond: () => { const f = filesToAct()[0]; if (!f) { toast('No files are with you to respond to'); return; } go(`#/file/${f.id}`); setTimeout(() => respondModal(f), 60); },

  /* all files */
  pickReg: el => { const id = el.dataset.id; ui.files.reg = ui.files.reg === id || id === 'all' ? 'all' : id; if (ui.files.show === 'registries' && ui.files.reg !== 'all') ui.files.show = 'all'; render(); },
  /* View all: into the system, on Correspondence, with the side menu open so every page is in view */
  viewAllScreens: () => { document.body.classList.remove('side-mini'); try { localStorage.setItem('edrms-side-mini', '0'); } catch (e) {} if (innerWidth <= 920) setTimeout(() => document.body.classList.add('nav-open'), 80);
    go(role() === 'admin' ? '#/admin?tab=users' : role() === 'digit' ? '#/digit?tab=requests' : role() === 'registry' || role() === 'marking' ? '#/correspondence' : '#/queue'); },
  filesFilter: () => { ui.files.fopen = !ui.files.fopen; render(); },
  filesFilterReset: () => { Object.assign(ui.files, { sort: 'recent', show: 'all', life: 'all', limit: 60 }); render(); },
  filesMore: () => { ui.files.limit = (ui.files.limit || 60) + 60; render(); },
  filesView: el => { ui.files.view = el.dataset.k; render(); },
  colSort: el => { const k = el.dataset.k, [, key, dir] = ui.files.sort.split(':'); ui.files.sort = `col:${k}:${key === k && dir === 'asc' ? 'desc' : 'asc'}`; render(); },
  star: (el, e) => { e.stopPropagation(); const f = getFile(el.dataset.id); f.starred = !f.starred; save(); render(); },
  fileMenu: (el, e) => { e.stopPropagation(); ui.fileTab = role() === 'registry' ? 'cover' : 'details'; go(`#/file/${el.dataset.id}`); },

  /* new file */
  newFile: () => { ui.newFile = null; newFileModal(); },
  newFileTy: el => { const q = S.recReqs.find(x => x.id === el.dataset.id); ui.newFile = null; newFileModal(); if (q.planRef) { if (planNode(q.planRef)) planSetPick('nf', q.planRef); else { planSetPick('nf', q.planRef.split('/').slice(0, -1).join('/')); ui.pick.nf.subj = q.subject; } } Object.assign(ui.newFile, { type: 'file', req: q.id, ref: q.planRef || nextInSeries(q.series), name: q.subject }); newFileModal(); },
  nfSendApproval: () => { const leaf = planLeaf('nf'), name = planLeafName('nf'); if (!leaf || !name) return;
    S.recReqs.push({ id: nid('rq'), type: 'OPEN', series: leaf, subject: ui.newFile.name || name, planRef: leaf, reason: OPEN_NEW, status: 'Awaiting approval', at: now(), by: meId() });
    save(); newFileModal(); toast(`Sent for approval: ${name} (${leaf}). Create it here once the ${DIRECTOR_RECORDS} approves.`); },
  newVolume: el => { ui.newFile = null; newFileModal(); const b = getFile(el.dataset.id); if (b) volFrom(b); newFileModal(); },
  nfType: el => { const nf = ui.newFile; nf.type = el.dataset.k; nf.err = ''; if (nf.type === 'file') { nf.base = ''; nf.name = ''; nf.ref = ''; nf.vol = ''; } newFileModal(); },
  nfVis: el => { ui.newFile.visibility = el.dataset.k; ui.newFile.err = ''; if (el.dataset.k === 'personal') ui.newFile.series = ''; newFileModal(); },
  nfColour: el => { ui.newFile.color = el.dataset.v; $('#nf-sw').innerHTML = swatches(ui.newFile.color, 'nfColour'); $('#nf-swname').textContent = coverColour(ui.newFile.color).name; paintNf(); },
  nfCancel: () => { const nf = ui.newFile; if (nf && (nf.name.trim() || nf.dept.trim() || nf.ref.trim())) confirmBox('Save as draft?', 'You have started a new file. Would you like to keep it as a draft?', 'nfDiscard', 'Delete Progress', 'nfKeep', 'Save draft'); else closeModal(); },
  nfDiscard: () => { ui.newFile = null; closeModal(); },
  nfKeep: () => { const nf = ui.newFile; if (!nf.name.trim()) nf.name = 'Untitled file'; ACT.createFile({ dataset: { draft: '1' } }); },
  createFile: el => {
    const nf = ui.newFile, asDraft = el?.dataset?.draft === '1';
    const fail = m => { nf.err = m; newFileModal(); };
    if (nf.type === 'volume') {   /* a new volume: the one exception to file-opening approval */
      const b = getFile(nf.base); if (!b) return fail('Choose the file to continue.');
      const f = { ...JSON.parse(JSON.stringify(b)), id: nid('f'), vol: nextVol(b), docs: [], movements: [], created: now(), updated: now(), createdBy: meId(), stage: 'registry', withUser: 'registry', sentBy: meId(), state: 'Open', activity: '', starred: false, pinned: false, draft: false, prevVol: b.id, legalHold: false,
        cover: { ...b.cover, color: nf.color || b.cover.color, dept: nf.dept.trim() || b.cover.dept, h1: nf.h1.trim() || b.cover.h1, h2: nf.h2.trim() || b.cover.h2 } };
      b.nextVolId = f.id;
      S.files.unshift(f); save(); closeModal(); ui.newFile = null; go(`#/file/${f.id}`); toast(`Vol. ${f.vol} of ${f.name} opened. No approval was needed.`); return;
    }
    let leaf = planLeaf('nf'); if (!leaf && nf.req) leaf = S.recReqs.find(x => x.id === nf.req)?.planRef || null;
    if (leaf && !nf.req) { const q = S.recReqs.find(x => x.type === 'OPEN' && x.planRef === leaf && !x.fileId && x.status === 'Approved'); if (q) nf.req = q.id; }
    if (!leaf && !asDraft && !nf.req) return fail('Choose the class (and sub-class), then give the subject of the file.');
    if (!nf.name.trim()) return fail('Name / Subject is required.');
    if (!asDraft && !nf.req) return fail('This file is not approved yet. Send it for approval first.');
    if (nf.visibility === 'department' && !nf.parent && !nf.scopeDept) return fail('Please select a department.');
    const ref = nf.ref.trim();
    if (ref && S.files.some(f => f.ref.toLowerCase() === ref.toLowerCase() && String(f.vol) === String(nf.vol.trim() || '1'))) { toast('That reference number is already in use'); return; }
    const f = { id: nid('f'), name: nf.name.trim(), ref, vol: nf.vol.trim() || '1', registry: nf.reg, type: 'original', cover: { color: nf.color, dept: nf.dept.trim(), h1: nf.h1.trim(), h2: nf.h2.trim() },
      createdBy: meId(), created: now(), visibility: nf.parent ? (getFile(nf.parent)?.visibility || 'organization') : nf.visibility, scopeDept: nf.visibility === 'department' ? (nf.parent ? getFile(nf.parent)?.scopeDept : nf.scopeDept) : '', confidentiality: nf.conf, description: nf.desc.trim(), stage: 'registry', withUser: 'registry', sentBy: meId(),
      updated: now(), movements: [], docs: [], cabinet: nf.cab.trim(), shelf: nf.shelf.trim(), parent: nf.parent, draft: asDraft, planRef: leaf || undefined, maxFolios: +nf.max || undefined };
    if (nf.req && !asDraft) { const q = S.recReqs.find(x => x.id === nf.req); if (q) q.fileId = f.id; }
    if (leaf && !asDraft) planAdd(leaf, f.name);
    S.files.unshift(f); save(); closeModal(); ui.newFile = null;
    if (asDraft) { ui.files.show = 'drafts'; go('#/files'); toast('Saved as a draft – find it under Show → Draft files'); return; }
    if (parseHash().parts[0] === 'upload') { ui.upload.fileId = f.id; render(); } else go(`#/file/${f.id}`);
    toast(`File "${f.name}" created.`);
  },

  /* file view */
  fileTab: el => { ui.fileTab = el.dataset.k; const f = currentFile(); refreshSide(f); if (ui.fileTab === 'cover' && $('#side')) { $('#side').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); scrollToPage('cover'); } },
  flipGo: el => flipTurn(((ui.flipAt || {})[$('.flip-view')?.dataset.f] || 0) + +el.dataset.dir),
  flipTo: el => flipTurn(+el.dataset.i),
  fileView: el => { ui.fileView = el.dataset.k; render(); if (ui.fileView === 'pages') requestAnimationFrame(() => $('.folio-panel')?.scrollIntoView({ block: 'start', behavior: 'smooth' })); },
  openFolio: el => { ui.fileView = 'pages'; render(); requestAnimationFrame(() => scrollToPage(el.dataset.pg, true)); },
  toastMsg: el => toast(el.dataset.msg),
  letterTab: el => { ui.letterTab = el.dataset.k; render(); },
  starDoc: () => { const { f, d } = curLetter(); d.starred = !d.starred; save(); render(); },
  rmTag: el => { const { d } = curLetter(); d.tags.splice(+el.dataset.i, 1); save(); render(); },
  saveLetterMeta: () => { const { f, d } = curLetter(); const v = id => $('#' + id).value.trim();
    if (!v('lm-subj')) { toast('Give the letter a subject.'); $('#lm-subj').focus(); return; }
    Object.assign(d, { from: v('lm-from'), senderRef: v('lm-ref'), senderRefDate: v('lm-rdate'), subject: v('lm-subj'), received: v('lm-recv') || d.received, confidentiality: v('lm-conf') }); d.modified = now(); f.updated = now(); save(); render(); toast('Metadata saved'); },
  newVersion: () => { const { d } = curLetter(); const vs = docVersions(d), last = vs[vs.length - 1]; vs.push({ ...last, v: last.v + 1, by: me().name, at: now(), scan: 'Clean' }); d.version = last.v + 1; d.modified = now(); save(); render(); toast(`Version ${last.v + 1} uploaded`); },
  addXrefDoc: () => { const { d } = curLetter(); const id = $('#lx-doc').value; if (!id) { toast('Choose a letter to cross-reference.'); return; } (d.crossRefs = d.crossRefs || []).push(id); save(); render(); toast('Cross-reference added'); },
  addEncDoc: () => { const { d } = curLetter(); const t = $('#lx-enc').value.trim(); if (!t) { toast('Describe the enclosure first.'); return; } (d.enclosures = d.enclosures || []).push({ description: t, quantity: '', kept_at: '' }); save(); render(); },
  addBookDoc: () => { const { d } = curLetter(); const t = $('#lx-bt').value.trim(), u = $('#lx-bu').value.trim(); if (!t) { toast('Give the subject or title.'); return; } if (u && !/^https?:\/\//.test(u)) { toast('Links start with http:// or https://'); return; } (d.books = d.books || []).push({ title: t, author: $('#lx-ba').value.trim(), url: u }); save(); render(); },
  postLetterComment: () => { const { d } = curLetter(); const t = $('#lt-cm').value.trim(); if (!t) { toast('Write a comment first.'); $('#lt-cm').focus(); return; } (d.comments = d.comments || []).push({ text: t, by: meId(), at: now() }); save(); render(); toast('Comment posted'); },
  goPage: (el, e) => { e.preventDefault(); scrollToPage(el.dataset.pg); },
  coverColour: el => { const f = currentFile(); f.cover.color = el.dataset.v; f.updated = now(); save(); repaintCovers(f); refreshSide(f); },
  print: () => printFile(),
  senderAdd: () => { const v = val('ms-new').trim(); if (!v) { $('#ms-new').focus(); return; }
    if (S.senders.some(x => x.name.toLowerCase() === v.toLowerCase())) { toast('That name is already on the list'); return; }
    S.senders.push({ id: nid('ms'), name: v, as: 'sender', on: true }); save(); render(); toast('Sender added.'); },
  senderEdit: el => { ui.senders.edit = el.dataset.id; render(); $('#ms-edit')?.focus(); },
  senderSave: el => { const x = S.senders.find(y => y.id === el.dataset.id), v = val('ms-edit').trim(); if (v) x.name = v; ui.senders.edit = ''; save(); render(); toast('Renamed.'); },
  senderToggle: el => { const x = S.senders.find(y => y.id === el.dataset.id); x.on = !x.on; save(); render(); },
  gridExcel: el => { const f = getFile(el.dataset.id), q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['Date', 'Folio', 'Document', 'Step', 'Officer to see', 'Initials', 'Acknowledged'], ...gridRows(f).map(r => [fmtDT(r.date), r.folio, r.doc, r.step, r.to, r.initials, r.ack])];
    saveFile(`File grid – ${f.ref.replace(/\//g, '-')}.csv`, rows.map(r => r.map(q).join(',')).join('\n'), 'text/csv'); },
  setActivity: el => { const f = getFile(el.dataset.id); f.activity = nextLife(activity(f)); save(); render(); toast(`${f.name} is now ${f.activity}. ${LIFE_NOTE[f.activity]}`); },
  tfClear: el => { const o = (ui.tf[el.dataset.k] || {}).open; ui.tf[el.dataset.k] = { fac: {}, open: o }; render(); },
  tfPage: el => { const st = ui.tf[el.dataset.k] || (ui.tf[el.dataset.k] = { fac: {} }); st.pg = (st.pg || 1) + +el.dataset.d; tfApply(el.closest('.tf-block')); },
  tfToggle: el => { const st = ui.tf[el.dataset.k] || (ui.tf[el.dataset.k] = { fac: {} }); st.open = !st.open; const bar = el.closest('.tf'); bar.classList.toggle('is-open', st.open); el.setAttribute('aria-expanded', st.open); },
  guideMode: el => { ui.guideMode = el.dataset.k; render(); },
  tutorial: () => { ui.guideMode = 'tour'; go('#/guide'); render(); },
  tutPage: el => go(`#/tutorial/${el.dataset.id}`),
  tourStart: el => startTour(el.dataset.id, +(el.dataset.step || 0)),
  tutZoom: el => { const z = document.createElement('div'); z.className = 'qb-tour-zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', 'Screenshot'); z.innerHTML = `<img src="${el.dataset.src}" alt="Screenshot: ${esc(el.dataset.title)}">`;
    const close = () => { z.remove(); removeEventListener('keydown', k); }; const k = e => { if (e.key === 'Escape') close(); };
    z.addEventListener('click', close); addEventListener('keydown', k); document.body.appendChild(z); },
  toggleMv: () => { ui.showMv = !ui.showMv; render(); },
  handOver: () => { ui.ho = { fileId: '', what: 'file', docId: '', toKind: 'officer', to: '', room: '', purpose: '', err: '' }; handOverModal(); },
  hoSave: () => {
    const o = ui.ho;
    o.err = !o.fileId ? 'Select the physical file.' : o.what === 'document' && !o.docId ? 'Select a document in this file.' : o.toKind === 'officer' && !o.to ? 'Choose who the file is handed over to.' : o.toKind === 'room' && !o.room.trim() ? 'Enter the room or office.' : '';
    if (o.err) { handOverModal(); return; }
    S.handovers.push({ id: nid('h'), fileId: o.fileId, what: o.what, docId: o.what === 'document' ? o.docId : null, toKind: o.toKind, to: o.toKind === 'officer' ? o.to : '', room: o.toKind === 'room' ? o.room.trim() : '', purpose: o.purpose.trim(), status: 'SENT', sent: now(), by: meId() });
    if (o.toKind === 'officer') notify(o.to, `${o.what === 'file' ? 'Physical file' : 'A document'} handed over to you – please acknowledge receipt.`, meId(), o.fileId);
    save(); closeModal(); go('#/physical?tab=SENT'); toast(o.what === 'file' ? 'File handed over. Waiting for receipt.' : 'Document handed over. Waiting for receipt.');
  },
  hoReceive: el => { const h = S.handovers.find(x => x.id === el.dataset.id); h.status = 'RECEIVED'; h.received = now(); save(); render(); toast('Receipt acknowledged.'); },
  hoReturn: el => { const h = S.handovers.find(x => x.id === el.dataset.id); h.status = 'RETURNED'; h.returned = now(); save(); render(); toast('Returned to records.'); },
  hoAckReturn: el => rackModal(S.handovers.find(x => x.id === el.dataset.id)),
  hoAckSave: el => { const h = S.handovers.find(x => x.id === el.dataset.id); const v = $('#rk').value.trim(); if (v) getFile(h.fileId).location = v; h.status = 'CLOSED'; h.closed = now(); save(); closeModal(); render(); toast('Return acknowledged.'); },
  recSend: () => {
    const R = ui.rec;
    if (R.type === 'OPEN') { const leaf = planLeaf('rq'); R.series = leaf || ''; R.subject = planLeafName('rq'); R.planRef = leaf; }
    R.err = R.type === 'OPEN' ? (!R.series ? 'Choose the class (and sub-class), then give the subject of the file.' : planCurrent(R.series) ? 'This file is already open. Open a new volume instead.' : S.recReqs.some(x => x.type === 'OPEN' && x.planRef === R.series && !x.fileId && x.status !== 'Rejected') ? 'This file has already been asked for.' : '') : (!R.fileId ? 'Select a file.' : '');
    if (!R.err && !R.reason) R.err = 'Select a reason.';
    if (!R.err && R.type === 'DISPOSE' && getFile(R.fileId)?.legalHold) R.err = 'This file is under legal hold, so it is suspended from disposal.';
    if (!R.err && R.type === 'DISPOSE' && R.reason === ARCHIVES && !(R.box || '').trim()) R.err = 'Enter the archival carton box number.';
    if (!R.err && R.type === 'CLOSE' && R.reason === SUPERSEDED && !R.sup) R.err = 'Choose the file that supersedes it.';
    if (R.err) { render(); return; }
    S.recReqs.push({ id: nid('q'), type: R.type, series: R.series.trim(), subject: R.subject.trim(), planRef: R.type === 'OPEN' ? R.planRef : undefined, fileId: R.type === 'OPEN' ? null : R.fileId, reason: R.reason, supersededBy: R.type === 'CLOSE' && R.reason === SUPERSEDED ? R.sup : undefined, box: R.type === 'DISPOSE' && R.reason === ARCHIVES ? R.box.trim() : '', status: 'Awaiting approval', at: now(), by: meId() });
    Object.assign(R, { series: '', subject: '', fileId: '', reason: '', box: '', sup: '', err: '' }); if (ui.pick) delete ui.pick.rq; save(); render(); toast('Sent for approval.');
  },
  /* The Director of Records decides; closing makes the file semi-active, disposal waits for the National Archives certificate */
  recDecide: el => {
    const x = S.recReqs.find(r => r.id === el.dataset.id), k = el.dataset.k, f = x.fileId && getFile(x.fileId);
    if (k === 'Approved' && x.type === 'DISPOSE' && f?.legalHold) { toast('This file is under legal hold, so it cannot be disposed of.'); return; }
    Object.assign(x, { status: k, decision: now(), decidedBy: 'dor' });
    if (k === 'Approved' && x.type === 'CLOSE' && f) { f.state = 'Closed'; f.activity = 'Semi-Current'; f.closedAt = now(); f.closeReason = x.reason; if (x.supersededBy) f.supersededBy = x.supersededBy; }
    if (k === 'Approved' && x.type === 'DISPOSE' && f && x.box) f.box = x.box;
    save(); render(); toast(k === 'Approved' ? (x.type === 'CLOSE' ? `${f?.name || 'The file'} is closed and now Semi-Current.` : x.type === 'DISPOSE' ? 'Approved. Upload the National Archives certificate to complete the disposal.' : 'Approved. Create the file when ready.') : 'Request rejected.');
  },
  legalHold: el => { const f = getFile(el.dataset.id); f.legalHold = !f.legalHold; save(); render(); toast(f.legalHold ? `${f.name} is under legal hold. It cannot be disposed of.` : `Legal hold lifted on ${f.name}.`); },
  setMaxFolios: () => { const v = parseInt($('#set-maxf').value, 10); if (!(v >= 20 && v <= 1000)) { toast('Enter a number from 20 to 1000.'); return; } S.maxFolios = v; save(); render(); toast(`A volume is now full at ${v} folios.`); },
  recCancel: el => { const x = S.recReqs.find(r => r.id === el.dataset.id); x.status = 'Cancelled'; save(); render(); toast('Request cancelled.'); },
  recAsk: el => { Object.assign(ui.rec, { type: el.dataset.k, fileId: el.dataset.id, reason: '', err: '' }); go('#/records?tab=requests'); toast(`Choose a reason, then send the ${el.dataset.k === 'CLOSE' ? 'closing' : 'disposal'} request for approval.`); },
  userEdit: el => { const x = PEOPLE[el.dataset.id], u = (S.userInfo || {})[x.id] || {}, [first, ...rest] = x.name.split(' ');
    const fld = (id, l, v, req, extra = '') => `<div class="field"><label for="ue-${id}">${l}${req ? ' <span class="req">*</span>' : ' <span class="muted" style="font-weight:500">(optional)</span>'}</label><input class="input" id="ue-${id}" value="${esc(v || '')}" ${extra}><p class="field-err" id="ue-${id}-err" role="alert" hidden></p></div>`;
    modal(`${mHead('user', 'Edit user', esc(x.name))}<div class="modal-b"><div class="two">${fld('first', 'First name', u.first || first, true)}${fld('other', 'Other names', u.other ?? rest.join(' '), false)}</div>
      <div class="two">${fld('email', 'Email address', u.email || emailOf(x), true, 'type="email" autocomplete="off"')}${fld('phone', 'Phone number', u.phone, false, 'type="tel" placeholder="e.g. 0712 345 678" autocomplete="off"')}</div>
      <p class="hint">${ic('info')} A phone number is not needed to update a user. Add one when the user has it.</p>
      <dl class="kv"><dt>Role</dt><dd>${ROLE_LABEL[x.role] || 'Officer'}</dd><dt>Designation</dt><dd>${esc(x.title)}</dd></dl></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="userSave" data-id="${x.id}">${ic('check')} Update user</button></div>`, '', '#ue-first'); },
  userSave: el => { const id = el.dataset.id, first = need('ue-first', 'First name'); if (!first) return; const email = need('ue-email', 'Email address'); if (!email) return;
    const phone = val('ue-phone').trim(); if (phone && !/^[+\d][\d\s-]{6,}$/.test(phone)) { const e = $('#ue-phone-err'); e.textContent = 'Enter a valid phone number, or leave it empty.'; e.hidden = false; return; }
    S.userInfo = S.userInfo || {}; S.userInfo[id] = { first, other: val('ue-other').trim(), email, phone }; save(); closeModal(); render(); toast(`${PEOPLE[id].name} updated.`); },
  closedExcel: () => { const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`, rows = [['Reference', 'Volume', 'Subject', 'Date closed', 'Reason', 'Superseded by', 'Stage', 'Location', 'Box']];
    S.files.filter(f => !f.draft && f.state === 'Closed').forEach(f => { const x = S.recReqs.filter(r => r.type === 'CLOSE' && r.fileId === f.id && r.status === 'Approved').pop(); rows.push([f.ref, f.vol, f.name, fmtDay(f.closedAt || x?.decision), f.closeReason || x?.reason || '', getFile(f.supersededBy)?.ref || '', activity(f), f.location, f.box || '']); });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' })); a.download = 'closed-file-register.csv'; a.click(); toast(`Downloaded the Closed File Register (${rows.length - 1} files).`); },
  regExcel: el => { const out = el.dataset.k === 'outward', q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = S.files.flatMap(f => f.docs.filter(d => out ? d.kind === 'response' : d.kind !== 'response').map(d => ({ f, d }))).sort((a, b) => b.d.date.localeCompare(a.d.date));
    const head = out ? ['Date', 'To', 'Subject', 'Written by', 'File reference', 'File', 'Folio', 'Dispatch'] : ['No.', 'Received', 'From', 'Subject', 'File reference', 'File', 'Folio', 'Status'];
    const extra = out ? [] : (S.letters || []).filter(l => !l.fileId).map(l => [letterNo(l), fmtDay(l.received), l.from, l.title, '', 'Not filed yet', '', LETTER_STAGE[l.stage][0]]);
    const body = [...extra, ...rows.map(({ f, d }, i) => out
      ? [fmtDay(d.date), d.to, d.title, d.from, f.ref, f.name, d.folio, S.dispatch[d.id] ? 'Sent' : 'Waiting']
      : [`IN/26/${String(d.serial || rows.length - i).padStart(3, '0')}`, fmtDay(d.date), d.from, d.title, f.ref, f.name, d.folio, 'Filed'])];
    saveFile(`${out ? 'Outward' : 'Inward'} Mail Register.csv`, [head, ...body].map(r => r.map(q).join(',')).join('\n'), 'text/csv');
    toast(`Downloaded the ${out ? 'outward' : 'inward'} mail register (${rows.length} ${rows.length === 1 ? 'entry' : 'entries'}).`); },
  recRegExcel: () => { const R = ui.rec, { head, rows } = lcRegister(R.reg, R.year), q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    saveFile(`${LC_REGS[R.reg]} ${R.year}.csv`, [head, ...rows].map(r => r.map(q).join(',')).join('\n'), 'text/csv'); },
  censusStart: () => {
    const C = ui.census;
    const title = C.title.trim() || `${C.covers === 'hr' ? 'Personnel files' : 'Registry'} census, ${new Date(C.date || Date.now()).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}`;
    const files = S.files.filter(f => !f.draft && f.state !== 'Disposed' && (C.covers === 'all' || f.registry === 'hr'));
    const c = { id: nid('c'), title, date: C.date || now().slice(0, 10), covers: C.covers, by: C.by.trim() || `${me().title}, ${me().name}`, at: now(), closed: false, items: files.map(f => ({ fileId: f.id, recorded: f.location, status: 'NONE' })) };
    S.censuses.push(c); C.id = c.id; C.title = ''; C.by = ''; save(); render(); toast('Census started. Every file has been listed.');
  },
  censusOpen: el => { ui.census.id = el.dataset.id; go(`#/census?id=${el.dataset.id}`); },
  censusMark: el => censusMarkModal(S.censuses.find(c => c.id === el.dataset.c), +el.dataset.i, el.dataset.k),
  censusMarkSave: el => {
    const c = S.censuses.find(x => x.id === el.dataset.c), it = c.items[+el.dataset.i], k = el.dataset.k;
    it.status = k; it.officer = $('#cm-off').value.trim(); if (k === 'FOUND') { it.foundAt = $('#cm-at').value.trim(); it.remarks = ''; } else { it.remarks = $('#cm-rem').value.trim(); it.foundAt = ''; }
    save(); closeModal(); render();
  },
  censusClose: el => confirmBox('Close census', 'Close this census? You will not be able to change the checks after this.', 'close', 'Cancel', 'censusCloseYes" data-id="' + el.dataset.id, 'Close census'),
  censusCloseYes: el => { const c = S.censuses.find(x => x.id === el.dataset.id); c.closed = true; save(); closeModal(); render(); toast('Census closed.'); },
  censusExcel: el => {
    const c = S.censuses.find(x => x.id === el.dataset.id); const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['File reference', 'Subject', 'Recorded location', 'Status', 'Found at', 'Officer', 'Remarks'], ...c.items.map(it => { const f = getFile(it.fileId); return [f.ref, f.name, it.recorded, CEN_STATUS[it.status][0], it.foundAt, it.officer, it.remarks]; })];
    saveFile(`${c.title.replace(/[^\w ,-]+/g, '')}.csv`, rows.map(r => r.map(q).join(',')).join('\n'), 'text/csv');
  },
  toggleTheme: () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('edrms-theme', theme); localStorage.setItem('edrms-theme-pref', theme); } catch (e) { /* storage blocked */ }
    if (typeof themePref !== 'undefined') themePref = theme;
    const root = document.documentElement; root.classList.add('qb-theme-transition'); root.dataset.theme = theme;
    setTimeout(() => root.classList.remove('qb-theme-transition'), 500);
    $$('.qb-theme-toggle').forEach(b => { b.classList.toggle('is-dark', theme === 'dark'); b.setAttribute('aria-checked', theme === 'dark'); });
  },

  toggleNotes: el => { ui.hideNotes = !ui.hideNotes; $('.pages')?.classList.toggle('hide-notes', ui.hideNotes); el.innerHTML = `${ic('eye')} ${ui.hideNotes ? 'Show notes' : 'Hide notes'}`; el.setAttribute('aria-pressed', ui.hideNotes); },
  openDraft: el => {
    const f = getFile(el.dataset.id);
    if (!f.ref) { ui.fileTab = 'cover'; toast('Give the file a reference number first'); refreshSide(f); return; }
    f.draft = false; f.created = now(); f.updated = now(); save(); render(); toast(`${f.name} is now open in ${regName(f.registry)}`);
  },
  deleteDraft: el => { S.files = S.files.filter(x => x.id !== el.dataset.id); save(); go('#/files'); toast('Draft deleted'); },
  showDrafts: () => { ui.files.show = 'drafts'; go('#/files'); },
  aiIdx: el => { ui.aiIdx = +el.dataset.i; const c = $('.ai-sugg'); if (c) c.outerHTML = aiCard(); },
  sendFile: el => sendModal(getFile(el.dataset.id), el.dataset.to),
  confirmSend: el => {
    const f = getFile(el.dataset.id), isMark = el.dataset.to === 'marking', note = val('sd-note');
    let to = val('sd-to');
    if (isMark) {
      const picks = $$('[data-change=smPick]');
      if (!picks.some(c => c.checked)) { const e = $('#sm-err'); e.textContent = 'Tick at least one letter or document to send.'; e.hidden = false; return; }
      f.keptBack = picks.filter(c => !c.checked).map(c => c.value);
      f.sentDocs = picks.filter(c => c.checked).map(c => c.value);
      if (!to) to = 'vera';
    }
    if (note) addMinute(f, [...liveDocs(f)].sort(byFolio).pop(), note, meId());
    f.stage = isMark ? 'marking' : 'action'; f.withUser = to; f.sentBy = meId(); f.delegatedBy = null;
    if (isMark) { f.markedTo = null; f.instruction = null; }
    move(f, meId(), to);
    notify(to, isMark ? 'A file was sent to you to mark.' : 'A file was sent to you to act on.', meId(), f.id);
    save(); closeModal(); render(); toast(isMark ? 'File sent to the Marking Officer.' : `Sent to ${person(to).name}`);
  },
  sendOutside: el => { const f = getFile(el.dataset.f || el.dataset.id); sendOutsideModal(f, el.dataset.d); },
  sendOutsideSave: el => {
    const f = getFile(el.dataset.id), to = val('so-to').trim(), ids = $$('input[name=so-l]:checked').map(c => c.value);
    const err = m => { const e = $('#so-err'); e.textContent = m; e.hidden = false; };
    if (!to) return err('Choose who it is being sent to.');
    if (!S.senders.some(x => x.on && x.name.toLowerCase() === to.toLowerCase())) return err('Only people who are already senders in the Inward Mail Register can be chosen. Add the name on Mail Senders first.');
    if (!ids.length) return err('Tick at least one letter.');
    const ds = val('so-date'), rec = { at: ds ? new Date(ds + 'T12:00:00').toISOString() : now(), to, ref: val('so-ref'), how: val('so-how'), remarks: val('so-rem'), by: meId() };
    ids.forEach(id => { S.dispatch[id] = rec; });
    const sx = S.senders.find(x => x.name.toLowerCase() === to.toLowerCase()); if (sx.as === 'sender') sx.as = 'both';
    save(); closeModal(); render(); toast('Sent outside and recorded in the Outward Mail Register.');
  },
  fileAway: el => { const f = getFile(el.dataset.id); f.stage = 'filed'; f.updated = now(); save(); render(); toast(`${f.name} filed away`); },
  retrieve: el => { const f = getFile(el.dataset.id); f.stage = 'registry'; f.updated = now(); save(); render(); toast('File is back in the Registry'); },
  markFile: el => markModal(getFile(el.dataset.id)),
  confirmMark: el => {
    const f = getFile(el.dataset.id), ins = need('mk-ins', 'Instruction'); if (!ins) return;
    const to = val('mk-to'), d = getDoc(f, val('mk-folio')) || liveDocs(f).pop();
    const by = meId();
    addMinute(f, d, `${person(to).title} – ${ins}`, by, { ink: 'red' });
    const st = val('mk-sticky'); if (st && d) d.stickies.push({ id: nid('s'), text: st, by, at: now(), x: 63, y: 12, color: 'yellow', to, folded: false });
    f.stage = 'returned_marking'; f.withUser = 'registry'; f.markedTo = to; f.instruction = ins; f.sentBy = by;
    move(f, by, 'registry');
    notify('registry', `Marked to ${person(to).name}. Returned from marking.`, by, f.id);
    save(); closeModal(); render(); toast('Marked and returned to the Registry');
  },
  sign: el => { const f = getFile(el.dataset.f), d = getDoc(f, el.dataset.d); if (!signState(d.marks).can) { toast(role() === 'marking' ? 'You have already signed this document.' : 'This document is already stamped and signed. It cannot be signed again.'); return; } stampEditorDoc(f, d); },
  validate: el => { const f = getFile(el.dataset.file), d = getDoc(f, el.dataset.doc); d.status = 'filed'; f.updated = now(); save(); render(); toast(`Folio ${d.folio} added to ${f.name}`); },

  /* comments */
  addComment: el => {
    const f = getFile(el.dataset.f), d = getDoc(f, el.dataset.d);
    if (ui.editing) ACT.mnCancel();
    const m = { id: nid('m'), n: null, text: '', by: meId(), at: now(), x: 30, y: 38, w: 40, ink: 'blue', font: 'neat' };
    d.minutes.push(m); ui.sel = { f: f.id, d: d.id, id: m.id }; ui.editing = m.id;
    repaintLayer(f.id, d.id);
    $('#mn-edit')?.closest('.mn').scrollIntoView({ behavior: 'smooth', block: 'center' });
  },
  mnInk: el => { const { f, d, m } = selMinute(); if (!m) return; if (ui.editing) m.text = $('#mn-edit')?.value ?? m.text; m.ink = el.dataset.v; if (!ui.editing) save(); repaintLayer(f.id, d.id); },
  mnFont: el => { const { f, d, m } = selMinute(); if (!m) return; if (ui.editing) m.text = $('#mn-edit')?.value ?? m.text; m.font = el.dataset.v; if (!ui.editing) save(); repaintLayer(f.id, d.id); },
  mnSave: () => {
    const { f, d, m } = selMinute(); if (!m) return;
    const text = ($('#mn-edit')?.value || '').trim(); if (!text) { toast('Write your comment first'); $('#mn-edit')?.focus(); return; }
    m.text = text; if (!m.n) m.n = nextMinuteNo(f, d); m.at = now(); ui.editing = null; f.updated = now();
    save(); repaintLayer(f.id, d.id); refreshSide(f); toast(`Minute ${m.n} added – drag it anywhere on the page`);
  },
  mnCancel: () => {
    const { f, d, m } = selMinute(); ui.editing = null;
    if (m && !m.n) d.minutes = d.minutes.filter(x => x.id !== m.id);
    ui.sel = null; if (f) repaintLayer(f.id, d.id);
  },
  mnDel: () => { const { f, d, m } = selMinute(); if (!m) return; d.minutes = d.minutes.filter(x => x.id !== m.id); ui.sel = null; save(); repaintLayer(f.id, d.id); refreshSide(f); toast(`Minute ${m.n} deleted`); },

  /* sticky notes */
  addSticky: el => { const f = getFile(el.dataset.f); stickyModal(f, getDoc(f, el.dataset.d)); },
  snColour: el => { ui.stickyColor = el.dataset.v; $('#sn-sw').innerHTML = stickySwatches(); $('#sn-text').style.background = stickyCol(ui.stickyColor); },
  confirmSticky: el => {
    const f = getFile(el.dataset.f), d = getDoc(f, el.dataset.d), text = need('sn-text', 'Note'); if (!text) return;
    const to = val('sn-to'), n = d.stickies.length;
    d.stickies.push({ id: nid('s'), text, by: meId(), at: now(), x: clamp(58 - n * 4, 4, 70), y: clamp(10 + n * 9, 4, 80), color: ui.stickyColor, to, folded: false });
    if (to !== 'public') notify(to, `Left you a sticky note: "${text.slice(0, 40)}"`, meId(), f.id);
    f.updated = now(); save(); closeModal(); repaintLayer(f.id, d.id); refreshSide(f); scrollToPage(d.id, true); toast('Sticky note added – drag it where you want it');
  },
  snFold: el => { const w = el.closest('[data-kind=sticky]'); const f = getFile(w.dataset.f), d = getDoc(f, w.dataset.d), s = d.stickies.find(x => x.id === w.dataset.id); s.folded = !s.folded; save(); repaintLayer(f.id, d.id); },
  snDel: el => { const w = el.closest('[data-kind=sticky]'); const f = getFile(w.dataset.f), d = getDoc(f, w.dataset.d); d.stickies = d.stickies.filter(x => x.id !== w.dataset.id); save(); repaintLayer(f.id, d.id); refreshSide(f); toast('Sticky note removed'); },

  /* responses */
  respond: el => respondModal(getFile(el.dataset.id), el.dataset.folio),
  respMode: el => { ui.resp.mode = el.dataset.k; respondModal(getFile(ui.resp.fid)); },
  pickTpl: el => { ui.resp.tpl = el.dataset.v; $$('.tpl').forEach(b => b.classList.toggle('on', b === el)); },
  viewTpl: () => { if (!ui.resp.subject.trim()) { need('rs-subject', 'Subject'); return; } tplPreview(); },
  backToResp: () => respondModal(getFile(ui.resp.fid)),
  downloadTpl: async () => { const R = ui.resp, f = getFile(R.fid); if (await downloadDoc(R.subject || 'Response', tplHTML(R.tpl, respCtx(f, R)))) toast(inFrame ? 'Saved – opens in Word or any browser' : 'Downloaded as a Word document'); },
  sendResponse: () => {
    const R = ui.resp, f = getFile(R.fid);
    if (!R.subject.trim()) { if ($('#rs-subject')) need('rs-subject', 'Subject'); else { respondModal(f); toast('Subject is required'); } return; }
    if (R.mode === 'upload' && !R.fname) { toast('Choose a file to upload'); return; }
    const c = respCtx(f, R);
    const d = { id: nid('d'), folio: nextSubFolio(f, R.folio), replyTo: R.folio, title: R.subject.trim(), kind: R.mode === 'upload' ? 'attachment' : 'response', template: R.tpl, from: me().name, date: now(),
      edms: 'EDMS-0001-2026-' + String(S.seq + 40).padStart(7, '0'), pages: 1, sizeKB: 120, minutes: [], stickies: [], signed: R.sign, status: 'filed', to: R.to,
      subject: c.subject, body: R.body.trim() ? c.body : LOREM.slice(0, 2), mime: R.mode === 'upload' ? R.fname.split('.').pop().toUpperCase() : undefined };
    f.docs.push(d); f.updated = d.date; ui.resp = null; ui.fileView = 'pages'; save(); closeModal(); render(); scrollToPage(d.id, true); toast(`Response sent as folio ${d.folio}`);
  },
  requestFiles: el => requestModal(getFile(el.dataset.id)),
  confirmRequest: el => {
    const f = getFile(el.dataset.id), why = need('rq-why', 'Reason'); if (!why) return;
    S.requests.unshift({ id: nid('r'), by: meId(), fileId: f.id, want: val('rq-file'), reason: why, at: now(), status: 'open' });
    notify('registry', 'Requested a file.', meId(), f.id); save(); closeModal(); render(); toast('Request sent to the Registry');
  },
  requestAny: () => requestAnyModal(),
  confirmRequestAny: () => {
    const f = getFile(val('ra-file')), why = need('ra-why', 'Reason'); if (!f || !why) return;
    S.requests.unshift({ id: nid('r'), by: meId(), fileId: null, wantId: f.id, want: f.ref, reason: why, at: now(), status: 'open' });
    notify('registry', `Requested file ${f.ref}.`, meId(), f.id); save(); closeModal(); render(); toast('Request sent to the Registry. You will be notified when the file is sent.');
  },
  goBack: el => { const st = ui.navStack || []; go(st.length > 1 ? st[st.length - 2] : (el.dataset.fallback || '#/')); },
  approveReq: el => { const x = S.requests.find(r => r.id === el.dataset.id); x.status = 'sent'; notify(x.by, `Requested file ${x.want} sent to you.`, meId(), x.fileId); save(); render(); toast(`Sent ${x.want} to ${person(x.by).name}`); },
  delegate: el => delegateModal(getFile(el.dataset.id)),
  confirmDelegate: el => {
    const f = getFile(el.dataset.id), note = need('dl-note', 'Instruction'); if (!note) return;
    const to = val('dl-to'); addMinute(f, [...liveDocs(f)].sort(byFolio).pop(), `${person(to).title} – ${note}`, meId());
    f.delegatedBy = meId(); f.withUser = to; move(f, meId(), to);
    notify(to, 'Letter delegated to you.', meId(), f.id); save(); closeModal(); go('#/'); toast(`Delegated to ${person(to).name}`);
  },
  done: el => doneModal(getFile(el.dataset.id)),
  confirmDone: el => {
    const f = getFile(el.dataset.id), note = need('dn-note', 'Closing minute'); if (!note) return;
    addMinute(f, [...liveDocs(f)].sort(byFolio).pop(), note, meId());
    f.stage = 'returned_action'; f.withUser = 'registry'; f.sentBy = meId(); move(f, meId(), 'registry');
    notify('registry', 'File returned from action.', meId(), f.id); save(); closeModal(); go('#/'); toast('Returned to the Registry');
  },

  /* registers */
  dispatch: el => { S.dispatch[el.dataset.id] = now(); save(); render(); toast('Marked as dispatched'); },
  addBringup: el => bringupModal(el?.dataset?.id),
  confirmBringup: () => { const note = need('bu-note', 'Reason'); if (!note) return; S.bringups.push({ id: nid('b'), fileId: val('bu-file'), date: new Date(val('bu-date') + 'T09:00').toISOString(), note, by: meId(), for: val('bu-for'), done: false }); save(); closeModal(); render(); toast('Added to the bring-up diary'); },
  bringupDone: el => { S.bringups.find(b => b.id === el.dataset.id).done = true; save(); render(); toast('Bring-up done'); },
  requestAccess: () => accessModal(),
  confirmAccess: () => { const why = need('ac-why', 'Reason'); if (!why) return; S.access.unshift({ id: nid('a'), by: meId(), fileId: val('ac-file'), reason: why, days: +val('ac-days'), at: now(), status: 'open' }); save(); closeModal(); render(); toast('Access requested'); },
  accessDecide: el => { const a = S.access.find(x => x.id === el.dataset.id); a.status = el.dataset.v; if (a.status === 'approved') a.expires = new Date(Date.now() + a.days * 864e5).toISOString(); notify(a.by, `Access ${a.status}.`, meId(), a.fileId); save(); render(); toast(`Request ${a.status}`); },

  /* upload */
  mbxToggle: el => { const u = ui.upload; u.mbx = u.mbx || {}; u.mbx[el.dataset.k] = !u.mbx[el.dataset.k]; if (!Object.values(u.mbx).some(Boolean)) u.files = []; render(); toast(u.mbx[el.dataset.k] ? `${el.dataset.k === 'gmail' ? 'Gmail' : 'Outlook'} connected (mockup)` : 'Mailbox disconnected'); },
  mbxRefresh: () => { render(); toast('Mailbox refreshed'); },
  upTab: el => { ui.upload.tab = el.dataset.k; ui.upload.files = []; ui.upload.step = 1; ui.upload.err = ''; render(); },
  upNext: () => {
    const u = ui.upload;
    if (!u.files.length) { u.err = u.tab === 'email' ? 'Pick at least one email to import.' : 'Add a document to upload.'; render(); return; }
    u.err = ''; runAI();
  },
  upSignDoc: () => { const u = ui.upload, m = u.metas[u.idx]; if (m._signed) { toast('This document is already stamped and signed. It cannot be signed again.'); return; }
    const pg = (ui.upPage || '').replace('<div class="page">', '<div class="page stp-genpage">');
    stampEditorT({ key: 'u:' + u.idx + ':' + (m._name || ''), sub: esc(m.subject || u.files[u.idx]?.name || 'New letter'), pages: [pg], marks: null,
      onConfirm: mk => { m._marks = mk; m._signed = true; if (/stamped/.test(u.err || '')) u.err = ''; closeModal(); render(); toast(`Stamped and signed by ${me().name}, ${me().title}.`); },
      onCancel: () => closeModal() }); },
  upFull: () => { ui.upload.full = !ui.upload.full; render(); },
  upAnnot: () => toast('Annotate opens once the document is saved into the file'),
  upDl: () => toast(`Downloading ${ui.upload.files[ui.upload.idx]?.name || 'document'}`),
  upChangeFile: () => { ui.upload.changing = true; render(); setTimeout(() => $('[data-change=upMoveFile]')?.focus(), 0); },
  addXrefId: el => { const m = ui.upload.metas[ui.upload.idx]; if (!m.cross_refs.includes(el.dataset.id)) m.cross_refs.push(el.dataset.id); m._touched.cross_refs = true; ui.upload.xq = ''; render(); setTimeout(() => $('#xr-q')?.focus(), 0); },
  upBack: () => { const u = ui.upload; u.err = ''; u.step = 1; render(); },
  upDoc: el => { const u = ui.upload; u.idx = clamp(u.idx + +el.dataset.d, 0, u.files.length - 1); u.err = ''; render(); },
  addEnc: () => { ui.upload.metas[ui.upload.idx].enclosures.push({ description: '', quantity: '', kept_at: '' }); render(); $$('[data-enc]').slice(-3)[0]?.focus(); },
  rmEnc: el => { ui.upload.metas[ui.upload.idx].enclosures.splice(+el.dataset.i, 1); render(); },
  addXrefTyped: () => { const u = ui.upload, m = u.metas[u.idx], note = val('xt-note').trim(), ref = val('xt-ref').trim(); if (!note && !ref) { toast('Write the note first.'); $('#xt-note')?.focus(); return; } (m._xtyped = m._xtyped || []).push({ ref: ref || 'Note', note }); u.xtNote = ''; u.xtRef = ''; render(); toast('Cross-reference note added.'); },
  xrAsNote: () => { const u = ui.upload; u.xtRef = (u.xq || '').trim(); u.xq = ''; render(); setTimeout(() => { $('#xt-note')?.focus(); $('#xt-box')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 30); },
  rmXrefTyped: el => { const m = ui.upload.metas[ui.upload.idx]; m._xtyped.splice(+el.dataset.i, 1); render(); },
  addXrefTypedDoc: () => { const { d } = curLetter(); const ref = val('lx-typed').trim(), note = val('lx-tnote').trim(); if (!ref && !note) { toast('Write the note first.'); $('#lx-tnote')?.focus(); return; } (d.xrefsTyped = d.xrefsTyped || []).push({ ref: ref || 'Note', note }); save(); render(); toast('Cross-reference added.'); },
  rmXrefTypedDoc: el => { const { d } = curLetter(); d.xrefsTyped.splice(+el.dataset.i, 1); save(); render(); },
  rmXref: el => { const m = ui.upload.metas[ui.upload.idx]; m.cross_refs = m.cross_refs.filter(x => x !== el.dataset.id); m._touched.cross_refs = true; render(); },
  upDash: () => { closeModal(); go('#/'); },
  upGoFile: el => { closeModal(); go(`#/file/${el.dataset.f}/doc/${el.dataset.d}`); },
  upSign: el => { const f = getFile(el.dataset.f), d = getDoc(f, el.dataset.d); d.signed = true; save(); closeModal(); go(`#/file/${f.id}/doc/${d.id}`); toast('Signed or stamped. The signed copy will be filed.'); },
  upCancel: () => { if (ui.upload.fileId || ui.upload.files.length) draftModal(); else go('#/'); },
  draftDelete: () => { ui.upload = freshUpload(); closeModal(); go('#/'); },
  draftSave: () => { const u = ui.upload; S.drafts.push({ ...u, step: u.step === 'ai' ? 1 : u.step, files: u.files.map(x => ({ ...x, url: '' })), err: '', at: now() }); save(); ui.upload = freshUpload(); closeModal(); go('#/'); toast('Draft saved'); },
  openDrafts: (el, e) => { e.preventDefault(); const d = S.drafts.pop(); if (d) { ui.upload = { ...d }; save(); render(); toast('Draft restored'); } },
  upClearFile: () => { ui.upload.fileId = ''; render(); },
  upSave: el => {
    const u = ui.upload; let f = getFile(u.fileId);
    u.metas.forEach(m => { m._hr = !!(f && f.registry === 'hr'); });
    for (let i = 0; i < u.metas.length; i++) { const err = validateMeta(u.metas[i]); if (err) { u.idx = i; u.err = err; render(); return; } }
    if (!f) {   /* version 2 journey: a new letter, not in a file yet */
      let serial = Math.max(0, ...(S.letters || []).map(l => l.serial), S.files.flatMap(ff => ff.docs).filter(d => d.kind !== 'response').length);
      const send = el && el.dataset && el.dataset.send === '1';
      if (send) { const i = u.metas.findIndex(m => !m._signed); if (i >= 0) { u.idx = i; u.err = 'You cannot send this document until it is stamped and signed. Press Stamp and sign, place them, then try again.'; render(); return; } }
      const made = u.files.map((x, i) => { const m = u.metas[i];
        return { id: nid('L'), kind: /\.(xlsx|xls|csv)$/i.test(x.name) ? 'Document' : undefined, serial: m.serial_no ? +m.serial_no : ++serial, title: m.subject.trim(), from: m.source_name.trim(), senderRef: m.sender_ref_no.trim(), received: new Date(m.date_received + 'T09:00').toISOString(),
          pages: m._pages, conf: m.confidentiality_level, classCode: m.class_code, subclass: m.subclass, stage: 'registry', uploadedBy: meId(), movements: [], fileName: x.name }; });
      S.letters = [...made, ...(S.letters || [])];
      /* A stamp added on the upload screen goes onto the letter */
      made.forEach((l, i) => { const m = u.metas[i]; letterDoc(l); if (m._signed) l.doc.marks = JSON.parse(JSON.stringify(m._marks || { page: 0, stamp: { on: true, x: 60, y: 70, w: 28, by: meId(), at: now(), label: stampLabelFor(meId()) }, sign: { on: true, x: 8, y: 76, w: 32, by: meId(), at: now() }, locked: true }));
        if (m._xtyped?.length) l.xrefsTyped = m._xtyped.map(x => ({ ...x })); });
      made.forEach(l => { if (l.from && !S.senders.some(x => x.name.toLowerCase() === l.from.toLowerCase())) S.senders.push({ id: nid('ms'), name: l.from, as: 'sender', on: true }); });
      save(); ui.upload = freshUpload();
      go(made.length === 1 ? letterOpen(made[0]) : '#/correspondence?tab=marking');
      if (send) setTimeout(() => letterSendModal(made.map(l => l.id), 'marking'), 60);
      else toast(`${made.length === 1 ? 'Letter saved' : plural(made.length, 'letter') + ' saved'}. Send ${made.length === 1 ? 'it' : 'them'} to a Marking Officer when ready.`);
      return;
    }
    if (liveDocs(f).length + u.files.length > fileMax(f)) { f = roomFor(f, u.files.length); u.fileId = f.id; }   /* full: the next volume opens automatically */
    let folio = parseInt(nextFolio(f), 10);
    let serial = S.files.flatMap(ff => ff.docs).filter(d => d.kind !== 'response').length;
    const added = u.files.map((x, i) => {
      const m = u.metas[i], ext = m._ext;
      const fno = String(folio++);   // always the next folio in the file
      const d = { id: nid('d'), folio: fno, title: m.subject.trim(), kind: ['PNG', 'JPG', 'JPEG', 'XLSX'].includes(ext) ? 'attachment' : 'letter', mime: ext,
        from: m.source_name.trim(), date: new Date(m.date_received + 'T09:00').toISOString(), edms: 'EDMS-0001-2026-' + String(S.seq + 40).padStart(7, '0'), pages: m._pages, sizeKB: x.kb || 240,
        minutes: [], stickies: [], signed: false, status: 'filed', to: 'The Principal Secretary, State Department for Medical Services', subject: m.subject.trim().toUpperCase(), body: LOREM,
        uploadedBy: meId(), senderRef: m.sender_ref_no.trim(), senderRefDate: m.sender_ref_date, serial: m.serial_no ? +m.serial_no : ++serial,
        confidentiality: m.confidentiality_level, classCode: m.class_code, subclass: m.subclass, hrCat: m.hr_cat || undefined, restricted: m.restricted, crossRefs: m.cross_refs, enclosures: m.enclosures.filter(e => e.description.trim()) };
      f.docs.push(d); return d;
    });
    added.forEach(d => { if (d.from && !S.senders.some(x => x.name.toLowerCase() === d.from.toLowerCase())) S.senders.push({ id: nid('ms'), name: d.from, as: 'sender', on: true }); });
    f.updated = now(); save(); ui.upload = freshUpload(); render();
    filedModal(f, added);
  },

  /* guide */
  guideGo: (el, e) => { e.preventDefault(); if (ui.guideQ) { ui.guideQ = ''; render(); } $('#g-' + el.dataset.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); $$('.guide-toc a').forEach(a => a.classList.toggle('on', a.dataset.id === el.dataset.id)); },

  /* AI Support */
  fabToggle: () => setFab(!ui.fabOpen),
  fabGuide: () => { setFab(false); go('#/guide'); },
  fabChat: () => openChat(),
  aipAsk: el => aipAsk(el.dataset.q),
  aipSend: () => { const i = $('#aip-q'); const q = i.value; i.value = ''; aipAsk(q); },
  aipNew: () => { ui.chat = []; render(); },
  fabCapture: () => captureScreen(),
  corrToggle: () => { const g = document.querySelector('.nav-grp'); ui.corrOpen = !(g && g.classList.contains('open')); render(); },
  dashAskQ: el => { ui.welcome = ui.welcome || { q: '', chatId: null }; ui.welcome.chatId = null; go('#/home'); setTimeout(() => typeof wRun === 'function' && wRun(el.dataset.q), 60); },
  dashAsk: () => { const q = ($('#ask-q')?.value || '').trim(); if (!q) { $('#ask-q')?.focus(); return; }
    ui.welcome = ui.welcome || { q: '', chatId: null }; ui.welcome.chatId = null; go('#/home'); setTimeout(() => typeof wRun === 'function' && wRun(q), 60); },
  closeChatSoft: () => { $('#ai-panel')?.remove(); },
  closeChat: () => { $('#ai-panel')?.remove(); $('.qb-side-ai')?.classList.remove('is-active'); },
  aiFaq: el => aiAsk(el.dataset.q),
  aiSend: () => { const i = $('#ai-q'); aiAsk(i.value); i.value = ''; },
  capUndo: () => { ui.capRects.pop(); ui.cap.text = val('cap-text'); captureModal(); },
  capType: el => { ui.cap.type = el.dataset.v; $$('.type-seg button').forEach(b => { const on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); },
  capRetake: () => { ui.cap.text = val('cap-text'); captureScreen(true); },
  capDownload: () => composeCap(2400).toBlob(b => saveFile(`edrms-issue-${new Date().toISOString().slice(0, 10)}.png`, b, 'image/png')),
  capSubmit: () => {
    const text = need('cap-text', 'Description'); if (!text) return;
    const C = ui.cap;
    const issue = { id: nid('i'), at: now(), page: pageName(), type: C.type, text, by: meId(), img: C.src && C.attach ? composeCap(900).toDataURL('image/jpeg', .7) : '' };
    S.issues.unshift(issue);
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { issue.img = ''; save(); }
    closeModal(); toast('Thanks – your report was sent to support');
    if (parseHash().parts[0] === 'settings') render();
  },
};


document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]');
  if (a && ACT[a.dataset.act]) {
    if (a.tagName === 'A' && a.getAttribute('href') && a.dataset.act === 'close') { e.preventDefault(); closeModal(); go(a.getAttribute('href')); return; }
    e.preventDefault(); ACT[a.dataset.act](a, e); return;
  }
  if ($('#acct-menu') && !e.target.closest('#acct-menu')) closeAcct();
  if (ui.fabOpen && !e.target.closest('#fab')) setFab(false);
  const link = e.target.closest('a[href^="#/"]');
  if (link) { e.preventDefault(); if (link.closest('#overlay, #drawer')) closeModal(); go(link.getAttribute('href')); return; }
  const h = e.target.closest('[data-href]');
  if (h && (h.tagName === 'BUTTON' || !e.target.closest('a,button,input,select,label'))) go(h.dataset.href);
});
/* Flip view: arrow keys and swipe turn the pages */
document.addEventListener('keydown', e => {
  if (!$('.flip-view') || /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable || $('#overlay')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); flipTurn(((ui.flipAt || {})[$('.flip-view').dataset.f] || 0) + (e.key === 'ArrowRight' ? 1 : -1)); }
});
(() => { let x0 = null, y0 = 0;
  document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('#flip-stage') && e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; } });
  document.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) flipTurn(((ui.flipAt || {})[$('.flip-view')?.dataset.f] || 0) + (dx < 0 ? 1 : -1)); });
})();
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && S.session) { e.preventDefault(); paletteModal(); }
  if (e.key === 'Escape' && $('#acct-menu')) { closeAcct(true); return; }
  if (e.key === 'Escape') { if (ui.editing) ACT.mnCancel(); else if (ui.fabOpen) setFab(false); else if ($('#ai-panel') && !$('#overlay')) $('#ai-panel').remove(); else closeModal(); }
  if (e.key === 'Enter' && e.target.classList?.contains('fcard')) go(e.target.dataset.href);
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.folio-tbl tr[data-href]')) { e.preventDefault(); go(e.target.dataset.href); }
  if (e.key === 'Enter' && e.target.id === 'lt-tag') { const t = e.target.value.trim(); if (t) { const { d } = curLetter(); (d.tags = d.tags || []).push(t); save(); render(); $('#lt-tag')?.focus(); } }
  if (e.key === 'Enter' && e.target.id === 'pal-q') { const a = $('#pal-list a'); if (a) { closeModal(); go(a.getAttribute('href')); } }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && e.target.id === 'mn-edit') ACT.mnSave();
});
const asUpload = f => ({ name: f.name, size: fmtSize(f.size / 1024), kb: f.size / 1024, url: /^image\//.test(f.type) ? URL.createObjectURL(f) : '' });
function refocus(id, pos) { const i = $('#' + id); if (i) { i.focus(); i.setSelectionRange(pos, pos); } }
document.addEventListener('input', e => {
  const t = e.target, k = t.dataset.input;
  if (tfInput(t)) return;
  if (k === 'extQuery') { ui.extQ = t.value; const p = t.selectionStart; render(); refocus('ext-q', p); }
  if (k === 'filesQuery') { ui.files.q = t.value; ui.files.limit = 60; const p = t.selectionStart; render(); refocus('files-q', p); }
  if (k === 'dashQ') { ui.dash.q = t.value; const p = t.selectionStart; $('#route-panel').innerHTML = routePanel(); refocus('dash-q', p); }
  if (k === 'guideQ') { ui.guideQ = t.value; const p = t.selectionStart; render(); refocus('guide-q', p); }
  if (k === 'palette') ui.paletteDraw?.(t.value);
  if (k === 'xrQuery') { ui.upload.xq = t.value; const pos = t.selectionStart; render(); const nn = $('#xr-q'); if (nn) { nn.focus(); nn.setSelectionRange(pos, pos); } }
  if (k === 'mbxQuery') { ui.upload.mq = t.value; const pos = t.selectionStart; render(); const n = $('#mbx-q'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
  if (t.dataset.nf) {
    const nf = ui.newFile; nf[t.dataset.nf] = t.value; paintNf();
    if (t.dataset.nf === 'ref') { const w = $('#nf-series-wrap'); if (w) { const hide = true; w.hidden = hide; if (hide) nf.series = ''; } }
    if (t.dataset.nf === 'parent') { const p = getFile(t.value); if (p) nf.visibility = p.visibility || 'organization'; newFileModal(); }
  }
  if (t.dataset.resp && t.type !== 'checkbox') ui.resp[t.dataset.resp] = t.value;
  if (t.dataset.capt) ui.cap.text = t.value;
  if (t.dataset.ho) ui.ho[t.dataset.ho] = t.value;
  if (t.dataset.rec) ui.rec[t.dataset.rec] = t.value;
  if (t.dataset.cn) ui.census[t.dataset.cn] = t.value;
  if (t.dataset.um) { const m = ui.upload.metas[ui.upload.idx]; m[t.dataset.um] = t.value; if (m._suggested[t.dataset.um] && !m._touched[t.dataset.um]) { m._touched[t.dataset.um] = true; t.classList.remove('ai'); t.closest('.field')?.querySelector('.ai-chip')?.remove(); } }
  if (t.dataset.enc) { const [i, k] = t.dataset.enc.split(':'); ui.upload.metas[ui.upload.idx].enclosures[+i][k] = t.value; }
  if (t.dataset.cover) {
    const f = currentFile(); if (!f) return;
    if (t.dataset.cover === 'name') { if (!t.value.trim()) return; f.name = t.value; const h = $('.phead h1'); if (h) h.textContent = t.value; }
    else f.cover[t.dataset.cover] = t.value;
    f.updated = now(); save(); repaintCovers(f);
  }
});
document.addEventListener('change', e => {
  const t = e.target, k = t.dataset.change;
  if (tfInput(t)) return;
  if (t.dataset.resp === 'folio') { ui.resp.folio = t.value; const n = $('#rs-next'); if (n) n.textContent = nextSubFolio(getFile(ui.resp.fid), t.value); }
  if (t.dataset.resp === 'sign') ui.resp.sign = t.checked;
  if (!k) return;
  if (k === 'filesSort') { ui.files.sort = t.value; render(); }
  if (k === 'filesShow') { ui.files.show = t.value; render(); }
  if (k === 'filesReg') { ui.files.reg = t.value; render(); }
  if (k === 'filesLife') { ui.files.life = t.value; render(); }
  if (k === 'dashStage') { ui.dash.stage = t.value; $('#route-panel').innerHTML = routePanel(); }
  if (k === 'mvFile') { ui.mvFile = t.value; render(); }
  if (k === 'coverPriority') { const f = currentFile(); f.priority = t.checked; save(); render(); }
  if (k === 'uploadFile') { ui.upload.fileId = t.value; render(); }
  if (k === 'sendersOff') { ui.senders.off = t.checked; render(); }
  if (k === 'smPick') t.closest('.pick')?.classList.toggle('off', !t.checked);
  if (k === 'routeStage') go(`#/routing?stage=${t.value}`);
  if (k === 'nfScopeDept') { ui.newFile.scopeDept = t.value; ui.newFile.err = ''; }
  if (k === 'nfBase') { const b = getFile(t.value); if (b) volFrom(b); else ui.newFile.base = ''; newFileModal(); }
  if (k === 'nfReq') { const nf = ui.newFile, q = S.recReqs.find(x => x.id === t.value); nf.req = t.value; nf.err = '';
    nf.ref = q ? nextInSeries(q.series) : ''; if (q && !nf.name.trim()) nf.name = q.subject; newFileModal(); }
  if (k === 'hoFile') { ui.ho.fileId = t.value; ui.ho.docId = ''; handOverModal(); }
  if (k === 'hoWhat') { ui.ho.what = t.value; handOverModal(); }
  if (k === 'hoDoc') ui.ho.docId = t.value;
  if (k === 'hoToKind') { ui.ho.toKind = t.value; handOverModal(); }
  if (k === 'hoTo') ui.ho.to = t.value;
  if (k === 'recType') { Object.assign(ui.rec, { type: t.value, fileId: '', reason: '', err: '' }); render(); }
  if (k === 'recFile') { ui.rec.fileId = t.value; if (ui.rec.type === 'OPEN') render(); }
  if (k === 'umClass') { const m = ui.upload.metas[ui.upload.idx]; m.class_code = t.value; m.subclass = ''; render(); }
  if (k === 'recReason') { ui.rec.reason = t.value; ui.rec.err = ''; if (ui.rec.type === 'OPEN') ui.rec.fileId = ''; render(); }
  if (k === 'recSup') { ui.rec.sup = t.value; }
  if (k === 'setLife') { const f = getFile(t.dataset.id); f.activity = t.value; save(); render(); toast(`${f.name} is now ${f.activity}. ${LIFE_NOTE[f.activity]}`); }
  if (k === 'recCert' && t.files?.[0]) { const x = S.recReqs.find(r => r.id === t.dataset.id), f = x.fileId && getFile(x.fileId);
    x.cert = { name: t.files[0].name, at: now(), by: meId() }; x.status = 'Completed'; if (f) { f.state = 'Disposed'; f.disposedAt = now(); }
    save(); render(); toast('Certificate uploaded. The disposal is complete.'); }
  if (k === 'recYear') { ui.rec.year = +t.value; render(); }
  if (k === 'recReg') { ui.rec.reg = t.value; render(); }
  if (k === 'extOn') { S.outside.on = t.checked; save(); render(); toast(t.checked ? 'Accepting submissions from SAGAS' : 'The link is switched off'); }
  if (k === 'extAs') { S.outside.shownAs = t.value; save(); toast('Saved'); }
  if (k === 'lsHr') { const sel = $('#ls-to'); if (sel) { if (t.checked) { sel.value = 'dhr'; sel.disabled = true; } else { sel.disabled = false; sel.value = ''; } } }
  if (k === 'letterFilePick') { ui.lfFile = t.value; render(); setTimeout(() => $('#lf-file')?.focus(), 0); }
  if (k === 'cnCovers') ui.census.covers = t.value;
  if (k === 'pickUpload') { ui.upload.files = [...t.files].map(asUpload); ui.upload.err = ''; render(); }
  if (k === 'umConf') { const m = ui.upload.metas[ui.upload.idx]; m.confidentiality_level = t.value; m._touched.confidentiality_level = true; render(); }
  if (k === 'umRestrict') { const m = ui.upload.metas[ui.upload.idx]; m.restricted = t.checked ? [...m.restricted, t.value] : m.restricted.filter(x => x !== t.value); }
  if (k === 'upMoveFile') { ui.upload.fileId = t.value; ui.upload.changing = false; render(); toast(`Will be filed in ${getFile(t.value).name}`); }
  if (k === 'addXref' && t.value) { const m = ui.upload.metas[ui.upload.idx]; m.cross_refs.push(t.value); render(); }
  if (k === 'mailPick') { const m = MAILBOX.find(x => x.id === t.value); ui.upload.files = t.checked ? [...ui.upload.files, { id: m.id, name: m.att, size: 'from email', kb: 180 }] : ui.upload.files.filter(x => x.id !== m.id); ui.upload.err = ''; render(); }
  if (k === 'capAttach') { ui.cap.attach = t.checked; $('.cap-stage')?.classList.toggle('off', !t.checked); }
  if (k === 'respFile') { const f = t.files[0]; if (f) { ui.resp.fname = f.name; if (!ui.resp.subject) ui.resp.subject = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '); respondModal(getFile(ui.resp.fid)); } }
});
document.addEventListener('dragover', e => { const z = e.target.closest?.('.dropzone'); if (z) { e.preventDefault(); z.classList.add('drag'); } });
document.addEventListener('dragleave', e => { e.target.closest?.('.dropzone')?.classList.remove('drag'); });
document.addEventListener('drop', e => {
  const z = e.target.closest?.('.dropzone'); if (!z || !$('#dropzone')) return; e.preventDefault();
  const files = [...e.dataTransfer.files]; if (!files.length) return;
  ui.upload.files = (ui.upload.tab === 'bulk' ? files : files.slice(0, 1)).map(asUpload); ui.upload.err = ''; render();
});
/* first render happens at the end of js/live.js */
