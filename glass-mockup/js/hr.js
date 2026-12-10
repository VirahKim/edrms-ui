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
  if (S.hr) return;
  S.hr = {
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
    description: `Personnel file of ${name}, ${desig}.`, stage: 'registry', withUser: 'registry', sentBy: 'rachael', updated: daysAgo(d - 1 > 0 ? d - 1 : 0, 10), movements: [], docs, state: 'Open', cabinet: 'HR Cabinet 1', shelf: `Digit ${digitOf(pno)}` });
  if (!S.files.some(f => f.id === 'pf1')) S.files.push(
    pf('pf1', 'Kim Wambui', '1231238', 'Nursing Officer', 'Nursing Officer II', 40, 'blue', [doc('dp1', '1', 'Letter of First Appointment – Kim Wambui', 'letter', 'Public Service Commission', 40, { hrCat: 'Appointment' })]),
    pf('pf2', 'Mia Mike', '1231230', 'Clinical Officer', 'Clinical Officer I', 60, 'green', [doc('dp2', '1', 'Letter of First Appointment – Mia Mike', 'letter', 'Public Service Commission', 60, { hrCat: 'Appointment' }), doc('dp3', '2', 'Promotion to Clinical Officer I', 'letter', 'Directorate of Human Resource Management', 20, { hrCat: 'Promotion' })]),
    pf('pf3', 'David Juma', '25455323', 'Administrative Officer', 'Senior Administrative Officer', 90, 'teal', [doc('dp4', '1', 'Letter of First Appointment – David Juma', 'letter', 'Public Service Commission', 90, { hrCat: 'Appointment' })]),
    pf('pf4', 'Ivy Kamau', '2546343', 'Medical Officer', 'Medical Officer', 6, 'violet', []),
  );
  /* One personnel file already approved, so it can be opened straight away; one waiting for the Director of Records */
  if (!S.recReqs.some(x => x.id === 'rqp1')) S.recReqs.push(
    { id: 'rqp1', type: 'OPEN', series: 'P/NO 1231232', subject: 'Hannah Neema (P/NO 1231232)', pno: '1231232', pname: 'Hannah Neema', cadre: 'Laboratory Technologist', reason: 'New employee with no personnel file', status: 'Approved', at: daysAgo(1, 9), by: 'rachael', decision: daysAgo(0, 8), decidedBy: 'dor' },
    { id: 'rqp2', type: 'OPEN', series: 'P/NO 1231332', subject: 'Maria John (P/NO 1231332)', pno: '1231332', pname: 'Maria John', cadre: 'Pharmacist', reason: 'New employee with no personnel file', status: 'Awaiting approval', at: daysAgo(0, 9, 30), by: 'rachael' });
  save();
}
ensureHr();

