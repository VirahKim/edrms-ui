/* File plan of the State Department for Medical Services (shared by the Registry): class → sub-class → file → sub-file.
   Each row is [name, reference number]. The depth of the reference gives the level. */
const FILE_PLAN = [["ADMINISTRATION","SDMS/ADM/1"],
  ["ADMINISTRATION GENERAL","SDMS/ADM/1/1"],
  ["Official Appointments","SDMS/ADM/1/1/1"],
  ["Passports, Visa and Entry Permits","SDMS/ADM/1/1/2"],
  ["Travel Clearance","SDMS/ADM/1/1/3"],
  ["Telephone Services","SDMS/ADM/1/1/4"],
  ["Public holiday celebrations","SDMS/ADM/1/1/5"],
  ["National Tree Planting Day","SDMS/ADM/1/1/6"],
  ["Trade, Shows and Exhibition","SDMS/ADM/1/1/7"],
  ["Condolences/Bereavement","SDMS/ADM/1/1/8"],
  ["Kenya Medical Supply Authority (KEMSA)","SDMS/ADM/1/1/9"],
  ["Unclaimed Financial Assets Authority(UFAA)","SDMS/ADM/1/1/10"],
  ["Congratulatory, Appreciation and Commendation messages","SDMS/ADM/1/1/11"],
  ["Schedule of Duties","SDMS/ADM/1/1/12"],
  ["Projects & Programs Coordination","SDMS/ADM/1/1/13"],
  ["Service Charters","SDMS/ADM/1/1/14"],
  ["Records Management","SDMS/ADM/1/1/15"],
  ["Re- Organization/ Re-Structuring of MOH","SDMS/ADM/1/1/16"],
  ["Strategic Planning","SDMS/ADM/1/1/17"],
  ["Public Service Commision (PSC)","SDMS/ADM/1/1/18"],
  ["Honors and Awards","SDMS/ADM/1/1/19"],
  ["Sports - General","SDMS/ADM/1/1/20"],
  ["Vision 2030","SDMS/ADM/1/1/21"],
  ["Kenya Gazette and Supplements","SDMS/ADM/1/1/22"],
  ["Library Matters","SDMS/ADM/1/1/23"],
  ["Land Allocation for Health facilities","SDMS/ADM/1/1/24"],
  ["Gender Mainstreaming","SDMS/ADM/1/1/25"],
  ["Franking Machine","SDMS/ADM/1/1/26"],
  ["Postal Services","SDMS/ADM/1/1/27"],
  ["Investigations and Enquiries","SDMS/ADM/1/1/28"],
  ["Disability Mainstreaming","SDMS/ADM/1/1/29"],
  ["County Goverments","SDMS/ADM/1/1/30"],
  ["Universal Health Care Secretariate (UHC)","SDMS/ADM/1/1/31"],
  ["National Values and Principles of Governance","SDMS/ADM/1/1/32"],
  ["Safety and Security","SDMS/ADM/1/1/33"],
  ["Nomination of members to various Committees","SDMS/ADM/1/1/34"],
  ["Affordable Housing","SDMS/ADM/1/1/35"],
  ["Office of the President Circular","SDMS/ADM/1/1/36"],
  ["Absence from Office","SDMS/ADM/1/1/37"],
  ["DIRECTORATE/DEPARTMENTS & DIVISIONS","SDMS/ADM/1/2"],
  ["Directorate of Medical Services","SDMS/ADM/1/2/1"],
  ["Curative & Rehabilitatives","SDMS/ADM/1/2/2"],
  ["Department of Administrative Services","SDMS/ADM/1/2/3"],
  ["Department of Paediatrics","SDMS/ADM/1/2/4"],
  ["Department of Surgery and Rehabilitation","SDMS/ADM/1/2/5"],
  ["Division of Mental Health","SDMS/ADM/1/2/6"],
  ["Division of Medical Engineering","SDMS/ADM/1/2/7"],
  ["Division of Procurement Services","SDMS/ADM/1/2/8"],
  ["Division of Accounts Services","SDMS/ADM/1/2/9"],
  ["Division of Health Information system","SDMS/ADM/1/2/10"],
  ["Division of Information CommunicationTechnology","SDMS/ADM/1/2/11"],
  ["Division of Radiography Services","SDMS/ADM/1/2/12"],
  ["Division of Ophthalmic Services","SDMS/ADM/1/2/13"],
  ["Division of Occupational Therapist","SDMS/ADM/1/2/14"],
  ["Kenya National Blood Transfusion Services","SDMS/ADM/1/2/15"],
  ["NASCOP General","SDMS/ADM/1/2/16"],
  ["Division of Non-Communicable Diseases","SDMS/ADM/1/2/17"],
  ["Division of MMU (Ministerial Monitoring Unit)","SDMS/ADM/1/2/18"],
  ["Division of International Health Relations (IHR)","SDMS/ADM/1/2/19"],
  ["Division of Human Resource Management","SDMS/ADM/1/2/20"],
  ["Division of Forensic and Diagnostic Services","SDMS/ADM/1/2/21"],
  ["Division of Physiotherapy Services","SDMS/ADM/1/2/22"],
  ["Division of Health Care Finance","SDMS/ADM/1/2/23"],
  ["Orthopedic Technolgy Services","SDMS/ADM/1/2/24"],
  ["Division of Dental Health","SDMS/ADM/1/2/25"],
  ["Division of Counselling and Guidace","SDMS/ADM/1/2/26"],
  ["Division of Research and Development","SDMS/ADM/1/2/27"],
  ["Division of E-Health","SDMS/ADM/1/2/28"],
  ["Division of Oral Health","SDMS/ADM/1/2/29"],
  ["Division of Obstetric and Gynecological Services","SDMS/ADM/1/2/30"],
  ["Reproductive Health","SDMS/ADM/1/2/31"],
  ["Child Health","SDMS/ADM/1/2/32"],
  ["Government Chemist Department","SDMS/ADM/1/2/33"],
  ["Division of Health Relations","SDMS/ADM/1/2/34"],
  ["Division of Family Health","SDMS/ADM/1/2/35"],
  ["Introductory of Business","SDMS/ADM/1/2/36"],
  ["MEDICAL INSTITUTIONS","SDMS/MI/2"],
  ["Kenyatta national hospital","SDMS/MI/2/1"],
  ["Moi Teaching & Referal Hospital Eldoret","SDMS/MI/2/2"],
  ["Mathari National Teaching and Referral Hospital","SDMS/MI/2/3"],
  ["National Spinal Injury Hospital Nairobi","SDMS/MI/2/4"],
  ["Kenyatta university teaching, researh and referral hospital (kutrrh)","SDMS/MI/2/5"],
  ["HUMAN RESOURCE MANAGEMENT AND DEVELOPMENT","SDMS/HR/5/"],
  ["HUMAN RESOURCE MANAGEMENT","SDMS/HR/5/1"],
  ["Staff Recruitment","SDMS/HR/5/1/2"],
  ["Schemes of Service","SDMS/HR/5/1/3"],
  ["Casual Workers","SDMS/HR/5/1/4"],
  ["Secondment","SDMS/HR/5/1/5"],
  ["Transfer of service","SDMS/HR/5/1/6"],
  ["Appointment on Contracts","SDMS/HR/5/1/7"],
  ["Covid-19 Employment","SDMS/HR/5/1/8"],
  ["Wealth Declaration","SDMS/HR/5/1/9"],
  ["Deployment","SDMS/HR/5/1/10"],
  ["National Social Security Fund (NSSF)","SDMS/HR/5/1/11"],
  ["Staff Returns","SDMS/HR/5/1/12"],
  ["Staff Establishment","SDMS/HR/5/1/13"],
  ["Accountants","SDMS/HR/5/1/13/1"],
  ["Clinical Officers","SDMS/HR/5/1/13/2"],
  ["Internal Auditors","SDMS/HR/5/1/13/3"],
  ["Finance officers","SDMS/HR/5/1/13/4"],
  ["Enrolled/Nursing officers","SDMS/HR/5/1/13/5"],
  ["Records Management Officers","SDMS/HR/5/1/13/6"],
  ["Librarians","SDMS/HR/5/1/13/7"],
  ["Administrators","SDMS/HR/5/1/13/8"],
  ["Clerical Officers","SDMS/HR/5/1/13/9"],
  ["Procurement Officers/ Supply Chain Officers","SDMS/HR/5/1/13/10"],
  ["Human Resource Management and Development officers","SDMS/HR/5/1/13/11"],
  ["Support Staff","SDMS/HR/5/1/13/12"],
  ["Health Administrative officers","SDMS/HR/5/1/13/13"],
  ["Public Health Technologists /Technicians officers","SDMS/HR/5/1/13/14"],
  ["Radiographers","SDMS/HR/5/1/13/15"],
  ["Health Records And Information Officers","SDMS/HR/5/1/13/16"],
  ["Information Communication Technology Officers","SDMS/HR/5/1/13/17"],
  ["Economists","SDMS/HR/5/1/13/18"],
  ["Medical Laboratory Officers Technologists/ Technicians","SDMS/HR/5/1/13/19"],
  ["Plaster Technologists/Technicians","SDMS/HR/5/1/13/20"],
  ["Health Education Officers","SDMS/HR/5/1/13/21"],
  ["Physiotherapists","SDMS/HR/5/1/13/22"],
  ["Occupational Therapists","SDMS/HR/5/1/13/23"],
  ["Community Extension Health Officers","SDMS/HR/5/1/13/24"],
  ["Nutrition and Dieticians Officers","SDMS/HR/5/1/13/25"],
  ["Office Administrators","SDMS/HR/5/1/13/26"],
  ["Drivers","SDMS/HR/5/1/13/27"],
  ["Public Relations Officers","SDMS/HR/5/1/13/28"],
  ["Transfer from Counties to National Goverment","SDMS/HR/5/1/14"],
  ["Staff Pension","SDMS/HR/5/1/15"],
  ["HUMAN RESOURCE DEVELOPMENT","SDMS/HR/5/2"],
  ["Course Announcement","SDMS/HR/5/2/1"],
  ["Local Training","SDMS/HR/5/2/2"],
  ["Industrial Attachment","SDMS/HR/5/2/3"],
  ["Internship Program","SDMS/HR/5/2/4"],
  ["Training Needs Assessment & Projection","SDMS/HR/5/2/5"],
  ["Bonding of Staff","SDMS/HR/5/2/6"],
  ["Courses Approvals","SDMS/HR/5/2/7"],
  ["Proficiency examination for clerical officers","SDMS/HR/5/2/8"],
  ["Accounts","SDMS/ACC/6"],
  ["Exchequer","SDMS/ACC/6/1"],
  ["Treasury Circulars","SDMS/ACC/6/2"],
  ["Audit Queries","SDMS/ACC/6/3"],
  ["Bank Reconciliation","SDMS/ACC/6/4"],
  ["Expenditure Returns","SDMS/ACC/6/5"],
  ["Board of Survey Cash","SDMS/ACC/6/6"],
  ["Control of Accountable Documents","SDMS/ACC/6/7"],
  ["Authority to Incur Expenditure","SDMS/ACC/6/8"],
  ["Specimen Signatures","SDMS/ACC/6/9"],
  ["Bank Accounts","SDMS/ACC/6/10"],
  ["Imprest","SDMS/ACC/6/11"],
  ["Surrenders","SDMS/ACC/6/12"],
  ["Payment Vouchers- Recurrent","SDMS/ACC/6/13"],
  ["Payment Vouchers- Development","SDMS/ACC/6/14"],
  ["SUPPLY CHAIN MANAGEMENT","SDMS/SCM/7"],
  ["Appointment to Committees","SDMS/SCM/7/1"],
  ["Procurement Plans","SDMS/SCM/7/2"],
  ["Registration of Suppliers","SDMS/SCM/7/3"],
  ["KEMSA Procurement","SDMS/SCM/7/4"],
  ["Board of Survey-Asset","SDMS/SCM/7/5"],
  ["Annual Stock Taking/Inventory","SDMS/SCM/7/6"],
  ["Award of Contracts","SDMS/SCM/7/7"],
  ["Inventory of Medical Equipment,Plant & Vehicles","SDMS/SCM/7/8"],
  ["Procurement of Hospital Equipment","SDMS/SCM/7/9"],
  ["Procurement of Drugs","SDMS/SCM/7/10"],
  ["Procurement of Office Equipment","SDMS/SCM/7/11"],
  ["Procurement of ICT Equipment","SDMS/SCM/7/12"],
  ["ICT Service-Maintenance","SDMS/SCM/7/13"],
  ["Procurement of Uniforms","SDMS/SCM/7/14"],
  ["Gifts & Donations","SDMS/SCM/7/15"],
  ["Purchase of Air Tickets","SDMS/SCM/7/16"],
  ["Purchase of Airtime","SDMS/SCM/7/17"],
  ["Procurement of Fuel","SDMS/SCM/7/18"],
  ["Procurement of Office Furniture","SDMS/SCM/7/19"],
  ["Maintenance of Office Equipment","SDMS/SCM/7/20"],
  ["Maintenance of Hospital Equipment","SDMS/SCM/7/21"],
  ["Procurement of PABX Machines","SDMS/SCM/7/22"],
  ["Public Procurement Regulatory Authority (PPRA)","SDMS/SCM/7/23"],
  ["Hotel Reservations","SDMS/SCM/7/24"],
  ["Tenders and Quotations","SDMS/SCM/7/25"],
  ["Professional Opinion SDMS","SDMS/SCM/7/26"],
  ["Management of Stores & Equipment","SDMS/SCM/7/27"],
  ["Assets Inventory","SDMS/SCM/7/28"],
  ["Disposal of unserviceable assets","SDMS/SCM/7/29"],
  ["Procurement of Conferences/ Seminars facilities","SDMS/SCM/7/30"]];

