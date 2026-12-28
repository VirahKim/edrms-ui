/* =========================================================================
   EDRMS task progress tracker – the "To do" items from the client's sheet.
   Loaded last: it adds to the actions and views the other files define.
   Registry & correspondence · HR & digit holders · SAGA portal · Visibility
   ========================================================================= */

/* ---------- Tooltips: black background, shown on hover and keyboard focus ---------- */
(function blackTips() {
  let tip = null, cur = null, tm = null;
  const hide = () => { clearTimeout(tm); if (cur && cur.dataset.tip != null) { cur.setAttribute('title', cur.dataset.tip); delete cur.dataset.tip; } cur = null; tip?.classList.remove('on'); };
  const show = el => {
    const t = el.getAttribute('title'); if (!t || !t.trim()) return;
    hide(); cur = el; el.dataset.tip = t; el.removeAttribute('title');   /* keeps the browser's own tooltip from showing as well */
    tm = setTimeout(() => {
      if (cur !== el || !document.body.contains(el)) return;
      if (!tip) { tip = document.createElement('div'); tip.className = 'qb-tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); }
      tip.textContent = t; tip.classList.add('on');
      const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      let x = r.left + r.width / 2 - w / 2, y = r.top - h - 8;
      if (y < 6) y = r.bottom + 8;
      x = Math.max(6, Math.min(innerWidth - w - 6, x));
      tip.style.left = x + 'px'; tip.style.top = y + 'px';
    }, 350);
  };
  const pick = e => e.target instanceof Element ? e.target.closest('[title]:not(svg):not(svg *):not(iframe)') : null;
  document.addEventListener('mouseover', e => { const el = pick(e); if (el && el !== cur) show(el); else if (!el && cur && !cur.contains(e.target)) hide(); });
  document.addEventListener('focusin', e => { const el = pick(e); if (el) show(el); });
  document.addEventListener('focusout', hide);
  document.addEventListener('mousedown', hide, true);
  addEventListener('scroll', hide, true);
})();

/* ---------- Working days and the Service Charter (SOP): 10 working days with an Action Officer ---------- */
const SOP_DAYS = 10;
function workDays(from, to = new Date()) {
  let d = new Date(from), n = 0; d.setHours(0, 0, 0, 0); const end = new Date(to); end.setHours(0, 0, 0, 0);
  while (d < end) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w !== 0 && w !== 6) n++; }
  return n;
}
const heldSince = f => { const m = [...(f.movements || [])].reverse().find(x => x.to === f.withUser); return m ? m.date : f.updated; };
const supervisorOf = f => { const p = PEOPLE[f.withUser]; return f.sentBy && PEOPLE[f.sentBy]?.role === 'marking' ? f.sentBy : p && p.registry === 'hr' ? 'dhr' : 'vera'; };
/* Files that have stayed with an Action Officer longer than the Service Charter allows */
function sopOverdue(who) {
  return S.files.filter(f => !f.draft && ['action', 'delegated'].includes(f.stage) && f.withUser && PEOPLE[f.withUser]?.role === 'action' && (!who || f.withUser === who))
    .map(f => ({ f, since: heldSince(f), days: workDays(heldSince(f)) })).filter(x => x.days > SOP_DAYS).sort((a, b) => b.days - a.days);
}
/* Demo: two files have been with Action Officers past the Service Charter */
(function sopSeed() {
  if (!S || S.sopSeed) return;
  const old = new Date(Date.now() - 19 * 864e5).toISOString();
  S.files.filter(f => !f.draft && !f.bulk && ['action', 'delegated'].includes(f.stage) && f.withUser && f.withUser !== 'virah' && PEOPLE[f.withUser]?.role === 'action').slice(0, 2)
    .forEach(f => { const m = [...f.movements].reverse().find(x => x.to === f.withUser); if (m) m.date = old; else f.movements.push({ date: old, from: 'registry', to: f.withUser }); });
  S.sopSeed = 1; save();
})();

/* Demo: some old Main Registry files are closed or Non-Current, so Due for disposal has work in it */
(function dispSeed() {
  if (!S || S.dispSeed) return;
  S.files.filter(f => f.bulk && !f.draft && f.registry === 'main' && f.state === 'Open').slice(40, 47).forEach((f, i) => {
    if (i < 5) { f.state = 'Closed'; f.activity = i < 3 ? 'Non-Current' : 'Semi-Current'; f.closedAt = new Date(Date.now() - (30 + i * 140) * 864e5).toISOString(); f.closeReason = 'Subject matter concluded'; f.box = `CB-${String(12 + i).padStart(3, '0')}`; if (i === 2) f.legalHold = true; }
    else { f.activity = 'Non-Current'; f.updated = new Date(Date.now() - (400 + i * 30) * 864e5).toISOString(); } });
  S.dispSeed = 1; save();
})();

/* ---------- Unique reference numbers ---------- */
function corrNo(c) {
  if (!c.no) { S.corrSeq = (S.corrSeq || 0) + 1; c.no = `CR/26/${String(S.corrSeq).padStart(4, '0')}`; setTimeout(save, 0); }
  return c.no;
}
(function numberCorr() { (S.corr || []).slice().reverse().forEach(corrNo); })();

