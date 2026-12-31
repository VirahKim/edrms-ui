/* ==========================================================================
   HR Digit Holder: looks after the personnel files whose P/NO ends in their digits.
   - File requests: once a file is requested, hand it to the Head of HR Records (who confirms she has it) or mark it missing.
   - Tracing: where each file is – room, cabinet and shelf – who has it now, and its history.
   ========================================================================== */
const isDigit = () => role() === 'digit';
const DIGIT_ROOMS = ['HR Registry – Room 12', 'Records Strongroom B', 'Basement Archive', 'Director HR office – Room 4', 'Head of HR Records office – Room 10'];
const myDigits = () => Object.entries(S.hr.digits).filter(([, n]) => n === me().name).map(([d]) => d).sort();
const myPfs = () => S.files.filter(f => f.personnel && f.state !== 'Disposed' && myDigits().includes(digitOf(f.pno)));
/* Who has the paper file right now (an open handover), otherwise it is in its room */
const pfHolder = f => S.handovers.filter(h => h.fileId === f.id && ['SENT', 'RECEIVED'].includes(h.status)).sort((a, b) => b.sent.localeCompare(a.sent))[0];
const pfWhere = f => { const h = pfHolder(f); if (f.missing) return ['Missing', 't-red', esc(f.missing.note || 'Not found where it should be')];
  if (h) return [h.status === 'SENT' ? 'On its way' : 'With an officer', h.status === 'SENT' ? 't-amber' : 't-blue', `${h.toKind === 'room' ? esc(h.room) : esc(person(h.to).name)}${h.status === 'SENT' ? ' – not confirmed yet' : ''}`];
  return ['In its room', 't-green', esc([f.room, f.cabinet, f.shelf].filter(Boolean).join(' · '))]; };
const digitReqs = () => S.hr.reqs.filter(r => myDigits().includes(digitOf(r.pno)));

function ensureDigit() {
  if (!S.hr) return;
  if (!S.digitSeed) {
    S.digitSeed = true;
    S.hr.digits[1] = 'Lucy Wairimu'; S.hr.digits[6] = 'Lucy Wairimu';
    if (!S.hr.staff.includes('Lucy Wairimu')) S.hr.staff.push('Lucy Wairimu');
    const mk = (id, name, pno, cadre, desig, d, color, docs) => ({ id, name: `${name} (P/NO ${pno})`, ref: `P/NO ${pno}`, pno, cadre, designation: desig, vol: '1', registry: 'hr', type: 'original', personnel: true,
      cover: { color, dept: 'Human Resource Management' }, createdBy: 'rachael', created: daysAgo(d), visibility: 'department', scopeDept: 'Directorate of Human Resource Management', confidentiality: 'Confidential',
      description: `Personnel file of ${name}, ${desig}.`, stage: 'registry', withUser: 'registry', sentBy: 'rachael', updated: daysAgo(1, 10), movements: [], docs, state: 'Open', activity: 'Current', cabinet: 'HR Cabinet 2', shelf: `Digit ${pno.slice(-1)}`, location: 'HR Registry' });
    const dd = (id, title, from, d, cat) => ({ id, folio: '1', title, kind: 'letter', mime: 'PDF', from, date: daysAgo(d, 10), edms: 'EDMS-0001-2026-' + id.replace(/\D/g, '').padStart(7, '0'), pages: 1, sizeKB: 180, minutes: [], stickies: [], signed: true, status: 'filed', hrCat: cat, confidentiality: 'Confidential', restricted: [], crossRefs: [], enclosures: [] });
    [mk('pf11', 'Brian Kioko Mutua', '21324543111', 'Health Records and Information Officer', 'Health Records and Information Officer II', 16, 'manila', [dd('dp11', 'Letter of First Appointment – Brian Kioko Mutua', 'Director, HRM&D', 16, 'Appointment')]),
     mk('pf12', 'Rose Awuor', '2007021146', 'Records Management Officer', 'Records Management Officer II', 400, 'blue', [dd('dp12', 'Promotion to Records Management Officer I – Rose Awuor', 'Director, HRM&D', 2, 'Promotion')])].forEach(f => { if (!S.files.some(x => x.id === f.id)) S.files.push(f); });
    S.files.filter(f => f.personnel).forEach(f => { f.room = f.room || (f.id === 'pf10' ? 'Basement Archive' : 'HR Registry – Room 12'); f.trace = f.trace || [{ at: f.created, by: 'rachael', room: f.room, cabinet: f.cabinet, shelf: f.shelf, note: 'Opened and shelved' }]; });
    S.hr.reqs.push({ id: 'pr4', pno: '2007021146', name: 'Rose Awuor', by: 'hrtrain', purpose: 'Check the file before the promotion letter is issued.', at: daysAgo(0, 9, 10), status: 'waiting' },
      { id: 'pr5', pno: '1123246', name: 'Samuel Kiptoo', by: 'hrest', purpose: 'Confirm the date of first appointment for the pension.', at: daysAgo(0, 11, 40), status: 'granted', days: 7, decided: daysAgo(0, 12) });
    /* a file the digit holder already handed to the Head of HR Records, waiting for her to confirm she has it */
    S.handovers.push({ id: 'h5', fileId: 'pf11', what: 'file', docId: null, toKind: 'officer', to: 'rachael', room: '', purpose: 'File request – letter of first appointment to be filed', status: 'SENT', sent: daysAgo(0, 8, 30), by: 'lucy', kind: 'request' });
    save();
  }
}