const planNorm = r => String(r || '').trim().replace(/\/+$/, '');
function planTree() {
  const rows = S.planRows || FILE_PLAN;
  if (planTree.c && planTree.rows === rows) return planTree.c;
  const map = new Map(), order = [];
  rows.forEach(([name, ref]) => { const r = planNorm(ref); if (!r || map.has(r)) return; map.set(r, { ref: r, name: String(name).trim(), kids: [] }); order.push(r); });
  order.forEach(r => { const n = map.get(r), parts = r.split('/'); n.depth = parts.length - 2; const p = parts.slice(0, -1).join('/'); n.parent = map.has(p) ? p : null; if (n.parent) map.get(n.parent).kids.push(n); });
  map.forEach(n => { n.level = n.depth <= 1 || !n.parent ? 'class' : n.depth === 2 ? (n.kids.length ? 'subclass' : 'file') : map.get(n.parent).level === 'subclass' ? 'file' : 'subfile'; });
  const classes = order.map(r => map.get(r)).filter(n => n.level === 'class');
  planTree.rows = rows; planTree.c = { map, classes }; return planTree.c;
}
const planNode = ref => planTree().map.get(planNorm(ref));
const planPath = ref => { const out = []; let n = planNode(ref); while (n) { out.unshift(n); n = n.parent ? planNode(n.parent) : null; } return out; };
const planLabel = ref => planPath(ref).map(n => n.name).join(' › ');
/* Existing files (latest open volume) for a plan reference */
const planFiles = ref => S.files.filter(f => !f.draft && f.planRef && planNorm(f.planRef) === planNorm(ref) && f.state !== 'Disposed');
const planCurrent = ref => { const fs = planFiles(ref).filter(f => f.state === 'Open'); return fs.sort((a, b) => (parseInt(b.vol, 10) || 1) - (parseInt(a.vol, 10) || 1))[0] || null; };
const fileMax = f => f.maxFolios || maxFolios();