/* ---------- Reminders: unfiled mail, pending circulation, the Service Charter ---------- */
const lettersMoved = l => (l.movements || []).slice(-1)[0]?.date || l.received;
const _remItems = reminderItems;
reminderItems = function () {
  const items = _remItems(), r = role(), day = 864e5;
  if (r === 'registry') {
    const hr = me().registry === 'hr', mine = l => (hr ? l.registry === 'hr' : l.registry !== 'hr');
    const unfiled = (S.letters || []).filter(l => mine(l) && l.stage === 'marked' && Date.now() - new Date(lettersMoved(l)) > 2 * day);
    const pend = (S.letters || []).filter(l => mine(l) && l.stage === 'registry' && Date.now() - new Date(l.received) > day);
    if (unfiled.length) items.unshift({ tone: 'late', icon: 'folder', head: `${plural(unfiled.length, 'marked letter')} not filed yet`, text: `Marked more than 2 days ago: ${unfiled.slice(0, 2).map(l => l.title).join('; ')}${unfiled.length > 2 ? '…' : ''}. File ${unfiled.length === 1 ? 'it' : 'them'} so the officer can act.`, href: '#/correspondence' });
    if (pend.length) items.unshift({ tone: 'due', icon: 'mail', head: `${plural(pend.length, 'letter')} pending circulation`, text: 'Received more than a day ago and not yet sent for marking.', href: '#/correspondence' });
    const late = sopOverdue();
    if (late.length) items.unshift({ tone: 'late', icon: 'clock', head: `${plural(late.length, 'file')} past the Service Charter`, text: `With an Action Officer more than ${SOP_DAYS} working days. Send a reminder; after 3 it goes to the supervisor.`, href: '#/movements' });
  }
  if (r === 'action') sopOverdue(meId()).forEach(({ f, days }) => items.unshift({ tone: 'late', icon: 'alert', head: `Service Charter: ${days} working days`, text: `${f.name} has been with you longer than ${SOP_DAYS} working days. Act on it or return it to the Registry.`, href: `#/file/${f.id}` }));
  return items;
};