/* ---------- Overview ---------- */
function hrTiles() {
  const unassigned = 10 - Object.keys(S.hr.digits).length, active = S.files.filter(f => f.personnel && f.state !== 'Disposed').length;
  const todo = hrToFile().length + hrToSend().length;
  return [
    tile('inboxIn', 'In-tray', 'Letters to file and send on', '#/hrrecords?tab=intray', todo),
    tile('folders', 'Personnel Files', `${active} active${unassigned ? ` · ${unassigned} digit${unassigned === 1 ? '' : 's'} with no holder` : ''}`, '#/hrrecords?tab=files', hrMissing().length),
    tile('listChecks', 'Incoming Register', 'HR mail received, by digit', '#/hrrecords?tab=incoming'),
    tile('lock', 'File Requests', 'Officers asking for personnel files', '#/hrrecords?tab=requests', S.hr.reqs.filter(r => r.status === 'waiting').length),
    tile('swap', 'Transfers', 'Files moving in and out', '#/hrrecords?tab=transfers', S.hr.tout.filter(t => t.status === 'waiting').length),
    tile('users', 'Digit Holders', 'Who looks after each digit', '#/hrrecords?tab=digits', unassigned),
    tile('penLine', 'Start new correspondence', 'A letter, memo, circular or notice', '#/mycorrespondence?new=1'),
    tile('layers', 'Approvals', 'Personnel files and closures', '#/records', S.recReqs.filter(x => x.status === 'Awaiting approval').length),
    tile('calendar', 'Bring Up Diary', 'Files needed again', '#/bringup', bringupsDue().length),
  ];
}
/* "What needs you now": one card per kind of work, most urgent first, each with one button */
function hrNextSteps() {
  const cards = [];
  const toFile = hrToFile(), toSend = hrToSend(), miss = hrMissing(), reqs = S.hr.reqs.filter(r => r.status === 'waiting'), tr = S.hr.tout.filter(t => t.status === 'waiting');
  const unassigned = [...Array(10).keys()].filter(d => !S.hr.digits[d]);
  if (toFile.length) cards.push(['archive', `${plural(toFile.length, 'letter')} to file`, 'Marked by the Director, HR. Each goes into the employee\'s personnel file, found by P/NO.', toFile.map(l => `${esc(l.title)}`).slice(0, 2), ['#/hrrecords?tab=intray', 'File letters']]);
  if (toSend.length) cards.push(['send', `${plural(toSend.length, 'file')} to send to HR officers`, 'Filed already. Send each to the officer it was marked to.', toSend.map(l => esc(l.title)).slice(0, 2), ['#/hrrecords?tab=intray', 'Send on']]);
  if (miss.length) cards.push(['folderPlus', `${plural(miss.length, 'personnel file')} to open`, 'Letters are waiting for these employees, but they have no personnel file yet.', miss.map(l => `P/NO ${esc(pnoOf(l))} · ${esc(l.from)}`).slice(0, 2), ['#/hrrecords?tab=files', 'Open files']]);
  if (reqs.length) cards.push(['lock', `${plural(reqs.length, 'file request')} to decide`, 'HR officers asking to borrow a personnel file.', reqs.map(r => `${esc(r.name)} – ${esc(person(r.by).title)}`).slice(0, 2), ['#/hrrecords?tab=requests', 'Review requests']]);
  if (tr.length) cards.push(['swap', `${plural(tr.length, 'transfer')} to authorise`, 'Personnel files leaving for another ministry or county.', tr.map(t => `${esc(t.name)} → ${esc(t.to)}`), ['#/hrrecords?tab=transfers', 'Check transfers']]);
  if (unassigned.length) cards.push(['users', `Digit${unassigned.length === 1 ? '' : 's'} ${unassigned.join(', ')} ${unassigned.length === 1 ? 'has' : 'have'} no holder`, 'Mail for P/NOs ending in these digits has no one to file it.', [], ['#/hrrecords?tab=digits', 'Assign holders']]);
  return `<section class="panel glass hr-next"><div class="panel-h"><div><p class="overline">Head of HR Records</p><h2>What needs you now</h2></div></div>
    ${cards.length ? `<div class="hr-cards">${cards.map(([i, h, p, items, [href, cta]], n) => `<article class="hr-card ${n === 0 ? 'first' : ''}"><span class="hr-card-ic">${ic(i)}</span><div><h3>${h}</h3><p>${p}</p>${items.length ? `<ul>${items.map(x => `<li>${x}</li>`).join('')}${items.length > 1 ? '' : ''}</ul>` : ''}<a class="btn ${n === 0 ? 'btn-primary' : 'btn-light'} btn-sm" href="${href}">${cta} ${ic('arrowR')}</a></div></article>`).join('')}</div>`
      : `<div class="empty">${ic('checkCircle')}<div>You are all caught up. Nothing needs you right now.</div></div>`}
  </section>`;
}