/* Room for n more folios: if the volume would overflow, the next volume opens automatically (no approval is needed for a volume) */
function roomFor(f, n = 1) {
  if (!f || liveDocs(f).length + n <= fileMax(f)) return f;
  if (f.nextVolId && getFile(f.nextVolId)) return roomFor(getFile(f.nextVolId), n);
  const nf = { ...JSON.parse(JSON.stringify(f)), id: nid('f'), vol: nextVol(f), docs: [], movements: [], created: now(), updated: now(), createdBy: meId(), stage: 'registry', withUser: 'registry', state: 'Open', activity: '', starred: false, pinned: false, prevVol: f.id, legalHold: false, autoVol: true };
  f.nextVolId = nf.id; S.files.unshift(nf);
  setTimeout(() => toast(`${f.name} Vol. ${f.vol} is full (${fileMax(f)} folios), so Vol. ${nf.vol} was opened automatically.`), 30);
  return nf;
}

/* Cascading picker: Class → Sub-class (if any) → File → Sub-file (if any).
   mode 'file': ends on an existing file (for filing); mode 'new': ends on a plan entry (for a new file) */
function planPicker(pid, mode, hint) {
  return `<div class="plan-pick" id="pp-${pid}" data-mode="${mode}">${planPickerInner(pid, mode, hint)}</div>`;
}
function planPickerInner(pid, mode, hint) {
  const P = (ui.pick = ui.pick || {})[pid] || (ui.pick[pid] = {}), T = planTree();
  const cls = P.cls && planNode(P.cls), subs = cls ? cls.kids.filter(k => k.level === 'subclass') : [];
  const sub = P.sub && planNode(P.sub), holder = subs.length ? sub : cls;
  const files = holder ? holder.kids.filter(k => k.level === 'file') : [];
  const file = P.file && planNode(P.file), subfs = file ? file.kids : [];
  const tag = n => { if (mode === 'file') { const c = planCurrent(n.ref); return c ? ` – Vol. ${c.vol}` : (n.kids.length ? '' : ' (no file yet)'); } const c = planCurrent(n.ref); return c ? ' (already open)' : ''; };
  const dis = n => mode === 'file' && !planCurrent(n.ref) && !n.kids.length;
  const sel = (lvl, label, list, cur, ph, extra = '') => `<div class="field"><label for="pp-${pid}-${lvl}">${label}${lvl === 'cls' ? ' <span class="req">*</span>' : ''}</label><select class="select" id="pp-${pid}-${lvl}" data-change="planPick" data-pid="${pid}" data-lvl="${lvl}"><option value="">${ph}</option>${list.map(n => `<option value="${n.ref}" ${cur === n.ref ? 'selected' : ''} ${dis(n) ? 'disabled' : ''}>${esc(n.name)} · ${esc(n.ref)}${tag(n)}</option>`).join('')}${extra}</select></div>`;
  const others = mode === 'file' ? S.files.filter(f => !f.draft && !f.planRef && !f.personnel && f.state !== 'Disposed') : [];
  let h = sel('cls', 'Class', T.classes, P.cls, 'Choose a class…', others.length ? `<option value="__other" ${P.cls === '__other' ? 'selected' : ''}>Files not in the file plan (${others.length})</option>` : '');
  if (P.cls === '__other') h += `<div class="field"><label for="pp-${pid}-other">File</label><select class="select" id="pp-${pid}-other" data-change="planPick" data-pid="${pid}" data-lvl="other"><option value="">Choose the file…</option>${others.map(f => `<option value="${f.id}" ${P.other === f.id ? 'selected' : ''}>${esc(f.name)} — ${esc(f.ref)}</option>`).join('')}</select></div>`;
  else {
    if (subs.length) h += sel('sub', 'Sub-class', subs, P.sub, 'Choose a sub-class…');
    if (holder && (!subs.length || sub)) {
      if (mode === 'new') h += `<div class="field plan-subj"><label for="pp-${pid}-subj">Subject of the file <span class="req">*</span></label><input class="input" id="pp-${pid}-subj" list="pp-${pid}-dl" value="${esc(P.subj || '')}" placeholder="Type the subject, or pick one from the plan" data-change="planPick" data-pid="${pid}" data-lvl="subj" autocomplete="off"><datalist id="pp-${pid}-dl">${files.filter(n => !planCurrent(n.ref)).map(n => `<option value="${esc(n.name)}">`).join('')}</datalist><span class="hint">A new subject gets the next number under ${esc(holder.name)}.</span></div>`;
      else h += sel('file', 'File', files, P.file, 'Choose the file…');
    }
    if (file && subfs.length) h += sel('subf', 'Sub-file', subfs, P.subf, mode === 'file' ? 'Choose the sub-file…' : 'The file itself (no sub-file)');
  }
  const leaf = planLeaf(pid), tgt = mode === 'file' ? planTarget(pid) : null;
  const note = mode === 'file' ? (tgt ? `${ic('folder')} Files into <b>${esc(tgt.name)}</b> Vol. ${esc(tgt.vol)} – it becomes folio ${nextFolio(tgt)}${liveDocs(tgt).length >= fileMax(tgt) ? ' (full – the next volume opens automatically)' : ''}.` : leaf ? `${ic('info')} There is no open file for this entry yet. Open one with New File first.` : hint || '')
    : leaf ? `${ic('folder')}<span><b>${esc(planNode(leaf) ? planLabel(leaf) : [...planPath(planHolder(pid)?.ref || '').map(n => n.name), P.subj].join(' › '))}</b> <span class="mono">${esc(leaf)}</span>${planNode(leaf) ? '' : ' · new subject – it is added to the file plan when the file is created'}</span>` : hint || '';
  return `<div class="plan-steps">${h}</div>${note ? `<p class="plan-note">${note}</p>` : ''}<input type="hidden" id="pp-${pid}-val" value="${mode === 'file' ? (tgt ? tgt.id : '') : (leaf || '')}">`;
}
function planHolder(pid) { const P = (ui.pick || {})[pid] || {}, cls = P.cls && planNode(P.cls); if (!cls) return null; const hasSub = cls.kids.some(k => k.level === 'subclass'); return hasSub ? (P.sub ? planNode(P.sub) : null) : cls; }
function planLeaf(pid) { const P = (ui.pick || {})[pid] || {}; if (P.cls === '__other') return null; const T = P.subf || P.file; if (T) return T;
  if (P.subj && P.subj.trim()) { const h = planHolder(pid); if (!h) return null; const nums = h.kids.map(k => parseInt(k.ref.split('/').pop(), 10) || 0); return `${h.ref}/${Math.max(0, ...nums) + 1}`; }
  return null; }