/* ---------- Out of office: a stand-in gets your work, your section head is told ---------- */
const ooo = id => (S.ooo || {})[id];
const oooOn = id => { const o = ooo(id); if (!o || !o.on) return false; const t = new Date().toISOString().slice(0, 10); return (!o.from || o.from <= t) && (!o.to || o.to >= t); };
const sectionHead = id => { const p = PEOPLE[id]; if (!p) return null; return p.role === 'action' ? (p.registry === 'hr' ? 'dhr' : 'vera') : p.role === 'registry' ? (p.registry === 'hr' ? 'dhr' : 'vera') : 'cs'; };
const _notify = notify;
notify = function (to, text, from, fileId) {
  _notify(to, text, from, fileId);
  if (PEOPLE[to] && oooOn(to) && ooo(to).standIn && ooo(to).standIn !== to) _notify(ooo(to).standIn, `Standing in for ${person(to).fullName || person(to).name}: ${text}`, from, fileId);
};
function oooTab(head) {
  const o = ooo(meId()) || {}, opts = Object.values(PEOPLE).filter(p => p.id !== meId() && p.role === me().role && p.role !== 'admin').sort(byDesig);
  const sec = role() === 'marking' && meId() !== 'sec';
  return head('calendar', 'Out of office') + `<p class="set-note">When you are away, a stand-in gets a copy of everything sent to you, and your section head is told. Nothing waits for you to come back.</p>
    <section class="set-panel glass ooo">
      <label class="switch-row"><input type="checkbox" class="sr" id="ooo-on" ${o.on ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><b>I am out of office</b></label>
      <div class="two"><div class="field"><label for="ooo-from">From</label><input class="input" type="date" id="ooo-from" value="${esc(o.from || new Date().toISOString().slice(0, 10))}"></div><div class="field"><label for="ooo-to">Back on</label><input class="input" type="date" id="ooo-to" value="${esc(o.to || '')}"></div></div>
      <div class="field"><label for="ooo-stand">Stand-in <span class="req">*</span></label><select class="select" id="ooo-stand"><option value="">Choose who covers for you…</option>${opts.map(p => `<option value="${p.id}" ${o.standIn === p.id ? 'selected' : ''}>${esc(p.name)} – ${esc(p.title)}</option>`).join('')}</select><span class="hint">They are told, and get your notifications while you are away.</span></div>
      <div class="field"><label for="ooo-msg">Message to people who send you work</label><textarea class="textarea" id="ooo-msg" rows="2" placeholder="e.g. On leave until 12 January. Mr Otieno is standing in.">${esc(o.msg || '')}</textarea></div>
      <p class="hint">${ic('info')} Your section head, ${esc(person(sectionHead(meId())).fullName || person(sectionHead(meId())).name)}, is notified when you save.</p>
      <p class="form-err" id="ooo-err" role="alert" hidden></p>
      <div class="row-btns"><button class="btn btn-primary" data-act="oooSave">${ic('check')} Save</button></div>
    </section>
    ${sec ? `<section class="set-panel glass ooo"><h3 style="margin-top:0">${ic('users')} The Secretary</h3><p class="set-note">The Secretary cannot act on letters or files. You can let the Secretary type comments or place your stamp for you.</p>
      <label class="switch-row"><input type="checkbox" class="sr" data-change="secFor" ${(S.secFor || {})[meId()] ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><b>Let the Secretary type and stamp for me</b></label></section>` : ''}`;
}

/* ---------- Bulk ingestion of existing files, then file opening needs approval ---------- */
function ingestModal() {
  const done = !!S.captureDone;
  modal(`${mHead('layers', 'Import existing files', done ? 'All existing files are captured' : 'Capture the paper files the Registry already has')}
    <div class="modal-b">${done ? `<div class="instruction">${ic('lock')}<div>All existing files were captured on ${fmtDay(S.captureDone)}. From now on a new file needs a <b>file opening request</b> approved by the ${DIRECTOR_RECORDS}.</div></div>` : `
      <p class="muted" style="margin-top:0">One file per line: <b>reference, subject, location</b>. Each opens straight away, without an opening request. When everything is captured, switch on <b>All existing files are captured</b>; after that every new file goes through approval.</p>
      <div class="field"><label for="ig-csv">Files</label><textarea class="textarea mono" id="ig-csv" rows="6" placeholder="SDMS/ADM/1/12, Office Equipment Maintenance, Room 4 · Cabinet B\nSDMS/FIN/3/7, Imprest Warrants 2019, Records centre · Box 22"></textarea></div>
      <label class="btn btn-light btn-sm" style="width:max-content">${ic('upload')} Choose a CSV file<input type="file" class="sr" accept=".csv,.txt" data-change="igFile"></label>
      <p class="form-err" id="ig-err" role="alert" hidden></p>`}
      <label class="switch-row" style="margin-top:14px"><input type="checkbox" class="sr" data-change="igDone" ${done ? 'checked' : ''}><span class="sw" aria-hidden="true"></span><span><b>All existing files are captured</b><small class="sub">New files then need the ${DIRECTOR_RECORDS}'s approval.</small></span></label></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Close</button>${done ? '' : `<button class="btn btn-primary" data-act="igGo">${ic('layers')} Import</button>`}</div>`, '', '#ig-csv');
}

/* ---------- SAGA portal, as a SAGA sees it ---------- */
const SAGA_TYPES = ['Letter', 'Memo', 'Report', 'Invitation', 'Quotation', 'Circular', 'Plan', 'Other'];
const SAGA_TPL = [['Cover letter', 'Letter', 'Submission of documents to the Ministry'], ['Quarterly report', 'Report', 'Quarterly Service Delivery Report'], ['Request for a meeting', 'Letter', 'Request for a Consultative Meeting'], ['Invitation', 'Invitation', 'Invitation to a stakeholders forum']];
function sagaOrgItems() { const org = ui.saga?.org || 'Mwangaza Teaching and Referral Hospital'; return S.outside.items.filter(x => x.org === org); }
function sagaPortalHTML() {
  const U = ui.saga = ui.saga || { tab: 'send', org: 'Mwangaza Teaching and Referral Hospital', sel: [] }, its = sagaOrgItems(), first = its[0] || {};
  const nts = its.filter(x => ['registered', 'acted', 'sent', 'returned', 'received'].includes(x.status)).map(x => ({ x, msg: x.status === 'sent' ? `The Ministry replied to “${x.subject}”. Download the acted document.` : x.status === 'returned' ? `“${x.subject}” was returned: ${x.returnNote || ''}` : x.status === 'acted' ? `“${x.subject}” has been acted on. The reply is on its way.` : `The Registry received “${x.subject}” (${x.ref}).` }));
  const tab = (k, l, n) => `<a role="tab" href="#" class="${U.tab === k ? 'on' : ''}" aria-selected="${U.tab === k}" data-act="sagaTab" data-k="${k}">${l}${n ? ` <span class="n">${n}</span>` : ''}</a>`;
  let body = '';
  if (U.tab === 'send') body = `<div class="saga-form">
      <div class="two"><div class="field"><label for="sg-org">Organisation <span class="req">*</span></label><input class="input" id="sg-org" value="${esc(U.org)}"></div><div class="field"><label for="sg-type">Document type <span class="req">*</span></label><select class="select" id="sg-type">${SAGA_TYPES.map(t => `<option ${U.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div></div>
      <div class="field"><label for="sg-title">Document title <span class="req">*</span></label><input class="input" id="sg-title" value="${esc(U.title || '')}" placeholder="e.g. Quarterly Service Delivery Report"></div>
      <fieldset class="saga-contact"><legend>Contact person</legend><div class="three"><div class="field"><label for="sg-person">Name <span class="req">*</span></label><input class="input" id="sg-person" value="${esc(first.person || '')}"></div><div class="field"><label for="sg-phone">Phone</label><input class="input" id="sg-phone" value="${esc(first.phone || '0722 000 000')}"></div><div class="field"><label for="sg-email">Email <span class="req">*</span></label><input class="input" id="sg-email" value="${esc(first.email || '')}"></div></div></fieldset>
      <div class="field"><label for="sg-file">Document <span class="req">*</span></label><input class="input" type="file" id="sg-file" accept=".pdf,.doc,.docx"></div>
      <div class="field"><label for="sg-note">Message</label><textarea class="textarea" id="sg-note" rows="2">${esc(U.note || '')}</textarea></div>
      <p class="form-err" id="sg-err" role="alert" hidden></p>
      <div class="row-btns"><button class="btn btn-primary" data-act="sagaSend">${ic('send')} Send to Registry</button></div></div>`;
  if (U.tab === 'mine') { const all = its.length && its.every(x => U.sel.includes(x.id));
    body = `<div class="saga-bar"><label class="check"><input type="checkbox" data-change="sagaAll" ${all ? 'checked' : ''}> <span>${all ? 'Unselect all' : 'Select all'}</span></label><span class="muted">${U.sel.length} selected</span><button class="btn btn-light btn-sm" data-act="sagaDlSel" ${U.sel.length ? '' : 'disabled'}>${ic('download')} Download selected</button></div>
      ${simpleTable(['', 'Ref.', 'Document title', 'Document type', 'Status', ''], its.map(x => `<tr class="${U.hi === x.id ? 'row-hi' : ''}"><td><input type="checkbox" data-change="sagaSel" data-id="${x.id}" ${U.sel.includes(x.id) ? 'checked' : ''} aria-label="Select ${esc(x.subject)}"></td><td class="mono">${esc(x.ref)}<small class="sub">${fmtDT(x.at)}</small></td><td><b>${esc(x.subject)}</b></td><td>${esc(extType(x))}</td>
        <td><span class="chip ${EXT_STATUS[x.status][1]}">${x.status === 'new' ? 'Sent – waiting' : EXT_STATUS[x.status][0]}</span>${x.returnNote ? `<small class="sub">${esc(x.returnNote)}</small>` : ''}</td>
        <td>${['acted', 'sent'].includes(x.status) ? `<button class="btn btn-primary btn-xs" data-act="sagaDl" data-id="${x.id}">${ic('download')} Acted document</button>` : `<button class="btn btn-light btn-xs" data-act="sagaDl" data-id="${x.id}" data-own="1">${ic('download')} My copy</button>`}</td></tr>`), 'Nothing sent yet.')}`; }
  if (U.tab === 'tpl') body = `<p class="muted" style="margin-top:0">Start from a Ministry template, so the Registry can register it quickly.</p><div class="saga-tpls">${SAGA_TPL.map(([n, t, title], i) => `<div class="card saga-tpl"><span class="w-ic">${ic('fileEdit')}</span><div><b>${esc(n)}</b><small>${esc(t)}</small></div><div class="row-btns"><button class="btn btn-primary btn-xs" data-act="sagaUse" data-i="${i}">${ic('pen')} Use</button><button class="btn btn-light btn-xs" data-act="sagaTplDl" data-i="${i}">${ic('download')} Download</button></div></div>`).join('')}</div>`;
  if (U.tab === 'notes') body = nts.length ? `<ul class="saga-notes">${nts.map(({ x, msg }) => `<li><span class="w-ic">${ic('bell')}</span><p>${esc(msg)}<small>${fmtDT(x.sentBack?.at || x.actedAt || x.stamped || x.at)}</small></p><button class="btn btn-light btn-xs" data-act="sagaView" data-id="${x.id}">${ic('eye')} View</button></li>`).join('')}</ul>` : '<p class="muted">No notifications.</p>';
  return `${mHead('globe', 'SAGA portal', `What ${esc(U.org)} sees at the submission link`)}
    <div class="modal-b saga"><div class="ct-seg" role="tablist" aria-label="SAGA portal">${tab('send', 'Send a document')}${tab('mine', 'My submissions', its.length)}${tab('tpl', 'Templates')}${tab('notes', 'Notifications', nts.length)}</div>${body}</div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Close</button></div>`;
}
const sagaRender = () => { const m = $('#overlay .modal'); if (m) m.innerHTML = sagaPortalHTML(); else modal(sagaPortalHTML(), 'wide'); };
function dlText(name, text) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

/* ---------- Actions ---------- */
const _accessDecide = ACT.accessDecide, _letterSendConfirm = ACT.letterSendConfirm, _letterFile = ACT.letterFile, _confirmSticky = ACT.confirmSticky, _letterMark = ACT.letterMark;
Object.assign(ACT, {
  /* Declining access needs a comment the officer can read */
  accessDecide: el => {
    const id = el.dataset.id, v = el.dataset.v, a = S.access.find(x => x.id === id); if (!a) return;
    if (v !== 'declined') return _accessDecide(el);
    const why = el.dataset.note || '';
    if (!why) { const f = getFile(a.fileId) || {};
      modal(`${mHead('x', 'Decline the request', esc(f.name || 'File'))}<div class="modal-b"><p class="muted" style="margin-top:0">${esc(person(a.by).fullName || person(a.by).name)} asked for this file. Tell them why you are declining.</p>
        <div class="field"><label for="acc-why">Reason <span class="req">*</span></label><textarea class="textarea" id="acc-why" placeholder="e.g. The file is with the Auditor until Friday"></textarea></div><p class="form-err" id="acc-err" role="alert" hidden></p></div>
        <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="accDeclineOk" data-id="${id}">${ic('x')} Decline</button></div>`, '', '#acc-why'); return; }
    a.status = 'declined'; a.declineNote = why; a.decided = now(); notify(a.by, `Access declined: ${why}`, meId(), a.fileId); save(); if (!window.__wStay) { closeModal(); render(); } toast('Declined. The officer has been told why.');
  },
  accDeclineOk: el => { const why = val('acc-why'); if (!why) { const e = $('#acc-err'); e.textContent = 'Write the reason, so the officer knows.'; e.hidden = false; return; } ACT.accessDecide({ dataset: { id: el.dataset.id, v: 'declined', note: why } }); closeModal(); render(); },
  /* Send a letter's file to one Action Officer and copies to others at the same time */
  letterSendConfirm: el => {
    const cc = $$('input[name=ls-cc]:checked').map(x => x.value), to = val('ls-to'), ids = el.dataset.ids.split(',');
    _letterSendConfirm(el);
    if (el.dataset.to === 'marking' || !to || !cc.length || $('#ls-err') && !$('#ls-err').hidden) return;
    ids.forEach(id => { const l = getLetter(id); if (!l) return; l.copies = [...new Set([...(l.copies || []), ...cc.filter(c => c !== to)])];
      cc.filter(c => c !== to).forEach(c => { S.notifications.unshift({ id: nid('n'), to: c, kind: 'For action', text: `Sent to you at the same time as ${person(to).name}: ${l.title}. You have a copy to act on.`, from: meId(), fileId: l.fileId, docId: l.docId, at: now(), read: false });
        S.access.unshift({ id: nid('a'), fileId: l.fileId, by: c, why: 'Copy sent for action', days: 14, status: 'approved', at: now(), expires: new Date(Date.now() + 14 * 864e5).toISOString() }); }); });
    save(); render(); toast(`Also sent to ${cc.filter(c => c !== to).map(c => person(c).name).join(', ')}.`);
  },
  /* A letter cannot go into a Non-Current (dormant) or closed file */
  letterFile: el => {
    const f = getFile(val('lf-file') || val('pp-lf-val'));
    if (f && (activity(f) === 'Non-Current' || f.state === 'Closed' || f.state === 'Disposed')) {
      modal(`${mHead('alert', 'This file cannot take the letter', esc(f.name))}<div class="modal-b"><p class="form-err" role="alert" style="margin:0">${f.state === 'Closed' ? 'The file is closed.' : f.state === 'Disposed' ? 'The file has been disposed of.' : 'The file is Non-Current (dormant).'} New letters cannot be filed into it.</p>
        <p style="margin-bottom:0">Choose a current file, or ask the ${DIRECTOR_RECORDS} to bring it back into use, or open a new volume.</p></div><div class="modal-f"><button class="btn btn-primary" data-act="close">Choose another file</button></div>`); return; }
    return _letterFile(el);
  },
  letterEdit: el => { const l = getLetter(el.dataset.id); if (!l) return;
    modal(`${mHead('pen', 'Edit the letter’s details', `${letterNo(l)} · fix anything missed when it was captured`)}<div class="modal-b">
      <div class="field"><label for="le-t">Subject <span class="req">*</span></label><input class="input" id="le-t" value="${esc(l.title)}"></div>
      <div class="two"><div class="field"><label for="le-from">From <span class="req">*</span></label><input class="input" id="le-from" value="${esc(l.from)}"></div><div class="field"><label for="le-ref">Sender’s reference</label><input class="input mono" id="le-ref" value="${esc(l.senderRef || '')}"></div></div>
      <div class="two"><div class="field"><label for="le-rec">Date received</label><input class="input" type="date" id="le-rec" value="${esc((l.received || '').slice(0, 10))}"></div><div class="field"><label for="le-pg">Pages</label><input class="input" type="number" min="1" id="le-pg" value="${esc(String(l.pages || 1))}"></div></div>
      <div class="field"><label for="le-enc">Enclosures</label><input class="input" id="le-enc" value="${esc((l.enclosures || []).join(', '))}" placeholder="Separate with commas"></div></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="letterEditOk" data-id="${l.id}">${ic('check')} Save</button></div>`, '', '#le-t'); },
  letterEditOk: el => { const l = getLetter(el.dataset.id), t = need('le-t', 'Subject'); if (!t) return; const fr = need('le-from', 'From'); if (!fr) return;
    const ch = [['title', t], ['from', fr], ['senderRef', val('le-ref')], ['pages', +val('le-pg') || l.pages]].filter(([k, v]) => String(l[k] ?? '') !== String(v ?? ''));
    ch.forEach(([k, v]) => { l[k] = v; }); const d = val('le-rec'); if (d && d !== (l.received || '').slice(0, 10)) { l.received = new Date(d + 'T09:00:00').toISOString(); ch.push(['received', d]); }
    l.enclosures = val('le-enc').split(',').map(x => x.trim()).filter(Boolean);
    if (ch.length) l.movements.push({ date: now(), from: meId(), to: 'registry', note: `Details corrected: ${ch.map(([k]) => k).join(', ')}` });
    save(); closeModal(); render(); toast(ch.length ? 'Details saved.' : 'Nothing changed.'); },
  /* Service Charter: remind the officer, and after 3 reminders escalate to the supervisor */
  sopRemind: el => { const f = getFile(el.dataset.id); if (!f) return; f.sopReminders = f.sopReminders || [];
    if (f.sopReminders.length >= 3) return ACT.sopEscalate(el);
    f.sopReminders.push({ at: now(), by: meId() }); const n = f.sopReminders.length;
    S.notifications.unshift({ id: nid('n'), to: f.withUser, kind: 'Reminder', text: `Reminder ${n} of 3: ${f.name} has been with you ${workDays(heldSince(f))} working days – the Service Charter allows ${SOP_DAYS}. Please act on it or return it.`, from: meId(), fileId: f.id, at: now(), read: false });
    save(); if (!window.__wStay) render(); toast(`Reminder ${n} of 3 sent to ${person(f.withUser).name}.`); },
  sopEscalate: el => { const f = getFile(el.dataset.id); if (!f) return; const sup = supervisorOf(f); f.sopEscalated = { at: now(), to: sup, by: meId() };
    S.notifications.unshift({ id: nid('n'), to: sup, kind: 'Escalated', text: `${f.name} has been with ${person(f.withUser).fullName || person(f.withUser).name} for ${workDays(heldSince(f))} working days, after 3 reminders. Please follow up.`, from: meId(), fileId: f.id, at: now(), read: false });
    save(); if (!window.__wStay) render(); toast(`Escalated to ${person(sup).name}.`); },
  oooSave: () => { const on = $('#ooo-on').checked, st = val('ooo-stand'); if (on && !st) { const e = $('#ooo-err'); e.textContent = 'Choose who stands in for you.'; e.hidden = false; return; }
    S.ooo = S.ooo || {}; const was = S.ooo[meId()] || {}; S.ooo[meId()] = { on, from: val('ooo-from'), to: val('ooo-to'), standIn: st, msg: val('ooo-msg') };
    if (on) { const back = val('ooo-to') ? ` until ${fmtDay(val('ooo-to'))}` : '';
      _notify(st, `You are standing in for ${me().name}${back}. You will get a copy of what is sent to them.`, meId(), null);
      _notify(sectionHead(meId()), `${me().name} is out of office${back}. ${person(st).fullName || person(st).name} is standing in.`, meId(), null); }
    else if (was.on) _notify(sectionHead(meId()), `${me().name} is back in the office.`, meId(), null);
    save(); render(); toast(on ? `Out of office is on. ${person(st).name} is standing in and your section head is told.` : 'Out of office is off.'); },
  /* Sticky notes show in the notifications, with the document to open */
  confirmSticky: el => { const before = S.notifications.length, f = getFile(el.dataset.f), d = getDoc(f, el.dataset.d), to = val('sn-to'), text = val('sn-text');
    _confirmSticky(el);
    if (!text) return;
    if (S.notifications.length > before) Object.assign(S.notifications[0], { kind: 'Sticky note', docId: d?.id });
    else if (to === 'public' && f && f.withUser && f.withUser !== meId()) S.notifications.unshift({ id: nid('n'), to: f.withUser, kind: 'Sticky note', text: `Left a sticky note for everyone on ${d?.title || 'a document'}: "${text.slice(0, 40)}"`, from: meId(), fileId: f.id, docId: d?.id, at: now(), read: false });
    save(); if (typeof refreshNotifDrawer === 'function') refreshNotifDrawer(); },
  /* The Secretary cannot mark; only type or stamp for the PS when allowed */
  letterMark: el => { if (meId() === 'sec' && !(S.secFor || {}).vera) { toast('The Secretary cannot act on letters. The Principal Secretary can let you type or stamp for them in Settings › Out of office.'); return; } return _letterMark(el); },
  ingest: () => ingestModal(),
  igGo: () => { const lines = val('ig-csv').split(/\n+/).map(x => x.trim()).filter(Boolean), e = $('#ig-err'); if (!lines.length) { e.textContent = 'Paste the files, one per line: reference, subject, location.'; e.hidden = false; return; }
    const bad = [], made = [];
    lines.forEach((ln, i) => { const [ref, name, loc] = ln.split(',').map(x => (x || '').trim()); if (!ref || !name) { bad.push(i + 1); return; } if (S.files.some(f => f.ref === ref && !f.draft)) { bad.push(i + 1); return; }
      const base = S.files.find(f => !f.draft && !f.personnel) || {};
      const f = { ...JSON.parse(JSON.stringify(base)), id: nid('f'), ref, name, vol: '1', location: loc || 'Main Registry', docs: [], movements: [], stage: 'registry', withUser: null, state: 'Open', activity: 'Current', legalHold: false, created: now(), updated: now(), createdBy: meId(), imported: true, bulk: false, nextVolId: null, supersededBy: null, closedAt: null, starred: false };
      S.files.unshift(f); made.push(f); });
    if (bad.length && !made.length) { e.textContent = `Line${bad.length > 1 ? 's' : ''} ${bad.join(', ')}: give a reference and a subject, and make sure the reference is not already used.`; e.hidden = false; return; }
    save(); closeModal(); render(); toast(`${plural(made.length, 'file')} imported${bad.length ? `; line${bad.length > 1 ? 's' : ''} ${bad.join(', ')} skipped` : ''}.`); },
  /* HR: tell the officer the file is not here */
  hrNotHere: el => { const r = S.hr.reqs.find(x => x.id === el.dataset.id); if (!r) return;
    modal(`${mHead('info', 'The file is not here', `${esc(r.name)} · P/NO ${esc(r.pno)}`)}<div class="modal-b"><div class="field"><label for="hn-note">What should the officer know? <span class="req">*</span></label><textarea class="textarea" id="hn-note" placeholder="e.g. The file is out with Pensions until 20 January"></textarea></div><p class="form-err" id="hn-err" role="alert" hidden></p></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="hrNotHereOk" data-id="${r.id}">${ic('send')} Tell them</button></div>`, '', '#hn-note'); },
  hrNotHereOk: el => { const note = val('hn-note'); if (!note) { const e = $('#hn-err'); e.textContent = 'Write a short note for the officer.'; e.hidden = false; return; }
    const r = S.hr.reqs.find(x => x.id === el.dataset.id); r.status = 'declined'; r.decided = now(); r.note = `Not here: ${note}`;
    notify(r.by, `The personnel file of ${r.name} is not here: ${note}`, meId(), personnelFile(r.pno)?.id || null); save(); closeModal(); render(); toast('The officer has been told.'); },
  /* Digit holder: not released, with the reason */
  dhNotRel: el => { const r = S.hr.reqs.find(x => x.id === el.dataset.id); if (!r) return;
    modal(`${mHead('lock', 'Not released', `${esc(r.name)} · P/NO ${esc(r.pno)}`)}<div class="modal-b"><div class="field"><label for="nr-note">Why is the file not being released? <span class="req">*</span></label><textarea class="textarea" id="nr-note" placeholder="e.g. A disciplinary case is open; the Director, HR must approve"></textarea></div><p class="form-err" id="nr-err" role="alert" hidden></p></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="dhNotRelOk" data-id="${r.id}">${ic('send')} Tell them</button></div>`, '', '#nr-note'); },
  dhNotRelOk: el => { const note = val('nr-note'); if (!note) { const e = $('#nr-err'); e.textContent = 'Say why.'; e.hidden = false; return; }
    const r = S.hr.reqs.find(x => x.id === el.dataset.id); r.dh = 'notreleased'; r.dhNote = note; r.dhAt = now();
    notify(r.by, `The personnel file of ${r.name} was not released: ${note}`, meId(), personnelFile(r.pno)?.id || null); notify('rachael', `Not released: the personnel file of ${r.name} – ${note}`, meId(), personnelFile(r.pno)?.id || null);
    save(); closeModal(); render(); toast('Not released. The officer and the Head of HR Records are told why.'); },
  /* The file comes back digit holder ← Head of HR ← officer; the digit holder acknowledges it */
  dhAck: el => { const r = S.hr.reqs.find(x => x.id === el.dataset.id), f = personnelFile(r.pno); r.dh = 'returned'; r.ackAt = now();
    if (f) (f.trace = f.trace || []).push({ at: now(), by: meId(), room: f.room, cabinet: f.cabinet, shelf: f.shelf, note: 'Returned through the Head of HR Records – acknowledged and back on the shelf' });
    notify('rachael', `${me().name} acknowledged the personnel file of ${r.name} is back on the shelf.`, meId(), f?.id || null); save(); render(); toast('Acknowledged. The file is back on the shelf.'); },
  dhDelegate: () => { const dl = (S.digitDeleg || {})[meId()] || {};
    modal(`${mHead('users', 'Delegate my digits', `Digits ${myDigits().join(', ')}`)}<div class="modal-b"><p class="muted" style="margin-top:0">While you are away, another officer handles requests for your digits. The Head of HR Records is told.</p>
      <div class="field"><label for="dd-to">Officer <span class="req">*</span></label><select class="select" id="dd-to"><option value="">Choose…</option>${(S.hr.staff || []).filter(n => n !== me().name).map(n => `<option ${dl.to === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></div>
      <div class="field"><label for="dd-until">Until <span class="req">*</span></label><input class="input" type="date" id="dd-until" value="${esc(dl.until || '')}"></div><p class="form-err" id="dd-err" role="alert" hidden></p></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="dhDelegateOk">${ic('check')} Delegate</button></div>`, '', '#dd-to'); },
  dhDelegateOk: () => { const to = val('dd-to'), until = val('dd-until'); if (!to || !until) { const e = $('#dd-err'); e.textContent = 'Choose the officer and the date.'; e.hidden = false; return; }
    (S.digitDeleg = S.digitDeleg || {})[meId()] = { to, until, at: now() }; notify('rachael', `${me().name} delegated digits ${myDigits().join(', ')} to ${to} until ${fmtDay(until)}.`, meId(), null); save(); closeModal(); render(); toast(`${to} holds your digits until ${fmtDay(until)}.`); },
  dhDelegEnd: () => { delete (S.digitDeleg || {})[meId()]; notify('rachael', `${me().name} is back and holds digits ${myDigits().join(', ')} again.`, meId(), null); save(); render(); toast('Delegation ended.'); },
  /* SAGA portal */
  sagaPortal: () => { ui.saga = null; modal(sagaPortalHTML(), 'wide'); },
  sagaTab: (el, e) => { e?.preventDefault(); ui.saga.tab = el.dataset.k; ui.saga.hi = null; sagaRender(); },
  sagaUse: el => { const [, t, title] = SAGA_TPL[+el.dataset.i]; Object.assign(ui.saga, { tab: 'send', type: t, title, note: `Please find attached the ${title.toLowerCase()}.` }); sagaRender(); },
  sagaTplDl: el => { const [n, t, title] = SAGA_TPL[+el.dataset.i]; dlText(`${n.replace(/\s+/g, '-')}-template.txt`, `MINISTRY OF HEALTH – STATE DEPARTMENT FOR MEDICAL SERVICES\nTemplate: ${n} (${t})\n\nOur ref: ............\nDate: ............\n\nThe Principal Secretary\nState Department for Medical Services\n\nRE: ${title.toUpperCase()}\n\n............\n\nYours faithfully,\n\n............\nName, title and contact person\n`); },
  sagaSend: () => { const U = ui.saga, title = val('sg-title').trim(), org = val('sg-org').trim(), p = val('sg-person').trim(), em = val('sg-email').trim(), file = $('#sg-file')?.files?.[0], e = $('#sg-err');
    if (!org || !title || !p || !em) { e.textContent = 'Give the organisation, the document title and the contact person’s name and email.'; e.hidden = false; return; }
    const n = S.outside.items.length, ref = `EXT-2026-${String(Math.max(...S.outside.items.map(x => +x.ref.slice(-6) || 0)) + 1).padStart(6, '0')}`;
    S.outside.items.unshift({ id: nid('x'), ref, at: now(), org, person: p, phone: val('sg-phone').trim(), email: em, subject: title, docType: val('sg-type'), files: [file ? file.name : title.replace(/\s+/g, '-') + '.pdf'], forWho: 'john', status: 'new', note: val('sg-note').trim() });
    notify('registry', `${org} sent “${title}” through the SAGA portal (${ref}).`, null, null);
    Object.assign(U, { org, tab: 'mine', hi: S.outside.items[0].id, title: '', note: '', type: '' }); save(); sagaRender(); toast(`Sent to the Registry as ${ref}.`); },
  sagaView: el => { Object.assign(ui.saga, { tab: 'mine', hi: el.dataset.id }); sagaRender(); },
  sagaDl: el => { const x = S.outside.items.find(y => y.id === el.dataset.id); if (!x) return;
    if (el.dataset.own) return dlText(x.files[0].replace(/\.\w+$/, '') + '.txt', `${x.ref}\n${x.subject}\n${extType(x)} from ${x.org}\nSent ${fmtDT(x.at)}`);
    const rep = extReplies(x)[0];
    dlText(`${x.ref}-acted.txt`, `MINISTRY OF HEALTH – STATE DEPARTMENT FOR MEDICAL SERVICES\n\nYour ref: ${x.ref}\nRE: ${x.subject.toUpperCase()}\n\n${rep ? `${rep.title}\nActed on by: ${rep.by}\nDate: ${fmtDay(rep.date)}` : 'Acted on by the Ministry.'}\n`); },
  sagaDlSel: () => { ui.saga.sel.forEach(id => ACT.sagaDl({ dataset: { id, own: ['acted', 'sent'].includes(S.outside.items.find(x => x.id === id)?.status) ? '' : '1' } })); },
});
document.addEventListener('change', e => {
  const k = e.target.dataset.change; if (!k) return;
  if (k === 'secFor') { (S.secFor = S.secFor || {})[meId()] = e.target.checked; save(); toast(e.target.checked ? 'The Secretary can now type and stamp for you.' : 'The Secretary can no longer type or stamp for you.'); }
  if (k === 'igDone') { S.captureDone = e.target.checked ? now() : null; save(); ingestModal(); render(); toast(e.target.checked ? 'All existing files are captured. New files now need an approved opening request.' : 'Import is open again.'); }
  if (k === 'igFile') { const f = e.target.files[0]; if (!f) return; f.text().then(t => { $('#ig-csv').value = t.replace(/^\s*reference.*\n/i, ''); }); }
  if (k === 'sagaSel') { const U = ui.saga, id = e.target.dataset.id; U.sel = e.target.checked ? [...new Set([...U.sel, id])] : U.sel.filter(x => x !== id); sagaRender(); }
  if (k === 'sagaAll') { const U = ui.saga, its = sagaOrgItems(); U.sel = e.target.checked ? its.map(x => x.id) : []; sagaRender(); }
});

/* Send to an Action Officer: copies to other officers at the same time */
const _letterSendModal = letterSendModal;
letterSendModal = function (ids, to) {
  _letterSendModal(ids, to);
  if (to !== 'action') return;
  const l = getLetter(ids[0]), opts = Object.values(PEOPLE).filter(p => p.role === 'action' && (!l || (l.registry === 'hr') === (p.registry === 'hr'))).sort(byDesig);
  $('#ls-to')?.closest('.field')?.insertAdjacentHTML('afterend', `<fieldset class="field ls-cc"><legend class="label">Also send to <span class="muted" style="font-weight:500">(optional – at the same time)</span></legend><div class="ls-cc-list">${opts.map(p => `<label class="check"><input type="checkbox" name="ls-cc" value="${p.id}"> <span>${esc(p.title)}</span></label>`).join('')}</div><span class="hint">Each gets a copy to act on, and can see the file.</span></fieldset>`);
};

/* Q-BITS: files past the Service Charter, right in the chat */
const _wFacts = wFacts;
wFacts = function (q) {
  const t = (q || '').toLowerCase();
  if (['registry', 'marking'].includes(role()) && /overdue|stalled|service charter|\bsop\b|10 (working )?days|follow ?up|escalat/.test(t)) {
    const a = sopOverdue();
    return { text: a.length ? `${plural(a.length, 'file')} ${a.length === 1 ? 'has' : 'have'} been with an Action Officer longer than ${SOP_DAYS} working days. Send a reminder from here; after 3 reminders the next step escalates to the supervisor.` : `No file has been with an Action Officer longer than ${SOP_DAYS} working days.`,
      items: a.map(({ f, days }) => ({ task: { t: 'sop', id: f.id }, kind: f.sopEscalated ? 'Escalated' : `${days} working days`, icon: 'clock', title: f.name, sub: `With ${person(f.withUser).fullName || person(f.withUser).name} · ${(f.sopReminders || []).length} of 3 reminders sent${f.sopEscalated ? ` · escalated to ${person(f.sopEscalated.to).name}` : ''}`, go: `#/file/${f.id}`, done: f.sopEscalated ? `Escalated to ${person(f.sopEscalated.to).name} on ${fmtDay(f.sopEscalated.at)}.` : '' })),
      intent: { go: '#/movements', label: 'File Movement Register', desc: 'Where every file is.' }, follow: [] };
  }
  return _wFacts(q);
};