/* ---------- Side menu ---------- */
function digitSections(L) {
  const t = parseHash().q?.tab || 'requests', cur = parseHash().parts[0], open = digitReqs().filter(r => !r.dh).length, miss = myPfs().filter(f => f.missing).length, ack = S.handovers.filter(h => h.to === meId() && h.status === 'SENT').length;
  const A = (k, l, i, n) => { const on = cur === 'digit' && t === k; return `<a href="#/digit?tab=${k}" class="${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''}>${ic(i)} <span>${l}</span>${n ? `<span class="count">${n}</span>` : ''}</a>`; };
  return [['Overview', [L('dashboard', '#/', 'Overview', 'grid')]],
    ['My digits', [A('requests', 'In-tray', 'inboxIn', open), A('outtray', 'Out-tray', 'send', digitReqs().filter(r => r.dh === 'handed').length), A('tracing', 'Tracing', 'search'), A('files', 'My personnel files', 'folders'), A('missing', 'Missing files', 'info', miss)]],
    ['Physical files', [L('physical', '#/physical', 'Physical File Register', 'archive', ack)]]];
}

/* ---------- Overview ---------- */
function viewDigitHome(hero) {
  ensureDigit();
  const reqs = digitReqs().filter(r => !r.dh), pfs = myPfs(), miss = pfs.filter(f => f.missing), out = pfs.filter(f => pfHolder(f));
  const alert = reqs.length ? `<section class="pf-alert" role="region" aria-label="File requests"><h2>${plural(reqs.length, 'personnel file')} requested</h2>
    <p>Find each file, then hand it to the Head of HR Records – she confirms she has it – or mark it missing.</p>
    <ul class="pf-rows">${reqs.map(r => `<li class="pf-row"><span class="pf-row-t"><b>P/NO ${esc(r.pno)}</b> ${esc(r.name)} <span class="muted">– ${esc(person(r.by).title)}: “${esc(r.purpose)}”</span></span>
      <span class="row-btns"><button class="btn btn-primary btn-xs" data-act="dhHand" data-id="${r.id}">${ic('send')} Handed to Head of HR</button><button class="btn btn-light btn-xs" data-act="dhMissing" data-id="${r.id}">${ic('info')} Missing</button></span></li>`).join('')}</ul></section>` : '';
  const tiles = [tile('inboxIn', 'In-tray', `${plural(reqs.length, 'request')} waiting`, '#/digit?tab=requests', reqs.length || ''), tile('send', 'Out-tray', 'Files you released', '#/digit?tab=outtray'),
    tile('search', 'Tracing', 'Which room each file is in', '#/digit?tab=tracing'),
    tile('folders', 'My personnel files', `${plural(pfs.length, 'file')} · digits ${myDigits().join(', ') || '—'}`, '#/digit?tab=files'),
    tile('archive', 'Out with officers', plural(out.length, 'file'), '#/digit?tab=tracing'),
    tile('info', 'Missing files', plural(miss.length, 'file'), '#/digit?tab=missing', miss.length || ''),
    tile('swap', 'Physical File Register', 'Hand over and confirm receipt', '#/physical')];
  return pageHead({ hero }) + physAckStrip() + `<div class="dash-stack sys-home"><div class="tiles-wrap">${alert}<div class="tiles-h"><h2>Quick actions</h2><button type="button" class="btn btn-glass btn-sm" data-act="viewAllScreens">${ic('gridView')} View all</button></div><section class="tiles" aria-label="Digit holder tasks">${tiles.join('')}</section></div></div>`;
}