const planLeafName = pid => { const leaf = planLeaf(pid), n = planNode(leaf); return n ? n.name : ((ui.pick || {})[pid]?.subj || '').trim(); };
function planTarget(pid) { const P = (ui.pick || {})[pid] || {}; if (P.cls === '__other') return P.other ? getFile(P.other) : null; const leaf = planLeaf(pid); return leaf ? planCurrent(leaf) : null; }
const PLAN_HOOKS = {};
document.addEventListener('change', e => {
  if (e.target.dataset.change !== 'planPick') return;
  const pid = e.target.dataset.pid, lvl = e.target.dataset.lvl, P = (ui.pick = ui.pick || {})[pid] || (ui.pick[pid] = {});
  const order = ['cls', 'sub', 'file', 'subf', 'other'];
  if (lvl === 'subj') { P.subj = e.target.value; delete P.file; delete P.subf; const h = planHolder(pid), m = h && h.kids.find(k => k.level === 'file' && k.name.toLowerCase() === P.subj.trim().toLowerCase()); if (m) P.file = m.ref; }
  else { P[lvl] = e.target.value; order.slice(order.indexOf(lvl) + 1).forEach(k => { delete P[k]; }); if (['cls', 'sub'].includes(lvl)) delete P.subj; }
  if (lvl === 'cls') { const c = planNode(P.cls); if (c && !c.kids.some(k => k.level === 'subclass')) delete P.sub; }
  const box = $(`#pp-${pid}`); if (box) box.innerHTML = planPickerInner(pid, box.dataset.mode);
  PLAN_HOOKS[pid]?.(planLeaf(pid), planTarget(pid));
  $(`#pp-${pid}-${order[Math.min(order.indexOf(lvl) + 1, 3)]}`)?.focus();
});
/* Settings → Classification Scheme shows the file plan as a tree */
function planTreeHTML() {
  const T = planTree(), row = (n, d) => `<li class="pt-${n.level}"><span class="pt-name">${esc(n.name)}</span><span class="pt-ref mono">${esc(n.ref)}</span><span class="pt-lvl">${{ class: 'Class', subclass: 'Sub-class', file: 'File', subfile: 'Sub-file' }[n.level]}</span>${planCurrent(n.ref) ? `<a class="pt-open" href="#/file/${planCurrent(n.ref).id}">Open · Vol. ${esc(planCurrent(n.ref).vol)}</a>` : ''}${n.kids.length ? `<ul>${n.kids.map(k => row(k, d + 1)).join('')}</ul>` : ''}</li>`;
  return `<div class="plan-tree">${T.classes.map(c => `<details class="pt-class" ${c === T.classes[0] ? 'open' : ''}><summary><b>${esc(c.name)}</b> <span class="mono muted">${esc(c.ref)}</span> <span class="muted">· ${plural(countLeaves(c), 'file')}</span></summary><ul>${c.kids.map(k => row(k, 1)).join('')}</ul></details>`).join('')}</div>`;
}
const countLeaves = n => n.kids.length ? n.kids.reduce((a, k) => a + (k.level === 'subclass' ? countLeaves(k) : 1 + k.kids.length), 0) : 0;

