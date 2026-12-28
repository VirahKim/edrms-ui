/* ==========================================================================
   Head of HR Records (the live system's HR Records role), made easier:
   - The Overview opens on "What needs you now": letters to file, personnel files to open,
     file requests, transfers and digits with no holder – each with one clear button.
   - HR Records page: In-tray, Personnel files, Incoming register, File requests, Transfers, Digit holders.
   - A personnel file is found by the employee's P/NO; the digit holder is the last digit of the P/NO.
   - No From SAGAS for this role.
   ========================================================================== */
const isHrHead = () => role() === 'registry' && me().registry === 'hr';
const pnoOf = l => String(l.pno || l.senderRef || '').replace(/^P\/?NO\s*/i, '').trim();
const digitOf = pno => { const d = String(pno).replace(/\D/g, ''); return d ? d[d.length - 1] : ''; };
const personnelFile = pno => S.files.find(f => f.pno && f.pno === pno && !f.draft);
const hrLetters = () => (S.letters || []).filter(l => l.hr);
const hrToFile = () => hrLetters().filter(l => l.stage === 'marked' && l.registry === 'hr');
const hrToSend = () => hrLetters().filter(l => l.stage === 'filed' && l.registry === 'hr');
const hrMissing = () => { const seen = new Set(); return hrLetters().filter(l => ['marking', 'marked'].includes(l.stage) && !personnelFile(pnoOf(l)) && !seen.has(pnoOf(l)) && seen.add(pnoOf(l))); };
const pfReq = pno => S.recReqs.find(x => x.type === 'OPEN' && x.pno === pno && !x.fileId && x.status !== 'Rejected');
const holderOf = pno => S.hr.digits[digitOf(pno)] || '';
const JOB_CADRES = ['Medical Officer', 'Nursing Officer', 'Clinical Officer', 'Pharmacist', 'Laboratory Technologist', 'Public Health Officer', 'Human Resource Officer', 'Records Management Officer', 'ICT Officer', 'Accountant', 'Procurement Officer', 'Administrative Officer', 'Driver', 'Support Staff'];

function ensureHr() {
  if (!S.hr) S.hr = {
    /* Digit holders: each looks after the personnel files whose P/NO ends in their digit */
    digits: { 0: 'Winnie Gichana', 2: 'Leah Mwende', 3: 'Lewis Ramogi', 4: 'Alex Mutuma', 5: 'Nelson Macharia', 7: 'David Onyango', 8: 'Abel Bera', 9: 'Isaac Rotich' },
    staff: ['Winnie Gichana', 'Leah Mwende', 'Lewis Ramogi', 'Alex Mutuma', 'Nelson Macharia', 'David Onyango', 'Abel Bera', 'Isaac Rotich', 'Joyce Akinyi', 'Samuel Ouma'],
    reqs: [
      { id: 'pr1', pno: '1231238', name: 'Kim Wambui', by: 'hrtrain', purpose: 'Check the probation reports before confirmation.', at: daysAgo(0, 8, 20), status: 'waiting' },
      { id: 'pr2', pno: '25455323', name: 'David Juma', by: 'hrest', purpose: 'Compute retirement benefits.', at: daysAgo(1, 14, 5), status: 'waiting' },
      { id: 'pr3', pno: '1231230', name: 'Mia Mike', by: 'hrtrain', purpose: 'Study leave bond.', at: daysAgo(5, 10), status: 'granted', days: 14, decided: daysAgo(5, 11) },
    ],
    tout: [{ id: 't1', pno: '1231230', name: 'Mia Mike', to: 'Ministry of Education', ref: 'MOE/HR/TR/2026/118', checks: ['PSC 2 form', 'Confirmation letter'], at: daysAgo(2, 11), status: 'waiting' }],
    tin: [{ id: 'ti1', date: daysAgo(6, 9).slice(0, 10), pno: '2546343', name: 'Ivy Kamau', from: 'Nakuru County Government', ref: 'NCG/HR/TRF/77', fwd: 'NCG/REG/2026/40', cond: 'Good', checks: ['PSC 2 form', 'GP 24', 'LPC', 'All volumes intact'], at: daysAgo(6, 9), status: 'registered' }],
  };
  /* Personnel files that already exist (the others are still to be opened) */
  const pf = (id, name, pno, cadre, desig, d, color, docs) => ({ id, name: `${name} (P/NO ${pno})`, ref: `P/NO ${pno}`, pno, cadre, designation: desig, vol: '1', registry: 'hr', type: 'original', personnel: true,
    cover: { color, dept: 'Human Resource Management' }, createdBy: 'rachael', created: daysAgo(d), visibility: 'department', scopeDept: 'Directorate of Human Resource Management', confidentiality: 'Confidential',
    description: `Personnel file of ${name}, ${desig}.`, stage: 'registry', withUser: 'registry', sentBy: 'rachael', updated: daysAgo(d - 1 > 0 ? d - 1 : 0, 10), movements: [], docs, state: 'Open', activity: 'Current', cabinet: 'HR Cabinet 1', shelf: `Digit ${digitOf(pno)}` });
  const PF = [
    pf('pf1', 'Kim Wambui', '1231238', 'Nursing Officer', 'Nursing Officer II', 40, 'blue', [doc('dp1', '1', 'Letter of First Appointment – Kim Wambui', 'letter', 'Public Service Commission', 40, { hrCat: 'Appointment' })]),
    pf('pf2', 'Mia Mike', '1231230', 'Clinical Officer', 'Clinical Officer I', 60, 'manila', [doc('dp2', '1', 'Letter of First Appointment – Mia Mike', 'letter', 'Public Service Commission', 60, { hrCat: 'Appointment' }), doc('dp3', '2', 'Promotion to Clinical Officer I', 'letter', 'Directorate of Human Resource Management', 20, { hrCat: 'Promotion' })]),
    pf('pf3', 'David Juma', '25455323', 'Administrative Officer', 'Senior Administrative Officer', 90, 'yellow', [doc('dp4', '1', 'Letter of First Appointment – David Juma', 'letter', 'Public Service Commission', 90, { hrCat: 'Appointment' })]),
    pf('pf4', 'Ivy Kamau', '2546343', 'Medical Officer', 'Medical Officer', 6, 'blue', []),
    pf('pf5', 'Victoria Jelagat', '2343555', 'Nursing Officer', 'Senior Nursing Officer', 7, 'blue', []),
    pf('pf6', 'Joseph Mwangi', '1231239', 'Clinical Officer', 'Clinical Officer II', 12, 'manila', [doc('dp5', '1', 'Letter of First Appointment – Joseph Mwangi', 'letter', 'Public Service Commission', 12, { hrCat: 'Appointment' })]),
    pf('pf7', 'Grace Atieno', '12314217', 'Records Management Officer', 'Records Management Officer I', 15, 'yellow', []),
    pf('pf8', 'Peter Otieno', '24352564', 'ICT Officer', 'ICT Officer II', 20, 'manila', [doc('dp6', '1', 'Letter of First Appointment – Peter Otieno', 'letter', 'Public Service Commission', 20, { hrCat: 'Appointment' })]),
    pf('pf9', 'Lilian Chebet', '11222334455', 'Pharmacist', 'Pharmacist', 25, 'blue', []),
    pf('pf10', 'Samuel Kiptoo', '1123246', 'Driver', 'Driver III', 30, 'orange', []),
  ];
  PF.forEach(f => { if (!S.files.some(x => x.id === f.id)) S.files.push(f); });
  /* One personnel file already approved, so it can be opened straight away; one waiting for the Director of Records */
  if (!S.recReqs.some(x => x.id === 'rqp1')) S.recReqs.push(
    { id: 'rqp1', type: 'OPEN', series: 'P/NO 1231232', subject: 'Hannah Neema (P/NO 1231232)', pno: '1231232', pname: 'Hannah Neema', cadre: 'Laboratory Technologist', reason: 'New employee with no personnel file', status: 'Approved', at: daysAgo(1, 9), by: 'rachael', decision: daysAgo(0, 8), decidedBy: 'dor' },
    { id: 'rqp2', type: 'OPEN', series: 'P/NO 1231332', subject: 'Maria John (P/NO 1231332)', pno: '1231332', pname: 'Maria John', cadre: 'Pharmacist', reason: 'New employee with no personnel file', status: 'Awaiting approval', at: daysAgo(0, 9, 30), by: 'rachael' });
  save();
}
ensureHr();
setTimeout(() => { if (typeof ensureDigit === 'function') { ensureDigit(); } }, 0);