/* ---------- Pages ---------- */
function viewDigit(q) {
  if (!isDigit()) return viewDashboard();
  ensureDigit();
  const tab = ['requests', 'outtray', 'tracing', 'files', 'missing'].includes(q.tab) ? q.tab : 'requests';
  const T = { requests: ['In-tray', `Requests for personnel files in your digits (${myDigits().join(', ')}). For each: Released, Not released (say why) or Not found. The officer who asked is told.`],
    outtray: ['Out-tray', 'Files you have released. When the officer is done, the file comes back through the Head of HR Records – acknowledge it here, then it goes back to the Registry shelf.'],
    tracing: ['Tracing', 'Where each of your personnel files is: the room, cabinet and shelf, who has it now, and every move.'],
    files: ['My personnel files', `The personnel files whose P/NO ends in ${myDigits().join(' or ')}.`], missing: ['Missing files', 'Files that could not be found. Mark one found when it turns up.'] };
  let body = '';
  if (tab === 'requests') {
    const all = digitReqs().sort((a, b) => (a.dh ? 1 : 0) - (b.dh ? 1 : 0) || b.at.localeCompare(a.at));
    const st = r => r.dh === 'returned' ? ['Back on the shelf', 't-grey'] : r.dh === 'notreleased' ? ['Not released', 't-amber'] : r.dh === 'handed' ? (() => { const h = S.handovers.find(x => x.id === r.ho); return h && h.status !== 'SENT' ? ['Head of HR has it', 't-green'] : ['Handed – waiting for her to confirm', 't-amber']; })() : r.dh === 'missing' ? ['Not found', 't-red'] : ['To find', 't-blue'];
    body = digitTabs(tab) + simpleTable(['Personnel file', 'Asked by', 'Purpose', 'Asked', 'Status', ''], all.filter(r => !r.dh || r.dh === 'missing' || r.dh === 'notreleased').map(r => { const f = personnelFile(r.pno), [s, tone] = st(r);
      return `<tr><td><b>${esc(r.name)}</b><small class="sub mono">P/NO ${esc(r.pno)} · digit ${digitOf(r.pno)}</small>${f ? `<small class="sub">${esc(f.room || '')}${f.cabinet ? ' · ' + esc(f.cabinet) : ''}${f.shelf ? ' · ' + esc(f.shelf) : ''}</small>` : '<small class="sub">No personnel file yet</small>'}</td>
        <td>${esc(person(r.by).title)}</td><td>${esc(r.purpose)}</td><td data-d="${r.at}">${fmtDT(r.at)}</td><td data-v="${s}"><span class="chip ${tone}">${s}</span>${r.dhNote ? `<small class="sub">${esc(r.dhNote)}</small>` : ''}</td>
        <td>${r.dh ? '' : `<div class="row-btns"><button class="btn btn-primary btn-xs" data-act="dhHand" data-id="${r.id}" ${f ? '' : 'disabled'}>${ic('send')} Released</button><button class="btn btn-light btn-xs" data-act="dhNotRel" data-id="${r.id}" ${f ? '' : 'disabled'}>${ic('lock')} Not released…</button><button class="btn btn-light btn-xs" data-act="dhMissing" data-id="${r.id}">${ic('info')} Not found</button></div>`}</td></tr>`; }),
      'Your In-tray is empty.', { key: 'dhreqs', search: 'Search – name, P/NO or purpose', facets: [[4, 'Status']] });
  } else if (tab === 'outtray') {
    const out = digitReqs().filter(r => r.dh === 'handed' || r.dh === 'returned').sort((a, b) => (b.dhAt || '').localeCompare(a.dhAt || ''));
    body = digitTabs(tab) + simpleTable(['Personnel file', 'Released to', 'Purpose', 'Released', 'Now', ''], out.map(r => { const h = S.handovers.find(x => x.id === r.ho), back = r.dh === 'returned';
      const now_ = back ? ['Back on the shelf', 't-grey'] : !h || h.status === 'SENT' ? ['On its way to the Head of HR', 't-amber'] : r.backAt ? ['Returned – acknowledge', 't-blue'] : ['With the officer', 't-green'];
      return `<tr><td><b>${esc(r.name)}</b><small class="sub mono">P/NO ${esc(r.pno)} · digit ${digitOf(r.pno)}</small></td><td>${esc(person('rachael').title)}<small class="sub">for ${esc(person(r.by).title)}</small></td><td>${esc(r.purpose)}</td><td data-d="${r.dhAt || ''}">${r.dhAt ? fmtDT(r.dhAt) : '—'}</td>
        <td data-v="${now_[0]}"><span class="chip ${now_[1]}">${now_[0]}</span>${back ? `<small class="sub">Acknowledged ${fmtDT(r.ackAt)}</small>` : ''}</td>
        <td>${back ? '' : `<button class="btn btn-${r.backAt ? 'primary' : 'light'} btn-xs" data-act="dhAck" data-id="${r.id}" ${h && h.status !== 'SENT' ? '' : 'disabled'}>${ic('check')} File is back – acknowledge</button>`}</td></tr>`; }),
      'No files are out.', { key: 'dhout', search: 'Search – name or P/NO', facets: [[4, 'Now']] });
  } else if (tab === 'tracing' || tab === 'files' || tab === 'missing') {
    const list = tab === 'missing' ? myPfs().filter(f => f.missing) : myPfs();
    body = simpleTable(['Personnel file', 'Digit', tab === 'files' ? 'Job cadre' : 'Room', 'Cabinet · shelf', 'Now', 'Last moved', ''], list.map(f => { const [w, tone, sub] = pfWhere(f), last = (f.trace || []).slice(-1)[0];
      return `<tr><td><b>${esc(f.name.replace(/ \(P\/NO.*$/, ''))}</b><small class="sub mono">P/NO ${esc(f.pno)}</small></td><td>${digitOf(f.pno)}</td><td>${esc(tab === 'files' ? f.cadre || '—' : f.room || '—')}</td><td>${esc([f.cabinet, f.shelf].filter(Boolean).join(' · ') || '—')}</td>
        <td data-v="${w}"><span class="chip ${tone}">${w}</span><small class="sub">${sub}</small></td><td data-d="${last?.at || ''}">${last ? fmtDT(last.at) : '—'}</td>
        <td><div class="row-btns">${f.missing ? `<button class="btn btn-primary btn-xs" data-act="dhFound" data-id="${f.id}">${ic('check')} Found it</button>` : `<button class="btn btn-light btn-xs" data-act="dhMove" data-id="${f.id}">${ic('pin')} Update location</button>`}<button class="btn btn-light btn-xs" data-act="dhTrace" data-id="${f.id}">${ic('clock')} History</button></div></td></tr>`; }),
      tab === 'missing' ? 'No missing files.' : 'No personnel files in your digits.', { key: 'dh' + tab, search: 'Trace a file – name or P/NO', facets: [[2, tab === 'files' ? 'Job cadre' : 'Room'], [4, 'Now']] });
  }
  const dl = S.digitDeleg && S.digitDeleg[meId()];
  return pageHead({ crumbs: [['My digits', '#/digit?tab=requests'], [T[tab][0]]], title: T[tab][0], sub: T[tab][1], right: `<button class="btn btn-white" data-act="dhDelegate">${ic('users')} ${dl ? 'Delegation on' : 'Delegate my digits'}</button><a class="btn btn-white" href="#/physical">${ic('archive')} Physical File Register</a>` })
    + (dl ? `<div class="instruction dh-deleg">${ic('users')}<div><b>${esc(dl.to)}</b> is holding your digits (${myDigits().join(', ')}) until ${fmtDay(dl.until)}. Requests for your digits go to them too. <button class="btn btn-light btn-xs" data-act="dhDelegEnd">End delegation</button></div></div>` : '')
    + `<section class="panel glass">${body}</section>`;
}