/* ---------- HR Records page ---------- */
const HR_TABS = [['intray', 'inboxIn', 'In-tray'], ['files', 'folders', 'Personnel files'], ['incoming', 'listChecks', 'Incoming register'], ['requests', 'lock', 'File requests'], ['transfers', 'swap', 'Transfers'], ['digits', 'users', 'Digit holders']];
function viewHrRecords(q) {
  const tab = HR_TABS.some(t => t[0] === q.tab) ? q.tab : 'intray';
  const n = { intray: hrToFile().length + hrToSend().length, files: hrMissing().length, requests: S.hr.reqs.filter(r => r.status === 'waiting').length, transfers: S.hr.tout.filter(t => t.status === 'waiting').length, digits: 10 - Object.keys(S.hr.digits).length };
  const body = { intray: hrIntray, files: hrFilesTab, incoming: hrIncoming, requests: hrRequests, transfers: hrTransfers, digits: hrDigits }[tab]();
  return pageHead({ crumbs: [['HR Records']], back: ['Back to Overview', '#/'], title: 'HR Records', sub: 'Personnel files, HR mail by digit, file requests, transfers and digit holders. HR mail comes in through the Central Registry first.' }) + `
    <nav class="seg solid hr-tabs" aria-label="HR Records">${HR_TABS.map(([k, i, l]) => `<a class="${tab === k ? 'on' : ''}" href="#/hrrecords?tab=${k}" ${tab === k ? 'aria-current="page"' : ''}>${ic(i)} ${l}${n[k] ? ` <span class="n">${n[k]}</span>` : ''}</a>`).join('')}</nav>
    ${body}`;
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
  const miss = hrMissing(), files = S.files.filter(f => f.personnel && !f.draft);
  const st = ui.hrq || '';
  const shown = files.filter(f => !st || (f.name + ' ' + f.pno).toLowerCase().includes(st.toLowerCase()));
  return `${miss.length ? `<section class="panel glass hr-missing"><div class="panel-h"><div><h2>${ic('folderPlus')} Personnel files to open</h2><p class="muted">Letters are waiting for these employees. Each new personnel file is approved by the Director of Records first.</p></div></div>
      <div class="hr-miss-list">${miss.map(l => { const p = pnoOf(l), q = pfReq(p); return `<div class="hr-miss"><div><b>${esc(l.from)}</b><small class="mono">P/NO ${esc(p)} · Digit ${digitOf(p)}</small><small>For: ${esc(l.title)}</small></div>
        ${q && q.status === 'Approved' ? `<button class="btn btn-primary btn-sm" data-act="hrOpenFile" data-id="${q.id}">${ic('folderPlus')} Open file now</button>` : q ? `<span class="chip t-amber">Waiting for the Director of Records</span>` : `<button class="btn btn-light btn-sm" data-act="hrNewPf" data-pno="${esc(p)}" data-name="${esc(l.from)}">${ic('send')} Ask to open it</button>`}</div>`; }).join('')}</div></section>` : ''}
    <section class="panel glass"><div class="panel-h"><div><h2>Personnel files</h2><p class="muted">${plural(files.length, 'file')} in the HR Registry, one per employee, found by P/NO.</p></div><button class="btn btn-primary btn-sm" data-act="hrNewPf">${ic('folderPlus')} New personnel file</button></div>
      <div class="input-icon hr-search">${ic('search')}<input class="input" id="hr-q" placeholder="Search P/NO or name" value="${esc(st)}" data-change="hrSearch" aria-label="Search P/NO or name"></div>
      <div class="hr-pf-grid">${shown.map(f => `<a class="hr-pf card" href="#/file/${f.id}"><span class="hr-pf-cover cv-${esc(f.cover.color)}">${esc(digitOf(f.pno))}</span><span><b>${esc(f.name.replace(/\s*\(P\/NO.*\)$/, ''))}</b><small class="mono">P/NO ${esc(f.pno)} · Vol. ${esc(f.vol)}</small><small>${esc(f.cadre || '—')}${f.designation ? ` · ${esc(f.designation)}` : ''}</small><small>${plural(liveDocs(f).length, 'folio')} · ${esc(activity(f))} · Digit holder: ${esc(holderOf(f.pno) || 'none')}</small></span></a>`).join('') || `<div class="empty">${ic('search')}<div>No personnel file matches.</div></div>`}</div>
    </section>`;
}
function hrIncoming() {
  const ls = [...hrLetters()].sort((a, b) => b.serial - a.serial);
  const status = l => { const f = personnelFile(pnoOf(l)); return l.stage === 'marking' ? ['With the Director, HR', 't-blue'] : !f && l.stage === 'marked' ? ['No personnel file yet', 't-red'] : l.stage === 'marked' ? ['To file', 't-amber'] : l.stage === 'filed' ? ['Filed – send on', 't-teal'] : ['With the HR officer', 't-green']; };
  return `<section class="panel glass">${simpleTable(['S/No', 'Date', 'P/NO', 'Name', 'Subject', 'Digit', 'Digit holder', 'Status'], ls.map(l => { const p = pnoOf(l), [s, t] = status(l);
      return `<tr data-href="${letterOpen(l)}"><td class="mono">${l.serial}/2026</td><td data-d="${l.received}">${fmtDay(l.received)}</td><td class="mono">${esc(p)}</td><td>${esc(l.from)}</td><td>${esc(l.title.replace(/\s*–\s*[^–]+$/, ''))}${l.hrCat ? `<small class="sub">${esc(l.hrCat)}</small>` : ''}</td><td>${digitOf(p)}</td><td>${esc(holderOf(p) || '—')}</td><td data-v="${s}"><span class="chip ${t}">${s}</span></td></tr>`; }),
    'No HR mail yet.', { key: 'hrinc', search: 'Search P/NO, name or subject', facets: [[7, 'Status'], [5, 'Digit']] })}</section>`;
}
function hrRequests() {
  const w = S.hr.reqs.filter(r => r.status === 'waiting'), done = S.hr.reqs.filter(r => r.status !== 'waiting');
  return `<section class="panel glass"><div class="panel-h"><div><h2>Waiting for you</h2><p class="muted">HR officers asking to borrow a personnel file. Grant it for a number of days, or decline with a note.</p></div><span class="n">${w.length}</span></div>
    ${w.length ? `<div class="hr-reqs">${w.map(r => { const f = personnelFile(r.pno); return `<div class="hr-req card"><div><b>${esc(r.name)}</b> <span class="mono muted">P/NO ${esc(r.pno)}</span><small>${esc(person(r.by).title)} · ${fmtDT(r.at)}</small><p>“${esc(r.purpose)}”</p>${f ? '' : '<span class="chip t-amber">No personnel file yet</span>'}</div>
      <div class="hr-req-act"><label class="sr" for="rq-d-${r.id}">How long</label><select class="select" id="rq-d-${r.id}">${[3, 7, 14, 30].map(d => `<option value="${d}" ${d === 7 ? 'selected' : ''}>${d} days</option>`).join('')}</select>
        <button class="btn btn-primary btn-sm" data-act="hrReq" data-k="granted" data-id="${r.id}" ${f ? '' : 'disabled'}>${ic('check')} Grant</button><button class="btn btn-light btn-sm" data-act="hrReq" data-k="declined" data-id="${r.id}">${ic('x')} Decline</button></div></div>`; }).join('')}</div>` : `<div class="empty">${ic('checkCircle')}<div>No file requests waiting.</div></div>`}</section>
    <section class="panel glass"><div class="panel-h"><h2>Decided</h2></div>${simpleTable(['File', 'Asked by', 'Purpose', 'Decision'], done.map(r => `<tr><td><b>${esc(r.name)}</b><small class="sub mono">P/NO ${esc(r.pno)}</small></td><td>${esc(person(r.by).title)}</td><td>${esc(r.purpose)}</td><td><span class="chip ${r.status === 'granted' ? 't-green' : 't-red'}">${r.status === 'granted' ? `Granted · ${r.days} days` : 'Declined'}</span><small class="sub">${fmtDay(r.decided)}</small></td></tr>`), 'Nothing decided yet.')}</section>`;
}
const TR_CHECKS = ['PSC 2 form', 'Confirmation letter', 'Clearance form (checked by the digit holder)', 'GP 24', 'LPC', 'All volumes intact'];
function hrTransfers() {
  const pfs = S.files.filter(f => f.personnel && f.state !== 'Disposed');
  const checks = pre => `<fieldset class="hr-checks"><legend>Documents with the file</legend>${TR_CHECKS.map((c, i) => `<label class="check"><input type="checkbox" name="${pre}-c" value="${esc(c)}"> <span>${esc(c)}</span></label>`).join('')}</fieldset>`;
  return `<div class="hr-tr-grid"><section class="panel glass"><div class="panel-h"><div><h2>${ic('send')} Transfer out</h2><p class="muted">A personnel file leaving for another ministry or institution.</p></div></div>
      <div class="two"><div class="field"><label for="to-f">Personnel file <span class="req">*</span></label><select class="select" id="to-f"><option value="">Choose the file…</option>${pfs.map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="to-to">Receiving ministry or institution <span class="req">*</span></label><input class="input" id="to-to" placeholder="e.g. Ministry of Education"></div></div>
      <div class="field"><label for="to-ref">Transfer letter reference <span class="req">*</span></label><input class="input mono" id="to-ref" placeholder="e.g. MOE/HR/TR/2026/120"></div>
      ${checks('to')}<p class="form-err" id="to-err" role="alert" hidden></p><div class="row-btns"><button class="btn btn-primary" data-act="hrTransferOut">${ic('send')} Send for authorising</button></div></section>
    <section class="panel glass"><div class="panel-h"><div><h2>${ic('inboxIn')} Transfer in</h2><p class="muted">A personnel file received from a county, ministry or institution.</p></div></div>
      <div class="two"><div class="field"><label for="ti-pno">P/NO <span class="req">*</span></label><input class="input mono" id="ti-pno" placeholder="e.g. 2546350"></div><div class="field"><label for="ti-name">Name <span class="req">*</span></label><input class="input" id="ti-name" placeholder="Employee's full name"></div></div>
      <div class="two"><div class="field"><label for="ti-from">Coming from <span class="req">*</span></label><input class="input" id="ti-from" placeholder="County, ministry or institution"></div><div class="field"><label for="ti-cond">Condition of the file</label><select class="select" id="ti-cond">${['Good', 'Fair', 'Damaged', 'Volumes missing'].map(x => `<option>${x}</option>`).join('')}</select></div></div>
      <div class="two"><div class="field"><label for="ti-ref">Transfer letter reference</label><input class="input mono" id="ti-ref"></div><div class="field"><label for="ti-fwd">Forwarding letter reference</label><input class="input mono" id="ti-fwd"></div></div>
      ${checks('ti')}<p class="form-err" id="ti-err" role="alert" hidden></p><div class="row-btns"><button class="btn btn-primary" data-act="hrTransferIn">${ic('inboxIn')} Register and open the file</button></div></section></div>
    <section class="panel glass"><div class="panel-h"><h2>Transfers</h2></div>${simpleTable(['Direction', 'Employee', 'To / from', 'Reference', 'Documents', 'Status', ''], [...S.hr.tout.map(t => ['out', t]), ...S.hr.tin.map(t => ['in', t])].sort((a, b) => b[1].at.localeCompare(a[1].at)).map(([d, t]) => `<tr><td><span class="chip ${d === 'out' ? 't-violet' : 't-teal'}">${d === 'out' ? 'Out' : 'In'}</span></td><td><b>${esc(t.name)}</b><small class="sub mono">P/NO ${esc(t.pno)}</small></td><td>${esc(d === 'out' ? t.to : t.from)}</td><td class="mono">${esc(t.ref || '—')}</td><td>${t.checks.length} of ${TR_CHECKS.length}${t.checks.length < TR_CHECKS.length ? `<small class="sub">Missing: ${esc(TR_CHECKS.filter(c => !t.checks.includes(c)).join(', '))}</small>` : ''}</td><td><span class="chip ${t.status === 'waiting' ? 't-amber' : 't-green'}">${t.status === 'waiting' ? 'To authorise' : t.status === 'authorised' ? 'Authorised – dispatched' : 'Registered'}</span></td><td>${t.status === 'waiting' ? `<button class="btn btn-primary btn-xs" data-act="hrAuthorise" data-id="${t.id}">${ic('check')} Authorise</button>` : ''}</td></tr>`), 'No transfers yet.')}</section>`;
}
function hrDigits() {
  return `<section class="panel glass"><div class="panel-h"><div><h2>Digit holders</h2><p class="muted">A personnel letter goes to the holder of the last digit of its P/NO – P/NO 1231338 goes to the holder of 8. The holder files the letter in the employee's personnel file. Give each digit one holder.</p></div></div>
    <div class="hr-digits">${[...Array(10).keys()].map(d => { const h = S.hr.digits[d], files = S.files.filter(f => f.personnel && digitOf(f.pno) === String(d)).length;
      return `<div class="hr-digit card ${h ? '' : 'none'}"><span class="hr-dn">${d}</span><div class="field"><label for="dg-${d}">Holder of digit ${d}</label><select class="select" id="dg-${d}" data-change="hrDigit" data-d="${d}"><option value="">No holder yet</option>${S.hr.staff.map(n => `<option ${h === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><small class="muted">${plural(files, 'personnel file')}${h ? '' : ' · mail for this digit has no one to file it'}</small></div></div>`; }).join('')}</div></section>`;
}

/* ---------- New personnel file (needs the Director of Records' approval) ---------- */
function hrPfModal(pre = {}) {
  const p = pre.pno || '';
  modal(`${mHead('folderPlus', 'New personnel file', 'One file per employee, found by P/NO. The Director of Records approves it, then you open it with one click.')}
    <div class="modal-b"><div class="two"><div class="field"><label for="pf-pno">P/NO <span class="req">*</span></label><input class="input mono" id="pf-pno" value="${esc(p)}" placeholder="e.g. 1231338" data-change="hrPfPno"><span class="hint" id="pf-digit">${p ? `Digit ${digitOf(p)} · holder: ${esc(holderOf(p) || 'none yet')}` : 'The last digit decides the digit holder.'}</span></div>
      <div class="field"><label for="pf-name">Employee name <span class="req">*</span></label><input class="input" id="pf-name" value="${esc(pre.name || '')}" placeholder="Full name"></div></div>
      <div class="two"><div class="field"><label for="pf-cadre">Job cadre <span class="req">*</span></label><input class="input" id="pf-cadre" list="pf-cadres" placeholder="e.g. Nursing Officer"><datalist id="pf-cadres">${JOB_CADRES.map(c => `<option value="${c}">`).join('')}</datalist></div>
      <div class="field"><label for="pf-desig">Designation</label><input class="input" id="pf-desig" placeholder="e.g. Nursing Officer II"></div></div>
      <p class="form-err" id="pf-err" role="alert" hidden></p></div>
    <div class="modal-f"><span class="left hint">${ic('user')} Approved by the ${DIRECTOR_RECORDS}</span><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="hrPfSend">${ic('send')} Send for approval</button></div>`, '', p ? '#pf-name' : '#pf-pno');
}
function hrMakeFile(o) {
  const f = { id: nid('pf'), name: `${o.name} (P/NO ${o.pno})`, ref: `P/NO ${o.pno}`, pno: o.pno, cadre: o.cadre, designation: o.desig || '', vol: '1', registry: 'hr', type: 'original', personnel: true,
    cover: { color: 'blue', dept: 'Human Resource Management' }, createdBy: meId(), created: now(), visibility: 'department', scopeDept: 'Directorate of Human Resource Management', confidentiality: 'Confidential',
    description: `Personnel file of ${o.name}.`, stage: 'registry', withUser: 'registry', sentBy: meId(), updated: now(), movements: [], docs: [], state: 'Open', cabinet: 'HR Cabinet 1', shelf: `Digit ${digitOf(o.pno)}` };
  S.files.unshift(f); return f;
}

/* ---------- Filing an HR letter: the right personnel file is found by P/NO ---------- */
function hrFileAct(l) {
  const p = pnoOf(l), f = personnelFile(p), q = pfReq(p);
  if (!f) return `<h3>Open the personnel file first</h3><p class="muted">There is no personnel file for <b>P/NO ${esc(p)}</b> (${esc(l.from)}). Open one so this letter can be filed. Digit ${digitOf(p)} · holder: ${esc(holderOf(p) || 'none yet')}.</p>
    ${q && q.status === 'Approved' ? `<button class="btn btn-primary" data-act="hrOpenFile" data-id="${q.id}">${ic('folderPlus')} Open the personnel file now</button>` : q ? `<p class="lt-stamp-state">${ic('clock')} Waiting for the Director of Records to approve it.</p>` : `<button class="btn btn-primary" data-act="hrNewPf" data-pno="${esc(p)}" data-name="${esc(l.from)}">${ic('send')} Ask to open the personnel file</button>`}`;
  return `<h3>File it in ${esc(l.from)}'s personnel file</h3><p class="muted">Found by P/NO ${esc(p)}. It becomes folio ${nextFolio(f)}, with the Director's instruction on it. Then you send the file to the ${esc(person(l.marking?.to).title)}.</p>
    <div class="hr-target card">${ic('folder')}<div><b>${esc(f.name)}</b><small>${plural(liveDocs(f).length, 'folio')} · Digit ${digitOf(p)} · ${esc(holderOf(p) || 'no holder')}</small></div></div>
    <input type="hidden" id="lf-file" value="${f.id}"><button class="btn btn-primary" data-act="letterFile" data-id="${l.id}">${ic('archive')} File as folio ${nextFolio(f)}</button>`;
}

Object.assign(ACT, {
  hrNewPf: el => hrPfModal({ pno: el.dataset.pno, name: el.dataset.name }),
  hrPfSend: () => {
    const p = val('pf-pno').replace(/^P\/?NO\s*/i, '').trim(), name = val('pf-name').trim(), cadre = val('pf-cadre').trim(), err = $('#pf-err');
    const fail = m => { err.textContent = m; err.hidden = false; };
    if (!p) return fail('Enter the P/NO.'); if (!name) return fail('Enter the employee\'s name.'); if (!cadre) return fail('Job cadre is required.');
    if (personnelFile(p)) return fail(`A personnel file for P/NO ${p} already exists.`);
    if (pfReq(p)) return fail(`A request for P/NO ${p} is already ${pfReq(p).status.toLowerCase()}.`);
    S.recReqs.push({ id: nid('rq'), type: 'OPEN', series: `P/NO ${p}`, subject: `${name} (P/NO ${p})`, pno: p, pname: name, cadre, desig: val('pf-desig').trim(), reason: 'New employee with no personnel file', status: 'Awaiting approval', at: now(), by: meId() });
    save(); closeModal(); render(); toast(`Sent to the ${DIRECTOR_RECORDS} for approval. Open it here once approved.`);
  },
  hrOpenFile: el => { const q = S.recReqs.find(x => x.id === el.dataset.id); if (!q) return;
    const f = hrMakeFile({ pno: q.pno, name: q.pname, cadre: q.cadre, desig: q.desig }); q.fileId = f.id; save(); render(); toast(`${f.name} is open. You can file its letters now.`); },
  hrReq: el => { const r = S.hr.reqs.find(x => x.id === el.dataset.id); r.status = el.dataset.k; r.decided = now(); if (r.status === 'granted') r.days = +val(`rq-d-${r.id}`) || 7;
    notify(r.by, `${r.status === 'granted' ? `You can have the personnel file of ${r.name} for ${r.days} days.` : `Your request for the personnel file of ${r.name} was declined.`}`, meId(), personnelFile(r.pno)?.id || null);
    save(); render(); toast(r.status === 'granted' ? `Granted for ${r.days} days.` : 'Declined.'); },
  hrTransferOut: () => { const f = getFile(val('to-f')), to = val('to-to').trim(), ref = val('to-ref').trim(), err = $('#to-err');
    if (!f || !to || !ref) { err.textContent = 'Choose the file, the receiving ministry and the transfer letter reference.'; err.hidden = false; return; }
    S.hr.tout.unshift({ id: nid('t'), pno: f.pno, name: f.name.replace(/\s*\(P\/NO.*\)$/, ''), to, ref, checks: $$('input[name=to-c]:checked').map(x => x.value), at: now(), status: 'waiting' }); save(); render(); toast('Transfer added. Authorise it once the documents are complete.'); },
  hrAuthorise: el => { const t = S.hr.tout.find(x => x.id === el.dataset.id), miss = TR_CHECKS.filter(c => !t.checks.includes(c));
    if (miss.length) { modal(`${mHead('info', 'Documents missing', esc(t.name))}<div class="modal-b"><p style="margin:0">These are not marked as with the file: <b>${esc(miss.join(', '))}</b>. Authorise anyway?</p></div><div class="modal-f"><button class="btn btn-light" data-act="close">Not yet</button><button class="btn btn-primary" data-act="hrAuthoriseGo" data-id="${t.id}">${ic('check')} Authorise</button></div>`); return; }
    ACT.hrAuthoriseGo(el); },
  hrAuthoriseGo: el => { const t = S.hr.tout.find(x => x.id === el.dataset.id); t.status = 'authorised'; const f = personnelFile(t.pno); if (f) { f.state = 'Closed'; f.activity = 'Semi-active'; f.location = `Transferred to ${t.to}`; } save(); closeModal(); render(); toast(`Authorised. ${t.name}'s file is dispatched to ${t.to}.`); },
  hrTransferIn: () => { const p = val('ti-pno').trim(), name = val('ti-name').trim(), from = val('ti-from').trim(), err = $('#ti-err');
    if (!p || !name || !from) { err.textContent = 'Enter the P/NO, the name and where the file is coming from.'; err.hidden = false; return; }
    S.hr.tin.unshift({ id: nid('ti'), date: now().slice(0, 10), pno: p, name, from, ref: val('ti-ref').trim(), fwd: val('ti-fwd').trim(), cond: val('ti-cond'), checks: $$('input[name=ti-c]:checked').map(x => x.value), at: now(), status: 'registered' });
    if (!personnelFile(p)) hrMakeFile({ pno: p, name, cadre: '' });
    save(); render(); toast(`Registered. ${name}'s personnel file is now in the HR Registry.`); },
});
document.addEventListener('change', e => {
  const k = e.target.dataset.change;
  if (k === 'hrDigit') { const d = e.target.dataset.d; if (e.target.value) S.hr.digits[d] = e.target.value; else delete S.hr.digits[d]; save(); render(); toast(e.target.value ? `${e.target.value} now holds digit ${d}.` : `Digit ${d} has no holder.`); }
  if (k === 'hrSearch') { ui.hrq = e.target.value; render(); $('#hr-q')?.focus(); }
  if (k === 'hrPfPno') { const p = e.target.value.replace(/\D/g, ''); const h = $('#pf-digit'); if (h) h.textContent = p ? `Digit ${digitOf(p)} · holder: ${holderOf(p) || 'none yet'}` : 'The last digit decides the digit holder.'; }
});