/* ---------- Overview ---------- */
function hrTiles() {
  const unassigned = 10 - Object.keys(S.hr.digits).length, active = S.files.filter(f => f.personnel && f.state !== 'Disposed').length;
  const todo = hrToFile().length + hrToSend().length;
  return [
    tile('inboxIn', 'In-tray', 'Letters to file and send on', '#/hrrecords?tab=intray', todo),
    tile('send', 'Out-tray', `Files I have worked on · ${hrLetters().filter(l => ['action', 'filed'].includes(l.stage) && l.movements.some(m => m.from === meId())).length}`, '#/hrrecords?tab=outtray'),
    tile('folders', 'Personnel Files', `${active} active${unassigned ? ` · ${unassigned} digit${unassigned === 1 ? '' : 's'} with no holder` : ''}`, '#/hrrecords?tab=files', hrMissing().length),
    tile('listChecks', 'Incoming Register', 'HR mail received, by digit', '#/hrrecords?tab=incoming'),
    tile('lock', 'File Requests', 'Officers asking for personnel files', '#/hrrecords?tab=requests', S.hr.reqs.filter(r => r.status === 'waiting').length),
    tile('swap', 'Transfers', 'Files moving in and out', '#/hrrecords?tab=transfers', S.hr.tout.filter(t => t.status === 'waiting').length),
    tile('users', 'Digit Holders', 'Who looks after each digit', '#/hrrecords?tab=digits', unassigned),
    tile('layers', 'Approvals', 'Personnel files and closures', '#/records', S.recReqs.filter(x => x.status === 'Awaiting approval').length),
    tile('calendar', 'Bring Up Diary', 'Files needed again', '#/bringup', bringupsDue().length),
  ];
}
/* Overview alert, as on the live system: personnel files that must exist before their letters can be filed */
function hrMissRows(actions) {
  return hrMissing().map(l => { const p = pnoOf(l), q = pfReq(p), who = holderOf(p) || 'the Registry';
    const act = !actions ? `<a class="link-btn" href="${letterOpen(l)}">Open the letter</a>`
      : q && q.status === 'Approved' ? `<button class="btn btn-primary btn-xs" data-act="hrOpenFile" data-id="${q.id}">${ic('folderPlus')} Open file now</button>`
      : q ? `<span class="chip t-amber">Waiting for the Director of Records</span>`
      : `<button class="btn btn-light btn-xs" data-act="hrNewPf" data-pno="${esc(p)}" data-name="${esc(l.from)}">${ic('folderPlus')} Open it</button>`;
    return `<li class="pf-row"><span class="pf-row-t"><b>P/NO ${esc(p)}</b> <span>${esc(l.from)}</span> <span class="muted">– letter "${esc(l.title)}", asked by ${esc(who)} on ${fmtDay(l.movements[l.movements.length - 1]?.date || l.received)}</span></span>${act}</li>`; }).join('');
}
function hrNextSteps() {
  const n = hrMissing().length; if (!n) return '';
  return `<section class="pf-alert" role="region" aria-label="Personnel files to open"><h2>${plural(n, 'personnel file')} need${n === 1 ? 's' : ''} to be opened</h2>
    <p>The digit holder cannot file these letters until the file exists. Request it under Files and records; once approved, open it with New Personnel File.</p>
    <ul class="pf-rows">${hrMissRows(false)}</ul>
    <button class="btn pf-alert-btn" data-act="hrNewPf">${ic('filePlus')} Open a personnel file</button></section>`;
}