const digitTabs = tab => `<div class="ct-seg dh-trays" role="tablist" aria-label="Trays">${[['requests', 'In-tray', digitReqs().filter(r => !r.dh).length], ['outtray', 'Out-tray', digitReqs().filter(r => r.dh === 'handed').length]].map(([k, l, n]) => `<a role="tab" href="#/digit?tab=${k}" class="${tab === k ? 'on' : ''}" aria-selected="${tab === k}">${l} <span class="n">${n}</span></a>`).join('')}</div>`;
/* Strip on every Overview: physical files handed to me that I still have to confirm */
function physAckStrip() {
  const list = (S.handovers || []).filter(h => h.to === meId() && h.status === 'SENT');
  if (!list.length) return '';
  return `<section class="pf-alert phys-ack" role="region" aria-label="Physical files to confirm"><h2>${plural(list.length, 'physical file')} handed to you – confirm you have ${list.length === 1 ? 'it' : 'them'}</h2>
    <p>The file stays on the Physical File Register as “on its way” until you confirm.</p>
    <ul class="pf-rows">${list.map(h => { const f = getFile(h.fileId); return `<li class="pf-row"><span class="pf-row-t"><b>${esc(f.name)}</b> <span class="muted">– from ${esc(person(h.by).fullName || person(h.by).name)}, ${ago(h.sent)}${h.purpose ? ` · ${esc(h.purpose)}` : ''}</span></span>
      <span class="row-btns"><button class="btn btn-primary btn-xs" data-act="hoReceive" data-id="${h.id}">${ic('check')} I have it</button><button class="btn btn-light btn-xs" data-act="hoNotHere" data-id="${h.id}">${ic('x')} I don't have it</button></span></li>`; }).join('')}</ul></section>`;
}