/* Seed files take their place in the file plan */
(function planSeed() {
  const MAP = { f1: 'SDMS/ADM/1/2/11', f2: 'SDMS/ADM/1/1/12', f3: 'SDMS/SCM/7/3', f4: 'SDMS/ADM/1/1/15', f6: 'SDMS/ADM/1/1/28', f7: 'SDMS/SCM/7/25', f8: 'SDMS/SCM/7/7', f9: 'SDMS/ACC/6/5', f10: 'SDMS/ADM/1/1/13', f11: 'SDMS/ACC/6/13', f14: 'SDMS/ADM/1/2/32' };
  if (S.planSeeded) return;
  Object.entries(MAP).forEach(([id, ref]) => { const f = S.files.find(x => x.id === id); if (f && !f.planRef) f.planRef = ref; });
  S.planSeeded = true; save();
})();

/* Set a picker to a plan entry (e.g. from an approved request) */
function planSetPick(pid, ref) { const path = planPath(ref), P = {}; path.forEach(n => { if (n.level === 'class') P.cls = n.ref; else if (n.level === 'subclass') P.sub = n.ref; else if (n.level === 'file') P.file = n.ref; else P.subf = n.ref; }); (ui.pick = ui.pick || {})[pid] = P; }
PLAN_HOOKS.nf = leaf => { const nf = ui.newFile; if (!nf) return; nf.name = planLeafName('nf'); nf.ref = leaf || ''; nf.req = ''; nf.vol = nf.vol || '1'; newFileModal(); };
/* A new subject joins the file plan once its file is created */
function planAdd(ref, name) { if (!ref || planNode(ref)) return; S.planRows = [...(S.planRows || FILE_PLAN), [name, ref]]; }