/* ---------- HR Records page ---------- */
const HR_TABS = [['files', 'folders', 'Personnel files'], ['incoming', 'listChecks', 'Incoming register'], ['requests', 'lock', 'File Requests'], ['transfers', 'swap', 'Transfers']];
const HR_PAGES = { intray: ['In-tray', 'Letters marked by the Director, HR, to file in personnel files and send on.'], outtray: ['Out-tray', 'Files and letters you have worked on and sent on.'], digits: ['Digit holders', 'Who looks after the personnel files for each last digit of the P/NO.'] };
function viewHrRecords(q) {
  const page = HR_PAGES[q.tab] ? q.tab : null;
  if (page) { const [t, sub] = HR_PAGES[page];
    return pageHead({ crumbs: [['HR Records', '#/hrrecords?tab=files'], [t]], back: ['Back to Overview', '#/'], title: t, sub }) + { intray: hrIntray, outtray: hrOuttray, digits: hrDigits }[page](); }
  const tab = HR_TABS.some(t => t[0] === q.tab) ? q.tab : 'files';
  const body = { files: hrFilesTab, incoming: hrIncoming, requests: hrRequests, transfers: hrTransfers }[tab]();
  return pageHead({ crumbs: [['Human Resource Records']], back: ['Back to Overview', '#/'], title: 'Human Resource Records', sub: 'Personnel files, incoming mail distributed by digit, file requests, transfers and closure. HR mail is received through the Central Registry first.' }) + `
    <nav class="seg solid hr-tabs" aria-label="Human Resource Records">${HR_TABS.map(([k, i, l]) => `<a class="${tab === k ? 'on' : ''}" href="#/hrrecords?tab=${k}" ${tab === k ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    ${body}`;
}
function hrOuttray() {
  const ls = hrLetters().filter(l => ['action', 'filed'].includes(l.stage) && l.movements.some(m => m.from === meId()));
  const files = S.files.filter(f => f.registry === 'hr' && !f.draft && (f.movements || []).some(m => m.from === meId()));
  return `<section class="panel glass"><div class="panel-h"><div><h2>Letters you filed and sent on</h2></div><span class="n">${ls.length}</span></div>
    ${simpleTable(['Letter', 'Personnel file', 'Sent to', 'When'], ls.map(l => { const m = [...l.movements].reverse().find(x => x.from === meId()) || {}, f = getFile(l.fileId);
      return `<tr data-href="${letterOpen(l)}"><td><b>${esc(l.title)}</b><small class="sub mono">P/NO ${esc(pnoOf(l))}</small></td><td>${f ? esc(f.name) : '—'}</td><td>${m.to ? esc(person(m.to).title) : '—'}</td><td data-d="${m.date || ''}">${m.date ? fmtDT(m.date) : '—'}</td></tr>`; }), 'Nothing sent on yet.')}</section>
    <section class="panel glass"><div class="panel-h"><div><h2>Files you have worked on</h2></div><span class="n">${files.length}</span></div>
    ${files.length ? fileTable(files, ['stage', 'with', 'docs', 'sent', 'since']) : `<div class="empty">${ic('checkCircle')}<div>No files yet.</div></div>`}</section>`;
}
function hrIntray() {
  const row = (l, cta) => { const f = personnelFile(pnoOf(l)); return `<tr data-href="${letterOpen(l)}"><td><b>${esc(l.title)}</b><small class="sub mono">P/NO ${esc(pnoOf(l))} · ${letterNo(l)}</small></td>
    <td>${l.marking ? `${esc(person(l.marking.to).title)}<small class="sub">${esc(l.marking.ins)}</small>` : '—'}</td>
    <td>${f ? `<a href="#/file/${f.id}">${esc(f.name)}</a>` : '<span class="chip t-amber">No personnel file yet</span>'}</td>
    <td>Digit ${digitOf(pnoOf(l))}<small class="sub">${esc(holderOf(pnoOf(l)) || 'No holder')}</small></td>
    <td><a class="btn btn-primary btn-xs" href="${letterOpen(l)}">${cta}</a></td></tr>`; };
  const head = ['Letter', 'Marked to', 'Personnel file', 'Digit', ''];
  return `<section class="panel glass"><div class="panel-h"><div><h2>Letters to file</h2><p class="muted">Marked by the Director, HR and sent straight to you. File each in the employee's personnel file.</p></div><span class="n">${hrToFile().length}</span></div>
      ${simpleTable(head, hrToFile().map(l => row(l, personnelFile(pnoOf(l)) ? 'File it' : 'Open file first')), 'No letters waiting to be filed.')}</section>
    <section class="panel glass"><div class="panel-h"><div><h2>Filed – send to the HR officer</h2><p class="muted">Already in the personnel file. Send the file to the officer it was marked to.</p></div><span class="n">${hrToSend().length}</span></div>
      ${simpleTable(head, hrToSend().map(l => row(l, 'Send on')), 'Nothing waiting to be sent on.')}</section>`;
}
function hrFilesTab() {
  const miss = hrMissing(), H = ui.hrf || (ui.hrf = { q: '', sort: 'recent', show: 'all', life: 'all', digit: 'all', view: 'grid' });
  const term = H.q.trim().toLowerCase();
  let files = S.files.filter(f => f.personnel && !f.draft && (H.life === 'all' || activity(f) === H.life) && (H.digit === 'all' || digitOf(f.pno || f.ref) === H.digit));
  if (H.show === 'starred') files = files.filter(f => f.starred);
  if (term) files = files.filter(f => [f.name, f.ref, f.pno, f.cadre, f.designation].join(' ').toLowerCase().includes(term));
  const cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  files.sort(H.sort === 'oldest' ? (a, b) => cmp(a.updated, b.updated) : H.sort === 'name' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => cmp(b.updated, a.updated));
  const reg = REGISTRIES.find(r => r.id === 'hr'), showRegs = ['all', 'registries'].includes(H.show), showFiles = H.show !== 'registries';
  const sel = (k, icn, label, opts) => `<label class="lbl-select">${ic(icn)} ${label}<select data-change="hrfSet" data-k="${k}" aria-label="${label}">${opts.map(([v, l]) => `<option value="${v}" ${H[k] === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
  return `${miss.length ? `<section class="pf-alert" role="region" aria-label="Personnel files to open"><h2>${plural(miss.length, 'personnel file')} need${miss.length === 1 ? 's' : ''} to be opened</h2>
      <p>Letters are waiting for these employees. Ask to open each file; the Director of Records approves it, then you open it here with one click.</p>
      <ul class="pf-rows">${hrMissRows(true)}</ul></section>` : ''}
    <div class="hr-new-row"><button class="btn btn-primary" data-act="hrNewPf">${ic('folderPlus')} New Personnel File</button></div>
    <div class="files-toolbar glass hr-toolbar">
      <label class="input-icon">${ic('search')}<input class="input" id="hrf-q" value="${esc(H.q)}" placeholder="Search P/NO or name" data-change="hrfQ"><span class="sr">Search P/NO or name</span></label>
      ${sel('sort', 'sortUD', 'Sort', [['recent', 'Most recent'], ['oldest', 'Oldest'], ['name', 'Name A–Z']])}
      ${sel('show', 'filter', 'Show', [['all', 'Files & registries'], ['files', 'Files only'], ['registries', 'Registries only'], ['starred', 'Starred files']])}
      <label class="lbl-select">${ic('building')}<select aria-label="Registry"><option>All registries</option><option selected>HR Registry</option></select></label>
      ${sel('life', 'archive', 'Status', [['all', 'All stages'], ...LIFE.map(x => [x, x])])}
      ${sel('digit', 'users', 'Digit', [['all', 'All digits'], ...[...Array(10).keys()].map(d => [String(d), `Digit ${d}${S.hr.digits[d] ? ` – ${S.hr.digits[d]}` : ' – no holder'}`])])}
      <div class="seg icons" role="group" aria-label="View">${[['grid', 'gridView', 'Grid view'], ['list', 'list', 'List view']].map(([k, i, l]) => `<button class="${H.view === k ? 'on' : ''}" data-act="hrfView" data-k="${k}" aria-label="${l}" title="${l}">${ic(i)}</button>`).join('')}</div>
    </div>
    ${showRegs ? `<div class="section-h"><h2>Registries</h2><span class="n">1</span></div>
      <div class="folders"><a class="folder tint-${reg.tint}" href="#/files?r=hr"><span class="fmenu">${ic('more')}</span><h3>${esc(reg.name)}</h3><div class="meta"><span>${plural(S.files.filter(f => f.personnel && !f.draft).length, 'file')}</span></div></a></div>` : ''}
    ${showFiles ? `<div class="section-h"><h2>${H.digit === 'all' ? 'Files' : `Digit ${H.digit} files`}</h2><span class="n">${files.length}</span>${H.digit !== 'all' ? `<div class="right"><button class="btn btn-glass btn-sm" data-act="hrfDigitAll">${ic('x')} All digits</button></div>` : ''}</div>
      ${files.length ? (H.view === 'grid' ? `<div class="fgrid">${files.map(fileCard).join('')}</div>` : filesTable(files)) : `<div class="card empty">No personnel file matches.</div>`}` : ''}`;
}
function hrIncoming() {
  const ls = [...hrLetters()].sort((a, b) => b.serial - a.serial);
  const status = l => { const f = personnelFile(pnoOf(l)); return l.stage === 'marking' ? ['With the Director, HR', 't-blue'] : !f && l.stage === 'marked' ? ['No personnel file yet', 't-red'] : l.stage === 'marked' ? ['To file', 't-amber'] : l.stage === 'filed' ? ['Filed – send on', 't-teal'] : ['With the HR officer', 't-green']; };
  return `<section class="panel glass">${simpleTable(['S/No', 'Date', 'P/NO', 'Name', 'Subject', 'Digit', 'Digit holder', 'Status'], ls.map(l => { const p = pnoOf(l), [s, t] = status(l);
      return `<tr data-href="${letterOpen(l)}"><td class="mono">${l.serial}/2026</td><td data-d="${l.received}">${fmtDay(l.received)}</td><td class="mono">${esc(p)}</td><td>${esc(l.from)}</td><td>${esc(l.title.replace(/\s*–\s*[^–]+$/, ''))}${l.hrCat ? `<small class="sub">${esc(l.hrCat)}</small>` : ''}</td><td>${digitOf(p)}</td><td>${esc(holderOf(p) || '—')}</td><td data-v="${s}"><span class="chip ${t}">${s}</span></td></tr>`; }),
    'No HR mail yet.', { key: 'hrinc', search: 'Search P/NO, name or subject', facets: [[7, 'Status'], [5, 'Digit']] })}</section>`;
}
/* What the digit holder did with a requested file */
/* The Head of HR approves only with the physical file in hand: released by the digit holder and confirmed on the Physical File Register */
const hrHasPhysical = r => { if (r.dh !== 'handed') return false; const h = S.hr.reqs && S.handovers.find(x => x.id === r.ho); return !!h && h.status !== 'SENT'; };
const dhChip = r => r.dh === 'handed' ? `<p><span class="chip t-green">${ic('check')} The digit holder handed you the file</span></p>` : r.dh === 'notreleased' ? `<p><span class="chip t-amber">${ic('info')} Digit holder: not released</span> <small class="muted">${esc(r.dhNote || '')}</small></p>` : r.dh === 'missing' ? `<p><span class="chip t-red">${ic('alert')} Digit holder: file not found</span> <small class="muted">${esc(r.dhNote || '')}</small></p>` : `<p><span class="chip t-blue">With the digit holder (${esc(holderOf(r.pno) || 'no holder')}) to find</span></p>`;
function hrRequests() {
  const w = S.hr.reqs.filter(r => r.status === 'waiting'), done = S.hr.reqs.filter(r => r.status !== 'waiting');
  return `<section class="panel glass"><div class="panel-h"><div><h2>Waiting for you</h2><p class="muted">HR officers asking to borrow a personnel file. Grant it for a number of days, or decline with a note.</p></div><span class="n">${w.length}</span></div>
    ${w.length ? `<div class="hr-reqs">${w.map(r => { const f = personnelFile(r.pno); return `<div class="hr-req card"><div><b>${esc(r.name)}</b> <span class="mono muted">P/NO ${esc(r.pno)}</span><small>${esc(person(r.by).title)} · ${fmtDT(r.at)}</small><p>“${esc(r.purpose)}”</p>${dhChip(r)}${f ? '' : '<span class="chip t-amber">No personnel file yet</span>'}</div>
      <div class="hr-req-act"><label class="sr" for="rq-d-${r.id}">How long</label><select class="select" id="rq-d-${r.id}">${[3, 7, 14, 30].map(d => `<option value="${d}" ${d === 7 ? 'selected' : ''}>${d} days</option>`).join('')}</select>
        <button class="btn btn-primary btn-sm" data-act="hrReq" data-k="granted" data-id="${r.id}" ${f && hrHasPhysical(r) ? '' : `disabled title="${f ? 'You can grant it once the physical file is in your hands – confirm it on the Physical File Register' : 'There is no personnel file yet'}"`}>${ic('check')} Grant</button><button class="btn btn-light btn-sm" data-act="hrNotHere" data-id="${r.id}">${ic('info')} Not here – tell them</button><button class="btn btn-light btn-sm" data-act="hrReq" data-k="declined" data-id="${r.id}">${ic('x')} Decline</button></div>${f && !hrHasPhysical(r) ? `<p class="hint hr-phys">${ic('lock')} You cannot grant this until you have the physical file. ${r.dh === 'handed' ? 'Confirm you have it on the Physical File Register.' : 'The digit holder has not released it yet.'}</p>` : ''}</div>`; }).join('')}</div>` : `<div class="empty">${ic('checkCircle')}<div>No file requests waiting.</div></div>`}</section>
    <section class="panel glass"><div class="panel-h"><h2>Decided</h2></div>${simpleTable(['File', 'Asked by', 'Purpose', 'Decision'], done.map(r => `<tr><td><b>${esc(r.name)}</b><small class="sub mono">P/NO ${esc(r.pno)}</small></td><td>${esc(person(r.by).title)}</td><td>${esc(r.purpose)}${dhChip(r)}</td><td><span class="chip ${r.status === 'granted' ? 't-green' : 't-red'}">${r.status === 'granted' ? `Granted · ${r.days} days` : 'Declined'}</span><small class="sub">${fmtDay(r.decided)}</small></td></tr>`), 'Nothing decided yet.')}</section>`;
}
const TR_CHECKS = ['PSC 2 form', 'Confirmation letter', 'Clearance form (checked by the digit holder)', 'GP 24', 'LPC', 'All volumes intact'];
function hrTransfers() {
  const pfs = S.files.filter(f => f.personnel && f.state !== 'Disposed');
  const checks = pre => `<fieldset class="hr-checks"><legend>Documents with the file</legend>${TR_CHECKS.map((c, i) => `<label class="check"><input type="checkbox" name="${pre}-c" value="${esc(c)}"> <span>${esc(c)}</span></label>`).join('')}</fieldset>`;
  return `<div class="hr-tr-grid"><section class="panel glass"><div class="panel-h"><div><h2>${ic('send')} Transfer out</h2><p class="muted">A personnel file leaving for another ministry or institution.</p></div></div>
      <div class="two"><div class="field"><label for="to-f">Personnel file <span class="req">*</span></label><select class="select" id="to-f"><option value="">Choose the file…</option>${pfs.map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="to-to">Receiving ministry or institution <span class="req">*</span></label><input class="input" id="to-to" placeholder="e.g. Ministry of Education"></div></div>
      <div class="field"><label for="to-ref">Transfer letter reference <span class="req">*</span></label><input class="input mono" id="to-ref" placeholder="e.g. MOE/HR/TR/2026/120"></div>
      ${checks('to')}<p class="form-err" id="to-err" role="alert" hidden></p><div class="row-btns"><button class="btn btn-primary" data-act="hrTransferOut">${ic('send')} Dispatch the file</button></div></section>
    <section class="panel glass"><div class="panel-h"><div><h2>${ic('inboxIn')} Transfer in</h2><p class="muted">A personnel file received from a county, ministry or institution.</p></div></div>
      <div class="two"><div class="field"><label for="ti-pno">P/NO <span class="req">*</span></label><input class="input mono" id="ti-pno" placeholder="e.g. 2546350"></div><div class="field"><label for="ti-name">Name <span class="req">*</span></label><input class="input" id="ti-name" placeholder="Employee's full name"></div></div>
      <div class="two"><div class="field"><label for="ti-src">Transfer from <span class="req">*</span></label><select class="select" id="ti-src">${['Another ministry (inter-ministry)', 'A county government', 'A state corporation or institution'].map(x => `<option>${x}</option>`).join('')}</select></div><div class="field"><label for="ti-from">Name of the ministry or county <span class="req">*</span></label><input class="input" id="ti-from" placeholder="e.g. Ministry of Education, or Nakuru County"></div><div class="field"><label for="ti-cond">Condition of the file</label><select class="select" id="ti-cond">${['Good', 'Fair', 'Damaged', 'Volumes missing'].map(x => `<option>${x}</option>`).join('')}</select></div></div>
      <div class="two"><div class="field"><label for="ti-ref">Transfer letter reference</label><input class="input mono" id="ti-ref"></div><div class="field"><label for="ti-fwd">Forwarding letter reference</label><input class="input mono" id="ti-fwd"></div></div>
      ${checks('ti')}<p class="form-err" id="ti-err" role="alert" hidden></p><div class="row-btns"><button class="btn btn-primary" data-act="hrTransferIn">${ic('inboxIn')} Register and open the file</button></div></section></div>
    <section class="panel glass"><div class="panel-h"><h2>Transfers</h2></div>${simpleTable(['Direction', 'Employee', 'To / from', 'Reference', 'Documents', 'Status', ''], [...S.hr.tout.map(t => ['out', t]), ...S.hr.tin.map(t => ['in', t])].sort((a, b) => b[1].at.localeCompare(a[1].at)).map(([d, t]) => `<tr><td><span class="chip ${d === 'out' ? 't-violet' : 't-teal'}">${d === 'out' ? 'Out' : 'In'}</span></td><td><b>${esc(t.name)}</b><small class="sub mono">P/NO ${esc(t.pno)}</small></td><td>${esc(d === 'out' ? t.to : t.from)}</td><td class="mono">${esc(t.ref || '—')}</td><td>${t.checks.length} of ${TR_CHECKS.length}${t.checks.length < TR_CHECKS.length ? `<small class="sub">Missing: ${esc(TR_CHECKS.filter(c => !t.checks.includes(c)).join(', '))}</small>` : ''}</td><td><span class="chip ${t.status === 'waiting' ? 't-amber' : 't-green'}">${t.status === 'waiting' ? 'To authorise' : t.status === 'authorised' ? 'Authorised – dispatched' : 'Registered'}</span></td><td>${t.status === 'waiting' ? `<button class="btn btn-primary btn-xs" data-act="hrAuthorise" data-id="${t.id}">${ic('check')} Authorise</button>` : ''}</td></tr>`), 'No transfers yet.')}</section>`;
}
function hrDigits() {
  return `<section class="panel glass"><div class="panel-h"><div><h2>Digit holders</h2><p class="muted">A personnel letter goes to the holder of the last digit of its P/NO – P/NO 1231338 goes to the holder of 8. The holder files the letter in the employee's personnel file. Give each digit one holder.</p></div></div>
    <div class="hr-digits">${[...Array(10).keys()].map(d => { const h = S.hr.digits[d], files = S.files.filter(f => f.personnel && digitOf(f.pno) === String(d)).length;
      return `<div class="hr-digit card ${h ? '' : 'none'}"><span class="hr-dn">${d}</span><div class="field"><label for="dg-${d}">Holder of digit ${d}</label><select class="select" id="dg-${d}" data-change="hrDigit" data-d="${d}"><option value="">No holder yet</option>${S.hr.staff.map(n => `<option ${h === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><small class="muted">${plural(files, 'personnel file')}${h ? '' : ' · mail for this digit has no one to file it'}</small></div></div>`; }).join('')}</div></section>`;
}

/* ---------- New personnel file: the Head of HR Records opens it; only a missing file needs the Director, HR's approval ---------- */
function hrPfModal(pre = {}) {
  const p = pre.pno || '';
  modal(`${mHead('folderPlus', 'New personnel file', 'One file per employee, found by P/NO. You open it yourself; if the file is missing, the Director, HR approves opening a new one first.')}
    <div class="modal-b"><div class="two"><div class="field"><label for="pf-pno">P/NO <span class="req">*</span></label><input class="input mono" id="pf-pno" value="${esc(p)}" placeholder="e.g. 1231338" data-change="hrPfPno"><span class="hint" id="pf-digit">${p ? `Digit ${digitOf(p)} · holder: ${esc(holderOf(p) || 'none yet')}` : 'The last digit decides the digit holder.'}</span></div>
      <div class="field"><label for="pf-name">Employee name <span class="req">*</span></label><input class="input" id="pf-name" value="${esc(pre.name || '')}" placeholder="Full name"></div></div>
      <div class="two"><div class="field"><label for="pf-cadre">Job cadre <span class="req">*</span></label><input class="input" id="pf-cadre" list="pf-cadres" placeholder="e.g. Nursing Officer"><datalist id="pf-cadres">${JOB_CADRES.map(c => `<option value="${c}">`).join('')}</datalist></div>
      <div class="field"><label for="pf-desig">Designation</label><input class="input" id="pf-desig" placeholder="e.g. Nursing Officer II"></div></div>
      <div class="field"><label for="pf-why">Why are you opening it? <span class="req">*</span></label><select class="select" id="pf-why" data-change="hrPfWhy">${PF_REASONS.map((r, i) => `<option value="${i}" ${String(pre.why || 0) === String(i) ? 'selected' : ''}>${r}</option>`).join('')}</select>
        <span class="hint" id="pf-why-h">${PF_HINT(pre.why || 0)}</span></div>
      <div class="field" id="pf-miss" ${String(pre.why || 0) === '1' ? '' : 'hidden'}><label for="pf-mnote">Where was it looked for? <span class="req">*</span></label><textarea class="textarea" id="pf-mnote" rows="2" placeholder="e.g. Digit 3 cabinet and the HR strongroom – not found"></textarea></div>
      <p class="form-err" id="pf-err" role="alert" hidden></p></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="hrPfSend" id="pf-go">${PF_BTN(pre.why || 0)}</button></div>`, '', p ? '#pf-name' : '#pf-pno');
}
const PF_REASONS = ['New employee – no personnel file yet', 'The personnel file is missing', 'The file is full – open the next volume'];
const PF_HINT = i => String(i) === '1' ? 'A missing file needs the Director, HR to approve opening a new one.' : 'You can open it straight away.';
const PF_BTN = i => String(i) === '1' ? `${ic('send')} Send to the Director, HR for approval` : `${ic('folderPlus')} Open file`;
function hrMakeFile(o) {
  const f = { id: nid('pf'), name: `${o.name} (P/NO ${o.pno})`, ref: `P/NO ${o.pno}`, pno: o.pno, cadre: o.cadre, designation: o.desig || '', vol: '1', registry: 'hr', type: 'original', personnel: true,
    cover: { color: 'blue', dept: 'Human Resource Management' }, createdBy: meId(), created: now(), visibility: 'department', scopeDept: 'Directorate of Human Resource Management', confidentiality: 'Confidential',
    description: `Personnel file of ${o.name}.`, stage: 'registry', withUser: 'registry', sentBy: meId(), updated: now(), movements: [], docs: [], state: 'Open', activity: 'Current', cabinet: 'HR Cabinet 1', shelf: `Digit ${digitOf(o.pno)}` };
  S.files.unshift(f); return f;
}

/* ---------- Filing an HR letter: the right personnel file is found by P/NO ---------- */
function hrFileAct(l) {
  const p = pnoOf(l), f = personnelFile(p), q = pfReq(p);
  if (!f) return `<h3>Open the personnel file first</h3><p class="muted">There is no personnel file for <b>P/NO ${esc(p)}</b> (${esc(l.from)}). Open one so this letter can be filed. Digit ${digitOf(p)} · holder: ${esc(holderOf(p) || 'none yet')}.</p>
    ${q && q.status === 'Approved' ? `<button class="btn btn-primary" data-act="hrOpenFile" data-id="${q.id}">${ic('folderPlus')} Open the personnel file now</button>` : q ? `<p class="lt-stamp-state">${ic('clock')} Waiting for the Director, HR to approve it.</p>` : `<button class="btn btn-primary" data-act="hrNewPf" data-pno="${esc(p)}" data-name="${esc(l.from)}">${ic('folderPlus')} Open the personnel file</button>`}`;
  return `<h3>File it in ${esc(l.from)}'s personnel file</h3><p class="muted">Found by P/NO ${esc(p)}. It becomes folio ${nextFolio(f)}, with the Director's instruction on it. Then you send the file to the ${esc(person(l.marking?.to).title)}.</p>
    <div class="hr-target card">${ic('folder')}<div><b>${esc(f.name)}</b><small>${plural(liveDocs(f).length, 'folio')} · Digit ${digitOf(p)} · ${esc(holderOf(p) || 'no holder')}</small></div></div>
    <input type="hidden" id="lf-file" value="${f.id}"><button class="btn btn-primary" data-act="letterFile" data-id="${l.id}">${ic('archive')} File as folio ${nextFolio(f)}</button>`;
}

Object.assign(ACT, {
  hrfView: el => { ui.hrf.view = el.dataset.k; render(); },
  hrfDigitAll: () => { ui.hrf.digit = 'all'; render(); },
  hrNewPf: el => hrPfModal({ pno: el.dataset.pno, name: el.dataset.name }),
  hrPfSend: () => {
    const p = val('pf-pno').replace(/^P\/?NO\s*/i, '').trim(), name = val('pf-name').trim(), cadre = val('pf-cadre').trim(), err = $('#pf-err');
    const fail = m => { err.textContent = m; err.hidden = false; };
    if (!p) return fail('Enter the P/NO.'); if (!name) return fail('Enter the employee\'s name.'); if (!cadre) return fail('Job cadre is required.');
    if (personnelFile(p)) return fail(`A personnel file for P/NO ${p} already exists.`);
    const why = +(val('pf-why') || 0), desig = val('pf-desig').trim();
    if (why !== 1) { const f = hrMakeFile({ pno: p, name, cadre, desig }); save(); closeModal(); render(); toast(`${f.name} is open. You can file its letters now.`); return f; }
    if (pfReq(p) && pfReq(p).status === 'Awaiting approval') return fail(`A request for P/NO ${p} is already waiting for the Director, HR.`);
    const note = val('pf-mnote').trim(); if (!note) return fail('Say where the file was looked for.');
    const q = { id: nid('rq'), type: 'OPEN', series: `P/NO ${p}`, subject: `${name} (P/NO ${p})`, pno: p, pname: name, cadre, desig, reason: `The personnel file is missing – ${note}`, status: 'Awaiting approval', at: now(), by: meId(), approver: 'dhr' };
    S.recReqs.push(q);
    const no = Math.max(0, ...S.approvals.map(a => a.no || 0)) + 1;
    S.approvals.unshift({ id: nid('ap'), no, type: 'Records - File opening request', title: `New personnel file for ${name} (P/NO ${p}) – the file is missing`, approver: 'marking', approverId: 'dhr', by: meId(), at: now(), due: new Date(Date.now() + 864e5).toISOString(), status: 'open', steps: 1, done: 0, reqId: q.id });
    notify('dhr', `Approve opening a new personnel file for ${name} (P/NO ${p}). The old file is missing.`, meId(), null);
    save(); closeModal(); render(); toast('Sent to the Director, HR for approval. Open it here once approved.'); return q;
  },
  hrPfWhy: () => {},
  hrOpenFile: el => { const q = S.recReqs.find(x => x.id === el.dataset.id); if (!q) return;
    const f = hrMakeFile({ pno: q.pno, name: q.pname, cadre: q.cadre, desig: q.desig }); q.fileId = f.id; save(); render(); toast(`${f.name} is open. You can file its letters now.`); },
  hrReq: el => { const r = S.hr.reqs.find(x => x.id === el.dataset.id); r.status = el.dataset.k; r.decided = now(); if (r.status === 'granted') r.days = +val(`rq-d-${r.id}`) || 7;
    notify(r.by, `${r.status === 'granted' ? `You can have the personnel file of ${r.name} for ${r.days} days.` : `Your request for the personnel file of ${r.name} was declined.`}`, meId(), personnelFile(r.pno)?.id || null);
    save(); render(); toast(r.status === 'granted' ? `Granted for ${r.days} days.` : 'Declined.'); },
  hrTransferOut: () => { const f = getFile(val('to-f')), to = val('to-to').trim(), ref = val('to-ref').trim(), err = $('#to-err');
    if (!f || !to || !ref) { err.textContent = 'Choose the file, the receiving ministry and the transfer letter reference.'; err.hidden = false; return; }
    /* No approval step: the Head of HR Records dispatches the file straight away */
    const t = { id: nid('t'), pno: f.pno, name: f.name.replace(/\s*\(P\/NO.*\)$/, ''), to, ref, checks: $$('input[name=to-c]:checked').map(x => x.value), at: now(), status: 'authorised', dispatched: now(), by: meId() };
    S.hr.tout.unshift(t); f.state = 'Closed'; f.activity = 'Semi-Current'; f.location = `Transferred to ${to}`; (f.trace = f.trace || []).push({ at: now(), by: meId(), room: '', note: `Transferred out to ${to} · ${ref}` });
    save(); render(); toast(`${t.name}'s file is dispatched to ${to}.`); },
  hrAuthorise: el => { const t = S.hr.tout.find(x => x.id === el.dataset.id), miss = TR_CHECKS.filter(c => !t.checks.includes(c));
    if (miss.length) { modal(`${mHead('info', 'Documents missing', esc(t.name))}<div class="modal-b"><p style="margin:0">These are not marked as with the file: <b>${esc(miss.join(', '))}</b>. Authorise anyway?</p></div><div class="modal-f"><button class="btn btn-light" data-act="close">Not yet</button><button class="btn btn-primary" data-act="hrAuthoriseGo" data-id="${t.id}">${ic('check')} Authorise</button></div>`); return; }
    ACT.hrAuthoriseGo(el); },
  hrAuthoriseGo: el => { const t = S.hr.tout.find(x => x.id === el.dataset.id); t.status = 'authorised'; const f = personnelFile(t.pno); if (f) { f.state = 'Closed'; f.activity = 'Semi-Current'; f.location = `Transferred to ${t.to}`; } save(); closeModal(); render(); toast(`Authorised. ${t.name}'s file is dispatched to ${t.to}.`); },
  hrTransferIn: () => { const p = val('ti-pno').trim(), name = val('ti-name').trim(), from = val('ti-from').trim(), err = $('#ti-err');
    if (!p || !name || !from) { err.textContent = 'Enter the P/NO, the name and where the file is coming from.'; err.hidden = false; return; }
    S.hr.tin.unshift({ id: nid('ti'), date: now().slice(0, 10), pno: p, name, from, src: val('ti-src'), ref: val('ti-ref').trim(), fwd: val('ti-fwd').trim(), cond: val('ti-cond'), checks: $$('input[name=ti-c]:checked').map(x => x.value), at: now(), status: 'registered' });
    if (!personnelFile(p)) hrMakeFile({ pno: p, name, cadre: '' });
    save(); render(); toast(`Registered. ${name}'s personnel file is now in the HR Registry.`); },
});
document.addEventListener('change', e => {
  const k = e.target.dataset.change;
  if (k === 'hrDigit') { const d = e.target.dataset.d; if (e.target.value) S.hr.digits[d] = e.target.value; else delete S.hr.digits[d]; save(); render(); toast(e.target.value ? `${e.target.value} now holds digit ${d}.` : `Digit ${d} has no holder.`); }
  if (k === 'hrfSet') { ui.hrf[e.target.dataset.k] = e.target.value; render(); }
  if (k === 'hrfQ') { ui.hrf.q = e.target.value; render(); $('#hrf-q')?.focus(); }
  if (k === 'hrSearch') { ui.hrq = e.target.value; render(); $('#hr-q')?.focus(); }
  if (k === 'hrPfWhy') { const i = e.target.value; $('#pf-why-h').textContent = PF_HINT(i); $('#pf-miss').hidden = i !== '1'; $('#pf-go').innerHTML = PF_BTN(i); }
  if (k === 'hrPfPno') { const p = e.target.value.replace(/\D/g, ''); const h = $('#pf-digit'); if (h) h.textContent = p ? `Digit ${digitOf(p)} · holder: ${holderOf(p) || 'none yet'}` : 'The last digit decides the digit holder.'; }
});