Object.assign(ACT, {
  dhHand: el => { const r = S.hr.reqs.find(x => x.id === el.dataset.id), f = personnelFile(r.pno); if (!f) return;
    const h = { id: nid('h'), fileId: f.id, what: 'file', docId: null, toKind: 'officer', to: 'rachael', room: '', purpose: `File request – ${r.purpose}`, status: 'SENT', sent: now(), by: meId(), kind: 'request' };
    S.handovers.push(h); r.dh = 'handed'; r.ho = h.id; r.dhAt = now(); f.missing = null;
    (f.trace = f.trace || []).push({ at: now(), by: meId(), room: 'Head of HR Records office – Room 10', cabinet: '', shelf: '', note: `Handed to ${person('rachael').name} for a file request` });
    notify(r.by, `The digit holder released the personnel file of ${r.name}. It is on its way to the Head of HR Records.`, meId(), f.id);
    save(); render(); toast(`${f.name} released to ${person('rachael').name}. She confirms when she has it.`); },
  dhMissing: el => { const r = S.hr.reqs.find(x => x.id === el.dataset.id), f = personnelFile(r.pno);
    modal(`${mHead('info', 'The file was not found', `${esc(r.name)} · P/NO ${esc(r.pno)}`)}<div class="modal-b">
      <p class="muted" style="margin-top:0">${f ? `It should be in <b>${esc([f.room, f.cabinet, f.shelf].filter(Boolean).join(' · '))}</b>.` : 'There is no personnel file for this P/NO yet.'} The Head of HR Records is told it is missing.</p>
      <div class="field"><label for="dm-note">Where did you look, and where was it last seen? <span class="req">*</span></label><textarea class="textarea" id="dm-note" placeholder="e.g. Not on shelf Digit 6. Last booked out to the Pensions office in March."></textarea></div><p class="form-err" id="dm-err" role="alert" hidden></p></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="dhMissingOk" data-id="${r.id}">${ic('info')} Mark missing</button></div>`, '', '#dm-note'); },
  dhMissingOk: el => { const note = val('dm-note').trim(); if (!note) { const e = $('#dm-err'); e.textContent = 'Say where you looked.'; e.hidden = false; return; }
    const r = S.hr.reqs.find(x => x.id === el.dataset.id), f = personnelFile(r.pno); r.dh = 'missing'; r.dhNote = note; r.dhAt = now();
    if (f) { f.missing = { at: now(), by: meId(), note }; (f.trace = f.trace || []).push({ at: now(), by: meId(), room: f.room, cabinet: f.cabinet, shelf: f.shelf, note: `Marked missing: ${note}` }); }
    notify(r.by, `The personnel file of ${r.name} was not found by the digit holder: ${note}`, meId(), f?.id || null); notify('rachael', `Not found: the personnel file of ${r.name} (P/NO ${r.pno}).`, meId(), f?.id || null);
    save(); closeModal(); render(); toast(`${r.name}'s file is marked not found. The officer and the Head of HR Records are told.`); },
  dhFound: el => { const f = getFile(el.dataset.id); f.missing = null; (f.trace = f.trace || []).push({ at: now(), by: meId(), room: f.room, cabinet: f.cabinet, shelf: f.shelf, note: 'Found' });
    S.hr.reqs.filter(r => r.pno === f.pno && r.dh === 'missing').forEach(r => { r.dh = null; r.dhNote = ''; });
    save(); render(); toast(`${f.name} is found. Any request for it is back in your list.`); },
  dhMove: el => { const f = getFile(el.dataset.id);
    modal(`${mHead('pin', 'Update the file location', esc(f.name))}<div class="modal-b">
      <div class="field"><label for="dl-room">Room <span class="req">*</span></label><select class="select" id="dl-room">${DIGIT_ROOMS.map(r => `<option ${r === f.room ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
      <div class="two"><div class="field"><label for="dl-cab">Cabinet</label><input class="input" id="dl-cab" value="${esc(f.cabinet || '')}"></div><div class="field"><label for="dl-shelf">Shelf</label><input class="input" id="dl-shelf" value="${esc(f.shelf || '')}"></div></div>
      <div class="field"><label for="dl-note">Note <span class="muted" style="font-weight:500">(optional)</span></label><input class="input" id="dl-note" placeholder="e.g. Moved during the annual census"></div></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="dhMoveOk" data-id="${f.id}">${ic('check')} Save location</button></div>`, '', '#dl-room'); },
  dhMoveOk: el => { const f = getFile(el.dataset.id); f.room = val('dl-room'); f.cabinet = val('dl-cab').trim(); f.shelf = val('dl-shelf').trim();
    (f.trace = f.trace || []).push({ at: now(), by: meId(), room: f.room, cabinet: f.cabinet, shelf: f.shelf, note: val('dl-note').trim() || 'Location updated' });
    save(); closeModal(); render(); toast(`${f.name} is now in ${f.room}.`); },
  dhTrace: el => { const f = getFile(el.dataset.id);
    const ev = [...(f.trace || []).map(t => ({ at: t.at, t: t.note, s: [t.room, t.cabinet, t.shelf].filter(Boolean).join(' · '), by: t.by })),
      ...S.handovers.filter(h => h.fileId === f.id).flatMap(h => [{ at: h.sent, t: `Handed to ${h.toKind === 'room' ? h.room : person(h.to).name}`, s: h.purpose, by: h.by }, ...(h.received ? [{ at: h.received, t: `${h.toKind === 'room' ? h.room : person(h.to).name} confirmed they have it`, s: '', by: h.to }] : []), ...(h.returned ? [{ at: h.returned, t: 'Returned to records', s: '', by: h.to }] : [])])]
      .sort((a, b) => b.at.localeCompare(a.at));
    const [w, tone, sub] = pfWhere(f);
    modal(`${mHead('clock', 'Trace this file', esc(f.name))}<div class="modal-b"><p style="margin-top:0"><span class="chip ${tone}">${w}</span> ${sub}</p>
      <ol class="trace">${ev.map(e => `<li><b>${esc(e.t)}</b>${e.s ? `<small>${esc(e.s)}</small>` : ''}<small class="muted">${fmtDT(e.at)}${e.by ? ' · ' + esc(person(e.by).name) : ''}</small></li>`).join('')}</ol></div>
      <div class="modal-f"><button class="btn btn-primary" data-act="close">Close</button></div>`); },
  hoNotHere: el => { const h = S.handovers.find(x => x.id === el.dataset.id); h.status = 'DISPUTED'; h.disputed = now(); save(); render(); toast(`${person(h.by).fullName || person(h.by).name} is told you don't have the file.`); },
});
if (typeof LIVE_ROUTES === 'object') LIVE_ROUTES.digit = viewDigit;
ensureDigit();   /* run once digit.js has loaded (the timer in hr.js can fire before this file arrives) */
