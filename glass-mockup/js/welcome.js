/* ==========================================================================
   Welcome (shown after signing in): Hello, name · role · "What can Q-BITS help you with today?"
   A Gemini-like glass search with the seated Q-BITS AI mascot, recent notifications on the left,
   sample prompts on the right. Searching shows glass placeholder cards with a moving border
   that bounce in, then the results. "Go to system" opens the Overview.
   ========================================================================== */
const WELCOME_PROMPTS = {
  registry: [['upload', 'Upload a document', 'Record a letter in the Inward Register'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['folderPlus', 'Open a new file', 'Ask for approval to open a file'], ['inboxIn', 'Letters pending circulation', 'Send them to the Marking Officer'], ['folder', 'Marked letters to file', 'File them, then send the file on'], ['swap', 'Track a file movement', 'Where is a paper or electronic file?'], ['clock', 'Overdue files', 'Past the 10-day Service Charter']],
  marking: [['inboxIn', 'Letters to mark', 'What the Registry sent you'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['checkCircle', 'Show my pending approvals', 'Files to open, close or dispose'], ['send', 'Start a new correspondence', 'A letter, memo or circular'], ['clock', 'What is due today?', 'Your Bring Up Diary'], ['upload', 'Upload a document', 'Add a letter or document']],
  action: [['inboxIn', 'Files to act on', 'Files marked to you'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['send', 'Start a new correspondence', 'A letter, memo or circular'], ['folders', 'Request a file', 'Ask the Registry for a file'], ['clock', 'What is due today?', 'Your Bring Up Diary'], ['upload', 'Upload a document', 'Add a letter or document']],
  digit: [['send', 'Show file requests', 'Files asked for from your digits'], ['search', 'Trace a personnel file', 'Find it by name or P/NO'], ['info', 'Show missing files', 'Files that could not be found'], ['archive', 'Physical File Register', 'Hand over and confirm receipt']],
  admin: [['users', 'Create a user', 'Add someone to EDRMS'], ['shield', 'Show failed sign-ins', 'The security audit'], ['key', 'Change a routing job', 'Roles and routing'], ['search', 'Search for a user', 'By name or email']],
};
const wPrompts = () => { const r = role(); if (r === 'registry' && typeof isHrHead === 'function' && isHrHead()) return [['inboxIn', 'File HR letters', 'Your HR In-tray'], ['search', 'Search for a personnel file', 'By name or P/NO'], ['folderPlus', 'Open a personnel file', 'For a new officer'], ['send', 'Show file requests', 'Officers asking for files'], ['upload', 'Upload a document', 'Add a letter or document'], ['swap', 'Physical File Register', 'Confirm files handed to you']];
  if (r === 'marking' && typeof isDirHR === 'function' && isDirHR()) return [['inboxIn', 'Letters to mark', 'HR letters from the Registry'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['send', 'Start a new correspondence', 'A letter, memo or circular'], ['clock', 'What is due today?', 'Your Bring Up Diary']];
  return WELCOME_PROMPTS[r] || WELCOME_PROMPTS.action; };

/* What a request means: go somewhere, or search the records */
function wIntent(q) {
  const t = q.toLowerCase(), r = role();
  const go = (h, l, d, i = 'arrowR') => ({ go: h, label: l, desc: d, icon: i });
  if (/upload|add a (letter|document)|record a letter/.test(t)) return go('#/upload', 'Upload a document', 'You can upload a single document, several at once (bulk upload), or bring in attachments from your email. The Registry can also record letters from officers and from SAGAs.', 'upload');
  if (/new personnel|personnel file/.test(t) && /open/.test(t)) return go('#/hrrecords?tab=files', 'Open a personnel file', 'Personnel files › New Personnel File.', 'folderPlus');
  if (/open a new file|new file/.test(t)) return go('#/files', 'Open a new file', 'Registries & Files › New File. Choose the reason, then the class, sub-class and subject.', 'folderPlus');
  if (/pending circulation/.test(t)) return go('#/correspondence', 'Letters pending circulation', 'Correspondence › Pending circulation.', 'inboxIn');
  if (/closed file/.test(t)) return go('#/closedfiles', 'Closed File Register', 'Every closed file, why it was closed and who approved it.', 'archive');
  if (/physical/.test(t)) return go('#/physical', 'Physical File Register', 'Where each paper file is, beside its electronic copy.', 'archive');
  if (/track|movement/.test(t)) return go(r === 'registry' ? '#/routing' : '#/physical', 'File movement', 'The electronic and physical file movement registers.', 'swap');
  if (/to mark|letters to mark/.test(t)) return go('#/queue', 'Letters to mark', 'Your queue of letters from the Registry.', 'inboxIn');
  if (/in-tray|intray|hr letters/.test(t)) return go(r === 'registry' ? '#/hrrecords?tab=intray' : '#/', 'Your In-tray', 'Letters waiting for you.', 'inboxIn');
  if (/act on|files to act/.test(t)) return go('#/routing?stage=action', 'Files to act on', 'Files marked to you.', 'inboxIn');
  if (/approval/.test(t)) return go('#/approvals', 'My pending approvals', 'Requests waiting for your decision.', 'checkCircle');
  if (/correspondence/.test(t)) return go('#/mycorrespondence?new=1', 'Start a new correspondence', 'Write a letter, memo or circular.', 'send');
  if (/due today|bring up/.test(t)) return go('#/bringup', 'Bring Up Diary', 'Files due back today.', 'clock');
  if (/request a file/.test(t)) return go('#/requestfiles', 'Request a file', 'Ask the Registry for a file.', 'folders');
  if (/file requests/.test(t)) return go(r === 'digit' ? '#/digit?tab=requests' : '#/hrrecords?tab=requests', 'File requests', 'Files asked for, and what has been done.', 'send');
  if (/missing/.test(t)) return go('#/digit?tab=missing', 'Missing files', 'Files that could not be found.', 'info');
  if (/create a user/.test(t)) return go('#/admin?tab=users', 'Create a user', 'Users › Create user.', 'users');
  if (/failed sign|security/.test(t)) return go('#/admin?tab=security', 'Security audit', 'Every sign-in attempt.', 'shield');
  if (/routing/.test(t)) return go('#/admin?tab=roles', 'Roles & routing', 'Change a role\'s routing job.', 'key');
  return null;
}
/* A reference search (e.g. "SDMS/ADM") shows the files whose reference starts with it, in reference order */
const refKey = r => String(r || '').toLowerCase().replace(/\s+/g, '');
function wRefRank(files, t) {
  if (!t) return files;
  const k = refKey(t), looksRef = /\//.test(t), seg = f => refKey(f.ref).split('/').some(x => x.startsWith(k)), pre = files.filter(f => refKey(f.ref).startsWith(k));
  if (looksRef && pre.length) files.splice(0, files.length, ...pre);
  const score = f => refKey(f.ref).startsWith(k) ? 0 : seg(f) ? 1 : f.name.toLowerCase().startsWith(t) ? 2 : 3;
  files.sort((a, b) => score(a) - score(b) || (score(a) < 2 ? a.ref.localeCompare(b.ref, undefined, { numeric: true }) : 0));
  return files;
}
function wSearch(q) {
  const t = q.toLowerCase().replace(/^(search for|find|trace|show)( a| the)?( personnel)? (file|user|document|letter)s?( called| named| about)?\s*/, '').trim();
  if (role() === 'admin') { const Y = typeof ensureSys === 'function' ? ensureSys() : { users: [] };
    return Y.users.filter(u => !t || (u.name + ' ' + u.email + ' ' + u.title).toLowerCase().includes(t)).slice(0, 6).map(u => ({ kind: 'User', icon: 'user', title: u.name, sub: `${u.email} · ${u.title}`, go: '#/admin?tab=users' })); }
  const files = S.files.filter(f => !f.draft && f.state !== 'Disposed' && (role() !== 'digit' || (typeof myPfs === 'function' && myPfs().includes(f))))
    .filter(f => !t || (f.name + ' ' + f.ref + ' ' + (f.pno || '') + ' ' + (f.description || '')).toLowerCase().includes(t));
  wRefRank(files, t);
  const fileItems = files
    .map(f => ({ kind: f.personnel ? 'Personnel file' : 'File', icon: 'folder', title: f.name, sub: `${f.ref} · Vol. ${f.vol} · ${liveDocs(f).length} folios`, go: `#/file/${f.id}`, file: f }));
  const docs = role() === 'digit' || !t ? [] : S.files.flatMap(f => liveDocs(f).filter(d => (d.title + ' ' + (d.from || '') + ' ' + (d.senderRef || '')).toLowerCase().includes(t)).map(d => ({ kind: 'Document', icon: 'file', title: d.title, sub: `Folio ${d.folio} in ${f.name}${d.from ? ' · from ' + d.from : ''}`, go: `#/file/${f.id}/doc/${d.id}`, pick: [f.id, d.id] })));
  const letters = role() === 'digit' || !t ? [] : (S.letters || []).filter(l => (l.title + ' ' + l.from + ' ' + l.senderRef).toLowerCase().includes(t)).map(l => ({ kind: 'Letter', icon: 'mail', title: l.title, sub: `${l.from} · Ref ${l.senderRef}`, go: typeof letterOpen === 'function' ? letterOpen(l) : '#/correspondence' }));
  wSearch.total = fileItems.length;
  return [...fileItems.slice(0, 40), ...letters.slice(0, 3), ...docs.slice(0, 6)];
}

/* ---------- Activity log: screens opened and main buttons pressed (shown in History) ---------- */
const myLog = () => { S.myLog = S.myLog || {}; return (S.myLog[meId()] = S.myLog[meId()] || []); };
function logAct(t, href, icon) { if (!S.session) return; const L = myLog(); if (L[0] && L[0].t === t) return; L.unshift({ t, href: href || '', icon: icon || 'clock', at: new Date().toISOString() }); L.length = Math.min(L.length, 60); }
document.addEventListener('click', e => { const a = e.target.closest('[data-act].btn-primary, [data-act].btn'); if (!a || !S.session || a.closest('.welcome')) return;
  const t = (a.textContent || '').replace(/\s+/g, ' ').trim(); if (!t || t.length > 40 || /^(close|cancel|back|reset)$/i.test(t)) return;
  const scr = typeof screenName === 'function' ? screenName(location.hash) : ''; logAct(`${t}${scr ? ' · ' + scr : ''}`, location.hash, 'check'); }, true);
addEventListener('hashchange', () => { if (!S.session) return; const h = location.hash, k = h.slice(1).split(/[-?]/)[0]; if (!k || k === 'home' || k === 'login' || k.startsWith('portal')) return;
  const n = typeof screenName === 'function' ? screenName(h) : k; if (n) { logAct(`Opened ${n}`, h, 'eye'); save(); } });

/* ---------- Chats with Q-BITS AI ---------- */
const wChats = () => { S.wchats = S.wchats || {}; return (S.wchats[meId()] = S.wchats[meId()] || []); };
const curChat = () => wChats().find(c => c.id === ui.welcome.chatId);
/* ---------- Answers taken from what is in the system ---------- */
const wLetterItem = l => ({ task: { t: 'letter', id: l.id }, kind: 'Letter', icon: 'mail', title: l.title, sub: `${l.from} · Ref ${l.senderRef} · received ${ago(l.received)}`, go: typeof letterOpen === 'function' ? letterOpen(l) : '#/correspondence' });
const wFileItem = f => ({ fileId: f.id, kind: f.personnel ? 'Personnel file' : 'File', icon: 'folder', title: f.name, sub: `${f.ref} · ${(STAGES[f.stage] || STAGES.registry).label}`, go: `#/file/${f.id}` });
const wGoCard = (go, label, desc, icon) => ({ go, label, desc, icon });
/* Everything Q-BITS brings from the system carries a "View in system" link to the screen it lives on */
function wTaskGo(x) {
  if (x.go) return x.go;
  const t = x.task || {};
  if (t.t === 'letter') { const l = getLetter(t.id); return l && typeof letterOpen === 'function' ? letterOpen(l) : '#/correspondence'; }
  return { approval: '#/queue?tab=approvals', access: '#/access', dreq: '#/digit?tab=requests', hreq: '#/hrrecords?tab=requests', ho: '#/physical', ip: '#/admin?tab=security' }[t.t] || '#/';
}
const wVis = (href, label = 'View in system') => href ? `<a class="w-vis" href="${href}">${ic('grid')} ${esc(label)}</a>` : '';
function wCount(n, one, many, none) { return n ? (n === 1 ? one : many.replace('#', n)) : none; }
function wFacts(q) {
  const t = q.toLowerCase(), r = role(), hrHead = r === 'registry' && typeof isHrHead === 'function' && isHrHead();
  const ret = (text, items, intent) => { items = items || []; const fl = items.filter(x => x.fileId), rest = items.filter(x => !x.fileId);
    return { text: text + (fl.length ? (fl.length > 1 ? ' Pick a file to look inside and work on it here.' : ' Here it is – you can work on it here.') : ''), items: rest.slice(0, 6), more: rest.length > 6 ? rest.length - 6 : 0, files: fl.length ? fl.map(x => x.fileId) : null, sel: fl.length === 1 ? fl[0].fileId : null, view: 'scroll', pg: 0, intent }; };
  const L = S.letters || [];
  if (/to mark|letters? (for|waiting for) marking/.test(t)) {
    if (r === 'marking') { const a = lettersToMark();
      return ret(wCount(a.length, 'You have 1 letter to mark.', 'You have # letters to mark.', 'You have no letters to mark right now.') + (a.length ? ' The oldest is first.' : ''), a.sort((x, y) => (x.received || '').localeCompare(y.received || '')).map(wLetterItem), wGoCard('#/queue', 'My Queue', 'Mark each letter to an Action Officer.', 'inboxIn')); }
    const a = L.filter(l => l.stage === 'marking');
    return ret(wCount(a.length, '1 letter is with the Marking Officer, waiting to be marked.', '# letters are with the Marking Officer, waiting to be marked.', 'No letters are waiting to be marked.'), a.map(wLetterItem), wGoCard('#/correspondence?tab=marking', 'Correspondence › Marking Officer', 'Letters sent for marking.', 'inboxIn')); }
  if (r === 'registry' && /to file|marked letters?|letters? (came back|returned|marked)|file (the |hr )?letters?|send to (the )?action/.test(t)) { const hr = me().registry === 'hr', a = L.filter(l => (l.stage === 'marked' || (l.stage === 'filed' && l.marking && !l.actionTo)) && (hr ? l.registry === 'hr' : l.registry !== 'hr'));
    return ret(wCount(a.length, '1 marked letter needs filing or sending on.', '# marked letters need filing or sending on.', 'No marked letters are waiting for you.') + (a.length ? ' File each one, then send the file to the Action Officer.' : ''), a.map(wLetterItem), wGoCard('#/correspondence?tab=marking', 'Correspondence', 'Marked letters.', 'inboxIn')); }
  if (/pending circulation|to circulate|not sent yet/.test(t)) { const a = L.filter(l => l.stage === 'registry');
    return ret(wCount(a.length, '1 letter is pending circulation. Send it to the Marking Officer next.', '# letters are pending circulation. Send them to the Marking Officer next.', 'No letters are pending circulation.'), a.map(wLetterItem), wGoCard('#/correspondence', 'Correspondence › Pending circulation', 'Send letters to the Marking Officer.', 'inboxIn')); }
  if (/act on|to act|marked to me|files? (with|for) me/.test(t) || (r === 'action' && /in-?tray/.test(t))) { const a = filesToAct();
    return ret(wCount(a.length, 'You have 1 file to act on.', 'You have # files to act on.', 'You have no files to act on right now.'), a.map(wFileItem), wGoCard('#/routing?stage=action', 'Files to act on', 'Files marked to you.', 'inboxIn')); }
  if (r === 'registry' && /route|routing|send on|files? (to send|waiting)|came back/.test(t)) { const a = filesNeedRouting();
    return ret(wCount(a.length, '1 file needs to be sent on.', '# files need to be sent on.', 'No files are waiting for you to send on.'), a.map(wFileItem), wGoCard('#/routing', 'File Movement Register', 'Send each file to the next officer.', 'swap')); }
  if (/approval/.test(t)) { const a = typeof myApprovals === 'function' ? myApprovals() : [];
    return ret(wCount(a.length, 'You have 1 request waiting for your approval.', 'You have # requests waiting for your approval.', 'Nothing is waiting for your approval.'), a.map(x => ({ task: { t: 'approval', id: x.id }, kind: typeof apLabel === 'function' ? apLabel(x) : 'Approval', icon: 'checkCircle', title: x.title, sub: `No. ${x.no} · from ${person(x.by).fullName || person(x.by).name} · ${ago(x.at)}`, go: '#/approvals' })), wGoCard('#/approvals', 'My pending approvals', 'Approve or decline each request.', 'checkCircle')); }
  if (/due today|bring ?up|due back/.test(t)) { const a = bringupsDue();
    return ret(wCount(a.length, '1 file is due back today.', '# files are due back today.', 'Nothing is due back today.'), a.map(b => { const f = getFile(b.fileId) || {}; return { kind: 'Bring up', icon: 'clock', title: f.name || 'File', sub: b.note, go: f.id ? `#/file/${f.id}` : '#/bringup' }; }), wGoCard('#/bringup', 'Bring Up Diary', 'Every bring-up, by date.', 'clock')); }
  if (/missing/.test(t) && r === 'digit') { const a = myPfs().filter(f => f.missing).map(f => ({ name: f.name.replace(/ \(P\/NO.*$/, ''), pno: f.pno, dhNote: f.missing.note }));
    return ret(wCount(a.length, '1 file is marked missing.', '# files are marked missing.', 'No files are marked missing.'), a.map(x => ({ kind: 'Personnel file', icon: 'info', title: x.name, sub: `P/NO ${x.pno} · ${x.dhNote || 'Missing'}`, go: '#/digit?tab=missing' })), wGoCard('#/digit?tab=missing', 'Missing files', 'Mark one found when it turns up.', 'info')); }
  if (/requests?/.test(t) && !/request a file/.test(t)) {
    if (r === 'digit' || hrHead) { const a = (r === 'digit' ? digitReqs().filter(x => !x.dh) : S.hr.reqs.filter(x => x.status === 'waiting' && !x.dh));
      return ret(wCount(a.length, '1 personnel file request is waiting.', '# personnel file requests are waiting.', 'No personnel file requests are waiting.'), a.map(x => ({ task: { t: r === 'digit' ? 'dreq' : 'hreq', id: x.id }, kind: 'Request', icon: 'send', title: `${x.name} · P/NO ${x.pno}`, sub: x.purpose, go: r === 'digit' ? '#/digit?tab=requests' : '#/hrrecords?tab=requests' })), wGoCard(r === 'digit' ? '#/digit?tab=requests' : '#/hrrecords?tab=requests', 'File requests', 'Hand each file over, or mark it missing.', 'send')); }
    const a = S.access.filter(x => x.status === 'open' && (r === 'registry' || x.by === meId()));
    return ret(wCount(a.length, r === 'registry' ? '1 file request is waiting for you.' : 'You have 1 open file request.', r === 'registry' ? '# file requests are waiting for you.' : 'You have # open file requests.', 'No file requests are open.'), a.map(x => { const f = getFile(x.fileId) || {}; return { task: r === 'registry' ? { t: 'access', id: x.id } : null, kind: 'Request', icon: 'lock', title: f.name || 'File', sub: `${person(x.by).fullName || person(x.by).name} · ${x.reason}`, go: '#/access' }; }), wGoCard('#/access', 'Access Requests', 'Grant or decline each request.', 'lock')); }
  if (/notification|unread|what('s| is) new/.test(t)) { const a = myNotifs().filter(n => !n.read);
    return ret(wCount(a.length, 'You have 1 unread notification.', 'You have # unread notifications.', "You're all caught up."), a.map(n => ({ kind: 'Notification', icon: 'bell', title: n.text, sub: `${n.from ? (person(n.from).fullName || person(n.from).name) + ' · ' : ''}${ago(n.at)}`, go: n.fileId ? `#/file/${n.fileId}` : '#/notifications' }))); }
  if (/my (correspondence|drafts?|letters)/.test(t) && S.corr) { const a = S.corr.filter(c => c.from === meId()), st = { draft: 'Draft', waiting: 'With the Registry', recorded: 'Recorded', sent: 'Sent', returned: 'Returned to you' };
    return ret(wCount(a.length, 'You have 1 correspondence.', 'You have # correspondences.', "You haven't written any correspondence yet."), a.map(c => ({ kind: CORR_KIND[c.kind], icon: 'fileEdit', title: c.subject, sub: `${st[c.status] || c.status} · to ${c.to || '—'}`, go: '#/mycorrespondence' })), wGoCard('#/mycorrespondence', 'My correspondence', 'Drafts, returned and sent.', 'fileEdit')); }
  if (/how many|waiting|my queue|to do|what do i have|pending|what needs me/.test(t)) {
    const parts = [], items = [];
    if (r === 'marking') { const a = lettersToMark(); parts.push(plural(a.length, 'letter') + ' to mark'); items.push(...a.map(wLetterItem)); }
    if (r === 'action') { const a = filesToAct(); parts.push(plural(a.length, 'file') + ' to act on'); items.push(...a.map(wFileItem)); }
    if (r === 'registry') { const hr = me().registry === 'hr', a = filesNeedRouting(), b = L.filter(l => l.stage === 'registry'), mk = L.filter(l => (l.stage === 'marked' || (l.stage === 'filed' && l.marking && !l.actionTo)) && (hr ? l.registry === 'hr' : l.registry !== 'hr')); parts.push(plural(a.length, 'file') + ' to send on', plural(b.length, 'letter') + ' pending circulation'); if (mk.length) parts.push(plural(mk.length, 'marked letter') + ' to file'); items.push(...mk.map(wLetterItem), ...b.map(wLetterItem), ...a.map(wFileItem)); }
    if (r === 'digit') { const a = digitReqs().filter(x => !x.dh); parts.push(plural(a.length, 'file request')); items.push(...a.map(x => ({ task: { t: 'dreq', id: x.id }, kind: 'Request', icon: 'send', title: `${x.name} · P/NO ${x.pno}`, sub: x.purpose }))); }
    const ap = typeof myApprovals === 'function' ? myApprovals().length : 0, bu = r === 'digit' ? 0 : bringupsDue().length;
    if (ap) parts.push(plural(ap, 'approval')); if (bu) parts.push(plural(bu, 'bring-up') + ' due today');
    return ret(`You have ${parts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`, items, wGoCard('#/queue', 'My Queue', 'Everything assigned to you.', 'inboxIn')); }
  return null;
}

/* ---------- Writing a correspondence with Q-BITS ---------- */
const W_KIND_RX = [['memo', /\bmemo(randum)?\b/], ['circular', /\bcircular\b/], ['savingram', /\bsavingram\b/], ['forwarding', /\bforwarding\b/], ['notice', /\bnotice\b/], ['minutes', /\bminutes\b/], ['letter', /\bletter\b/]];
const wKindOf = t => (W_KIND_RX.find(([, rx]) => rx.test(t.toLowerCase())) || [])[0];
const wCanWrite = () => !['admin', 'digit'].includes(role());
function wParseDraft(d, q) {
  const k = wKindOf(q); if (k) d.kind = k;
  const to = q.match(/\b(?:to|addressed to|for)\s+(the\s+.+?|all\s+.+?|[A-Z].+?)(?=\s+(?:about|on|regarding|concerning|asking|saying|requesting|informing)\b|[.;]|$)/);
  if (to && !/^(write|draft|start|make|create)\b/i.test(to[1])) { const x = to[1].trim(); d.to = d.to || x[0].toUpperCase() + x.slice(1); }
  const sub = q.match(/\b(?:about|regarding|concerning|subject[:]?|on the subject of)\s+(.+?)(?=\s+(?:asking|saying|requesting|informing|to say|that)\b|[,.;]|$)/i);
  if (sub) { const x = sub[1].trim(); d.subject = d.subject || x[0].toUpperCase() + x.slice(1); }
  const body = q.match(/\b(?:asking|saying|requesting|informing|to say|that|details?[:])\s+(.+)$/i);
  if (body) d.details = d.details || body[1].trim();
}
function wBody(d) {
  const cap = x => x ? x[0].toUpperCase() + x.slice(1).replace(/\s*$/, '') : '';
  let det = cap(d.details || ''); if (det && !/[.!?]$/.test(det)) det += '.';
  const open = { memo: 'This is to bring to your attention the matter above.', circular: 'This circular is issued to all Heads of Departments and Directorates.', notice: 'Notice is hereby given as follows.', minutes: 'Minutes of the meeting held on the above subject.', forwarding: 'Please find attached the document named above, forwarded for your information and action.' }[d.kind] || 'I write to you on the above subject.';
  const close = { memo: 'Please accord this matter the attention it deserves.', circular: 'Please bring the contents of this circular to the attention of all staff in your department.', notice: '' , minutes: '' }[d.kind] ?? 'Your assistance in this matter will be highly appreciated.';
  return [open, det, close].filter(Boolean).join('\n');
}
function wDraftAsk(d) {
  const kinds = CORR_KINDS.map(([, l]) => l);
  if (!d.kind) return { text: 'Sure. What are you writing?', follow: kinds.slice(0, 5) };
  if (!d.to) return { text: `${/^[aeiou]/i.test(CORR_KIND[d.kind]) ? 'An' : 'A'} ${CORR_KIND[d.kind].toLowerCase()}. Who does it go to?`, follow: d.kind === 'memo' || d.kind === 'circular' ? ['All Heads of Departments', 'The Principal Secretary', 'All staff, National Vaccines and Immunization Programme'] : ['The Director, KEMSA', 'The Chief Executive Officer, KMPDC', 'The County Director of Health, Nairobi'] };
  if (!d.subject) return { text: `To ${d.to}. What is it about? Give me the subject.`, follow: [] };
  if (!d.details) return { text: `Subject: ${d.subject}. What should it say? Give me the main points and I'll put them into the template.`, follow: ['Use a standard text'] };
  return null;
}
function wDraftShow(d) {
  const p = me(), ctx = { ref: 'Draft', date: new Date().toISOString(), to: d.to, subject: d.subject.toUpperCase(), body: toParas(d.body), signer: { name: p.fullName || p.name, title: p.title }, signed: false, org: '' };
  return { text: `Here is your draft, in the ${({ letter: 'official letter', memo: 'internal memo', circular: 'circular' })[CORR_TPL(d.kind)]} template. Check it, then open it to edit or send it to the Registry. You can also tell me what to change, for example "change the subject to …".`,
    html: `<div class="w-draft cw-prev"><div class="page"><div class="content">${tplHTML(CORR_TPL(d.kind), ctx)}</div></div></div>`,
    actions: [['wDraftOpen', 'pen', 'Open and edit'], ['wDraftSend', 'send', 'Send to the Registry'], ['wDraftKind', 'swap', 'Change the type']], follow: [] };
}
function wDraftStep(c, q) {
  const d = c.draft, t = q.trim();
  if (/^(cancel|stop|never ?mind)\b/i.test(t)) { c.draft = null; return { text: 'Okay, I have dropped that draft.', follow: wPrompts().map(x => x[1]).slice(0, 3) }; }
  if (d.ready) { /* changes to a finished draft */
    let m;
    if (/^change the type$/i.test(t)) return { text: 'Which type should it be?', follow: CORR_KINDS.map(([, l]) => l) };
    if (/^open and edit$|^show (it|the draft)$/i.test(t)) return wDraftShow(d);
    if ((m = t.match(/(?:change|set|make) the subject to\s+(.+)/i))) d.subject = m[1];
    else if ((m = t.match(/(?:change|send|address) (?:it |the recipient )?to\s+(.+)/i)) && !/subject|type|text/i.test(t)) d.to = m[1];
    else if ((m = t.match(/(?:make it|change (?:it|the type) to)\s+(?:an? )?(.+)/i)) && wKindOf(m[1])) d.kind = wKindOf(m[1]);
    else if ((m = t.match(/(?:add|also say)\s+(.+)/i))) d.body += '\n' + m[1][0].toUpperCase() + m[1].slice(1);
    else if ((m = t.match(/(?:change the text to|it should say|say)\s+(.+)/i))) { d.details = m[1]; d.body = wBody(d); }
    else if (CORR_KINDS.some(([k, l]) => l.toLowerCase() === t.toLowerCase())) d.kind = CORR_KINDS.find(([k, l]) => l.toLowerCase() === t.toLowerCase())[0];
    else if (/^(change|edit|fix|update)\b/i.test(t)) return { text: 'Tell me what to change: the subject, who it goes to, the type, or the text. For example "change the subject to …" or "add …".', follow: ['Change the type', 'Open and edit'] };
    else { c.draft = null; return null; } /* something else: answer it normally */
    return wDraftShow(d);
  }
  const step = !d.kind ? 'kind' : !d.to ? 'to' : !d.subject ? 'subject' : 'details';
  const byLabel = CORR_KINDS.find(([k, l]) => l.toLowerCase() === t.toLowerCase());
  if (step === 'kind') { d.kind = byLabel ? byLabel[0] : wKindOf(t); if (!d.kind) return { text: 'Which type is it?', follow: CORR_KINDS.map(([, l]) => l).slice(0, 5) }; wParseDraft(d, t); }
  else if (step === 'to') { const x = t.replace(/^to\s+/i, ''); d.to = x[0].toUpperCase() + x.slice(1); }
  else if (step === 'subject') { const x = t.replace(/^(about|subject[:]?|re[:]?)\s+/i, ''); d.subject = x[0].toUpperCase() + x.slice(1); }
  else d.details = /^use a standard text$/i.test(t) ? '' : t;
  const ask = wDraftAsk(d); if (ask) return ask;
  d.body = wBody(d); d.ready = true; return wDraftShow(d);
}
function wAnswer(q, c) {
  if (c && c.draft) { const r = wDraftStep(c, q); if (r) return r; }
  if (/\b(write|draft|start|create|prepare|compose)\b.*\b(correspondence|letter|memo|circular|savingram|notice|minutes)\b|^(new|start a new) correspondence/i.test(q)) {
    if (!wCanWrite()) return { text: 'Writing correspondence is not part of your role in EDRMS. Officers write letters and memos; the Registry records and sends them.', follow: wPrompts().map(x => x[1]).slice(0, 3) };
    c.draft = {}; wParseDraft(c.draft, q); const ask = wDraftAsk(c.draft); if (ask) return ask;
    c.draft.body = wBody(c.draft); c.draft.ready = true; return wDraftShow(c.draft);
  }
  {
  const f0 = wFacts(q); if (f0) return { ...f0, follow: wPrompts().map(x => x[1]).filter(x => x.toLowerCase() !== q.toLowerCase()).slice(0, 3) }; }
  const t = q.toLowerCase(), intent = wIntent(q), follow = wPrompts().map(x => x[1]).filter(x => x.toLowerCase() !== t).slice(0, 3);
  if (/^(hi|hello|hey|habari|good (morning|afternoon|evening))\b/.test(t) || /what can you do|help me|how do i use/.test(t))
    return { text: `Hello ${(me().fullName || me().name).split(' ')[0]}. I can find files, letters and documents, tell you what is waiting for you, and take you to the right screen. Try one of these:`, items: [], follow };
  if (role() === 'registry' && /open (a )?new file|new file|open a file/.test(t) && !/personnel/.test(t)) return { text: 'Tell me why the file is needed. A new subject goes to the Director, Records Management for approval; a full file simply opens its next volume.', nf: true, follow: [] };
  if (/request (a )?file|ask (the registry )?for a file|borrow a file/.test(t) && role() !== 'registry') return { text: 'Which file do you need, and why? The Registry gets your request straight away.', rq: true, follow: [] };
  if (/track (a )?file|file movement|movement of|where has .* been/.test(t) && !/register/.test(t)) { const moved = S.files.filter(f => !f.bulk && (f.movements || []).length).sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
    return { text: 'Search for the file by name or reference number, then pick it to see every movement – electronic and paper.', files: moved.slice(0, 12).map(f => f.id), track: true, sel: null, view: 'scroll', pg: 0, fq: null, follow }; }
  if (/physical file register|paper files?|handover|hand-?over|confirm (the )?files?/.test(t)) { const hs = S.handovers.filter(h => (h.toKind === 'officer' && h.to === meId()) || h.by === meId()).sort((a, b) => (b.sent || '').localeCompare(a.sent || ''));
    const mine = hs.filter(h => h.to === meId() && h.status === 'SENT');
    return { text: hs.length ? `${mine.length ? `${plural(mine.length, 'paper file')} ${mine.length === 1 ? 'is' : 'are'} waiting for you to confirm. ` : ''}Here are the paper files handed to you and by you.` : 'No paper files have been handed to you or by you.', items: hs.slice(0, 10).map(h => { const f = getFile(h.fileId) || {}; return { task: { t: 'ho', id: h.id }, kind: h.to === meId() ? 'Handed to you' : 'You handed', icon: 'archive', title: f.name || 'File', sub: `${h.to === meId() ? 'From ' + (person(h.by).fullName || person(h.by).name) : 'To ' + (h.toKind === 'room' ? h.room : person(h.to).fullName || person(h.to).name)} · ${h.status === 'SENT' ? 'Waiting for confirmation' : h.status === 'RECEIVED' ? 'Confirmed' : h.status === 'DISPUTED' ? 'Not received' : h.status.toLowerCase()} · ${ago(h.sent)}` }; }), intent: { go: '#/physical', label: 'Physical File Register', desc: 'Every paper file movement.' }, follow }; }
  if (role() === 'admin' && /create (a )?user|add (a )?user|new user/.test(t)) return { text: 'Fill in the new user\'s details. They sign in with this email address.', su: true, follow: [] };
  if (role() === 'admin' && /failed sign|security audit|blocked|sign-?in attempts/.test(t)) { const Y = ensureSys(), bad = Y.attempts.filter(a => a.status === 'bad' || a.status === 'blocked');
    const byIp = {}; bad.forEach(a => { (byIp[a.ip] = byIp[a.ip] || []).push(a); });
    return { text: bad.length ? `${plural(bad.length, 'failed sign-in')} from ${Object.keys(byIp).length} address${Object.keys(byIp).length === 1 ? '' : 'es'}. Block an address here if it looks like an attack.` : 'No failed sign-ins.', items: Object.entries(byIp).map(([ip, as]) => ({ task: { t: 'ip', id: ip }, kind: 'Failed sign-ins', icon: 'shield', title: `${ip} · ${plural(as.length, 'attempt')}`, sub: `${[...new Set(as.map(a => person(a.user).fullName || person(a.user).name))].join(', ')} · last ${ago(as[0].at)}${Y.blockedIps.includes(ip) ? ' · blocked' : ''}` })), intent: { go: '#/admin?tab=security', label: 'Security audit', desc: 'Every sign-in attempt.' }, follow }; }
  if (role() === 'admin' && /routing|roles?\b/.test(t)) { const Y = ensureSys();
    return { text: `${plural(Y.roles.length, 'role')}. Here is the routing job of each. Changing one affects where files and letters go for everyone in that role, so it opens in Roles & routing to edit.`, html: `<div class="w-tbl"><table><thead><tr><th>Role</th><th>Routing job</th><th>Lands on</th></tr></thead><tbody>${Y.roles.map(r => `<tr><td>${esc(r.name)}</td><td>${esc(r.routing)}</td><td>${esc(r.landing || '')}</td></tr>`).join('')}</tbody></table></div>`, intent: { go: '#/admin?tab=roles', label: 'Roles & routing', desc: 'Edit a routing job.' }, follow }; }
  if (/open (a |the )?(new )?personnel file|new personnel file/.test(t) && typeof isHrHead === 'function' && isHrHead())
    return { text: 'Give me the employee\'s details. A new employee\'s file opens straight away; if the old file is missing, I send it to the Director, HR to approve first.', pf: true, follow: [] };
  if (/\bupload|add a (letter|document)|record a letter|scan (a|the) (letter|document)/.test(t)) {
    const ups = wUploads(); if (!ups.length) return { text: 'Uploading is not part of your role in EDRMS. The Registry uploads and records documents.', follow };
    const pickK = /bulk|several|many|multiple|batch|folder/.test(t) ? 'bulk' : /e-?mail|inbox|outlook|mailbox/.test(t) ? 'email' : /officer/.test(t) ? 'officers' : /saga|agenc|parastatal|kemsa|kmpdc/.test(t) ? 'outside' : /\b(one|single|a letter|a document)\b/.test(t) && !/^upload a document$/.test(t) ? 'single' : '';
    const only = pickK && ups.find(u => u[0] === pickK);
    if (only) return { text: { single: 'Upload one letter or document: drop it in, check the details I read from it, and it is recorded in the Inward Register.', bulk: 'Upload several files at once. Each file becomes its own folio, and you check the details for each.', email: 'Connect your email and pick the attachments to bring in. Each one is recorded like an upload.', officers: 'Here you record correspondence that officers wrote and sent to the Registry.', outside: 'Here you record letters that came from SAGAs (state agencies).' }[pickK], choices: [only], follow };
    const hasO = ups.some(u => u[0] === 'officers'), hasS = ups.some(u => u[0] === 'outside');
    return { text: `You can upload a single document, upload several at once, or connect your email and bring in attachments.${hasO || hasS ? ` If it came from ${[hasO && 'an officer', hasS && 'a SAGA'].filter(Boolean).join(' or ')}, record it there.` : ''} Where is it from?`, choices: ups, follow: [] };
  }
  if (/how many|what('s| is) waiting|my queue|to do today|what do i have/.test(t)) {
    let n = 0; try { n = myQueue().length; } catch (e) {}
    return { text: n ? `You have ${plural(n, 'item')} waiting in My Queue.` : 'Nothing is waiting for you right now.', items: [{ kind: 'Queue', icon: 'inboxIn', title: 'My Queue', sub: 'Everything assigned to you', go: '#/queue' }], follow };
  }
  if (/where is|who has|trace|track/.test(t) && !/movement register/.test(t)) {
    const hits = wSearch(q.replace(/where is|who has|trace|track|the|file|now|\?/gi, ' ')).filter(x => x.file);
    if (hits.length) { const f = hits[0].file, h = typeof pfHolder === 'function' ? pfHolder(f) : null, st = (STAGES[f.stage] || STAGES.registry).label;
      return { text: `${f.name}: the electronic copy is ${st.toLowerCase()}. The paper file is ${h ? (h.status === 'SENT' ? `on its way to ${person(h.to).fullName || person(h.to).name}` : `with ${person(h.to).fullName || person(h.to).name}`) : `in ${f.room || f.location || 'the registry'}`}.`, items: hits.slice(0, 3), follow };
    }
  }
  if (intent) return { text: 'I can take you straight there.', items: [], intent, follow };
  const items = wSearch(q), files = items.filter(x => x.file), docs = items.filter(x => x.pick), letters = items.filter(x => x.kind === 'Letter'), others = items.filter(x => !x.file && !x.pick && x.kind !== 'Letter');
  const bare = /^(search|find|show)( for)?( a| my| the)? (files?|documents?)$/i.test(q.trim()), wantDoc = /\b(doc|document|letter|memo|folio|minute|report)s?\b/i.test(q);
  if (docs.length === 1 && (!files.length || wantDoc)) { const [fid, did] = docs[0].pick, f = getFile(fid), d = f.docs.find(x => x.id === did);
    return { text: `I found one document: “${d.title}”. It is folio ${d.folio} in the file ${f.name}.`, doc: [fid, did], items: letters, follow }; }
  if (docs.length > 1 && (!files.length || wantDoc)) return { text: `I found ${docs.length} documents for “${q}”. Pick one to see it and the file it is in.`, items: [...docs, ...letters], follow };
  const tot = wSearch.total || files.length, more = tot > files.length ? ` Showing the first ${files.length} – add more of the subject or reference to narrow it down.` : '';
  if (files.length) return { text: (bare ? `You have ${tot.toLocaleString()} files. Drag through them and pick one to look inside.` : files.length === 1 ? `I found the file ${files[0].file.name}.` : `I found ${tot.toLocaleString()} files for “${q}”. Drag through them and pick one to look inside.`) + more,
    files: files.map(x => x.file.id), sel: files.length === 1 ? files[0].file.id : null, view: 'scroll', pg: 0, items: [...docs, ...letters, ...others], follow };
  return { text: items.length ? `I found ${items.length} ${items.length === 1 ? 'match' : 'matches'} for “${q}”.` : `I couldn't find anything for “${q}”. Try a subject, a reference number or a P/NO.`, items, follow };
}
const wCard = (x, i) => x.pick ? `<button type="button" class="w-card w-hit" data-act="wPickDoc" data-f="${x.pick[0]}" data-d="${x.pick[1]}" style="--d:${i * 0.08}s"><span class="w-ic">${ic(x.icon)}</span><span class="w-k">${esc(x.kind)}</span><b>${esc(x.title)}</b><small>${esc(x.sub)}</small><span class="w-go">Preview ${ic('eye')}</span></button>` : `<a class="w-card w-hit" href="${x.go}" style="--d:${i * 0.08}s"><span class="w-ic">${ic(x.icon)}</span><span class="w-k">${esc(x.kind || 'Go to')}</span><b>${esc(x.title || x.label)}</b><small>${esc(x.sub || x.desc)}</small><span class="w-go">${x.task || x.fileId || x.title ? 'View in system' : 'Open'} ${ic('arrowR')}</span></a>`;
function wMsg(m) {
  if (m.who === 'me') return `<div class="w-msg me"><div class="w-bub">${esc(m.text)}</div></div>`;
  if (m.thinking) return `<div class="w-msg ai"><qbits-mascot state="searching" class="w-av w-av-search" label="Q-BITS is searching"></qbits-mascot><div class="w-ai"><p class="w-thinking">Looking through your records…</p>
    <div class="w-cards">${[0, 1, 2].map(i => `<div class="w-card w-ph" style="--d:${i * 0.12}s"><span class="w-ph-i"></span><span class="w-ph-l w1"></span><span class="w-ph-l w2"></span><span class="w-ph-l w3"></span></div>`).join('')}</div></div></div>`;
  const mi = (curChat()?.msgs || []).indexOf(m), its = m.items || [];
  const tasks = its.filter(x => x.task), cards = [...its.filter(x => !x.task), ...(m.intent && !m.files && !tasks.length ? [{ ...m.intent, kind: 'Go to', title: m.intent.label, sub: m.intent.desc }] : [])];
  const later = m.intent && (m.files || tasks.length) ? `${wVis(m.intent.go, `View ${m.intent.label} in system`)}` : '';
  return `<div class="w-msg ai"><qbits-mascot state="waiting" size="small" once class="w-av"></qbits-mascot><div class="w-ai"><p>${esc(m.text)}</p>
    ${m.pf ? wPfForm(m, mi) : ''}${m.su ? wSuForm(m, mi) : ''}${m.nf ? wNfForm(m, mi) : ''}${m.rq ? wRqForm(m, mi) : ''}${m.choices ? `<div class="w-choices">${m.choices.map(([k, i, l, d], n) => `<button type="button" class="w-choice" data-act="wUpload" data-k="${k}" style="--d:${n * 0.06}s"><span class="w-ic">${ic(i)}</span><span><b>${esc(l)}</b><small>${esc(d)}</small></span>${ic('arrowR')}</button>`).join('')}</div>` : ''}${m.doc ? wDocView(m.doc) : ''}${m.files ? wFileStrip(m, mi) : ''}
    ${m.html || ''}${m.actions && curChat()?.draft ? `<div class="w-acts">${m.actions.map(([a, i, l], k) => `<button class="btn ${k ? 'btn-light' : 'btn-primary'} btn-sm" data-act="${a}" data-chat="${esc(ui.welcome.chatId || '')}">${ic(i)} ${esc(l)}</button>`).join('')}</div>` : ''}
    ${tasks.length ? `<div class="w-tasks">${tasks.map(x => wTask(x, mi, its.indexOf(x))).join('')}</div>` : ''}
    ${cards.length ? `<div class="w-cards">${cards.map(wCard).join('')}</div>` : ''}${later}${m.more ? `<p class="w-more">and ${m.more} more – open the screen to see them all.</p>` : ''}
    ${m.follow && m.follow.length ? `<div class="w-follow">${m.follow.map(f => `<button class="w-fchip" data-act="wPrompt" data-q="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : ''}</div></div>`;
}

/* ---------- Uploading inside the chat: pick, Q-BITS reads it, you check the details, save ---------- */
function wEnsureChat(title) { let c = curChat(); if (!c) { c = { id: nid('wc'), title, at: new Date().toISOString(), msgs: [] }; wChats().unshift(c); ui.welcome.chatId = c.id; } return c; }
function wUplSync(u) { $$('.w-upl [data-m]').forEach(el => { const [n, k] = el.dataset.m.split(':'); if (u.metas[+n]) u.metas[+n][k] = el.value; }); const fs = $('#wu-file'); if (fs) u.fileId = fs.value; }
function wUplPanel() {
  const u = ui.welcome?.upl; if (!u) return '';
  const tabs = wUploads().filter(([k]) => ['single', 'bulk', 'email'].includes(k));
  const head = `<div class="w-upl-h"><span class="w-ic">${ic('upload')}</span><div><b>Upload with Q-BITS</b><small>${u.step === 'check' ? 'Check what I read, then save' : u.step === 'reading' ? 'Reading…' : 'Add the document – I read the details for you'}</small></div><button type="button" class="w-x" data-act="wUplClose" aria-label="Close upload">${ic('x')}</button></div>`;
  let body = '';
  if (u.step === 'pick') {
    body = `<div class="seg w-vseg w-upl-tabs" role="tablist">${tabs.map(([k, i, l]) => `<button type="button" role="tab" aria-selected="${u.tab === k}" class="${u.tab === k ? 'on' : ''}" data-act="wUplTab" data-k="${k}">${ic(i)} ${l}</button>`).join('')}</div>`
      + (u.tab === 'email' ? `<div class="w-mail">${MAILBOX.map(m => `<label class="w-mail-i"><input type="checkbox" data-change="wMailPick" value="${m.id}" ${u.files.some(x => x.id === m.id) ? 'checked' : ''}><span class="w-ic">${ic('mail')}</span><span><b>${esc(m.subject)}</b><small>${esc(m.from)} · ${esc(m.att)}</small></span></label>`).join('')}</div>`
        : `<label class="w-upl-drop" for="wu-in"><input type="file" id="wu-in" ${u.tab === 'bulk' ? 'multiple' : ''} accept=".pdf,.png,.jpg,.jpeg,.docx,.xlsx" hidden>${ic('upload')}<b>${u.tab === 'bulk' ? 'Drop several files here' : 'Drop the document here'}</b><small>or tap to choose · PDF, Word, Excel or a photo</small></label>`)
      + (u.files.length && u.tab !== 'email' ? `<ul class="w-upl-files">${u.files.map((x, n) => `<li>${ic('file')} <span>${esc(x.name)}</span><small>${x.kb ? x.kb + ' KB' : ''}</small><button type="button" class="w-x" data-act="wUplRemove" data-n="${n}" aria-label="Remove ${esc(x.name)}">${ic('x')}</button></li>`).join('')}</ul>` : '')
      + `<div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wUplRead" ${u.files.length ? '' : 'disabled'}>${ic('sparkles')} Read ${u.files.length > 1 ? plural(u.files.length, 'document') : 'the document'}</button></div>`;
  } else if (u.step === 'reading') {
    body = `<ol class="w-phases">${AI_PHASES(u.files.length > 1 ? plural(u.files.length, 'document') : '1 document').map((t, i) => `<li style="--d:${i * 0.4}s">${ic('check')} ${esc(t)}</li>`).join('')}</ol>`;
  } else {
    const conf = m => CONF_LEVELS.map(c => `<option ${m.confidentiality_level === c ? 'selected' : ''}>${c}</option>`).join('');
    const files = S.files.filter(ff => !ff.draft && ff.state !== 'Disposed' && !isFull(ff));
    body = u.metas.map((m, n) => `<div class="w-meta w-meta2"><div class="w-prevcol">${wUplPreview(u, n, m)}</div><div class="w-meta-r"><p class="w-meta-s">${ic('sparkles')} ${esc(m._summary)} <span>OCR ${m._ocr}%</span></p>
        <div class="w-meta-g">
          <div class="field wide"><label>Subject <span class="req">*</span></label><input class="input" data-m="${n}:subject" value="${esc(m.subject)}"></div>
          <div class="field"><label>From</label><input class="input" data-m="${n}:source_name" value="${esc(m.source_name)}" placeholder="Who sent it"></div>
          <div class="field"><label>Their reference</label><input class="input" data-m="${n}:sender_ref_no" value="${esc(m.sender_ref_no)}"></div>
          <div class="field"><label>Dated</label><input class="input" type="date" data-m="${n}:sender_ref_date" value="${esc(m.sender_ref_date)}"></div>
          <div class="field"><label>Received <span class="req">*</span></label><input class="input" type="date" data-m="${n}:date_received" value="${esc(m.date_received)}"></div>
          <div class="field"><label>Confidentiality</label><select class="select" data-m="${n}:confidentiality_level">${conf(m)}</select></div>
        </div></div></div>`).join('')
      + `<div class="w-meta-g w-meta-dest"><div class="field wide"><label for="wu-file">Where does it go?</label><select class="select" id="wu-file"><option value="">A new letter in the Inward Register (send for marking later)</option>${files.map(ff => `<option value="${ff.id}" ${u.fileId === ff.id ? 'selected' : ''}>Into ${esc(ff.name)} – ${esc(ff.ref)}</option>`).join('')}</select></div>
        <p class="w-hint">${u.fileId ? 'Filed straight into the file as the next folio.' : u.stamp ? 'Stamped – it can go to the Marking Officer once saved.' : 'It needs the Registry stamp before it can go for marking. Press Stamp on the preview.'}</p></div>`
      + `<div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wUplSave">${ic('check')} Save ${u.files.length > 1 ? plural(u.files.length, 'document') : ''}</button><button type="button" class="btn btn-light btn-sm" data-act="wUplClose">Cancel</button></div>`;
  }
  return `<section class="w-upl" aria-label="Upload">${head}${body}${u.err ? `<p class="w-upl-err" role="alert">${esc(u.err)}</p>` : ''}</section>`;
}
function wUplPreview(u, n, m) {
  const x = u.files[n], o = wObj[x.id], stamp = u.stamp && !u.fileId ? `<div class="w-stampmark" aria-label="Registry stamp"><b>REGISTRY</b><span>RECEIVED</span><span>${esc(fmtDay(m.date_received || new Date().toISOString()))}</span><small>STATE DEPT. FOR MEDICAL SERVICES</small></div>` : '';
  let pg;
  if (o && /pdf/.test(o.type)) pg = `<iframe class="w-prev-f" src="${o.url}#toolbar=0&navpanes=0&view=FitH" title="Preview of ${esc(x.name)}"></iframe>`;
  else if (o && /^image\//.test(o.type)) pg = `<img class="w-prev-f" src="${o.url}" alt="Preview of ${esc(x.name)}">`;
  else if (/\.(xlsx|xls|csv)$/i.test(x.name)) pg = `<div class="w-prev-x">${ic('file')}<b>${esc(x.name)}</b><small>Spreadsheet · opens in the file viewer once saved</small></div>`;
  else pg = `<div class="page"><div class="content">${tplHTML('letter', { ref: m.sender_ref_no, date: (m.sender_ref_date || '') + 'T09:00:00', to: 'The Principal Secretary, State Department for Medical Services', subject: (m.subject || '').toUpperCase(), body: toParas(LOREM), signer: { name: m.source_name || 'The sender', title: '' }, signed: false, org: m.source_name || '' })}</div></div>`;
  return `<div class="w-prev">${pg}${stamp}</div><div class="w-prev-acts"><span class="w-prev-n" title="${esc(x.name)}">${ic('file')} ${esc(x.name)}</span>${u.fileId ? '' : `<button type="button" class="btn ${u.stamp ? 'btn-light' : 'btn-primary'} btn-sm" data-act="wUplStamp">${ic('stamp')} ${u.stamp ? 'Remove stamp' : 'Stamp'}</button>`}</div>`;
}
const wObj = {};   /* preview links for files picked on this device (not saved) */
function wAddFiles(list) { const u = ui.welcome?.upl; if (!u || !list?.length) return; const arr = [...list].map(x => { const id = nid('up'); try { wObj[id] = { url: URL.createObjectURL(x), type: x.type }; } catch (e) {} return { id, name: x.name, kb: Math.max(1, Math.round(x.size / 1024)) }; });
  u.files = u.tab === 'bulk' ? [...u.files, ...arr] : arr.slice(0, 1); u.err = ''; render(); }
document.addEventListener('change', e => { if (e.target.id === 'wu-in') wAddFiles(e.target.files);
  if (e.target.dataset?.change === 'wMailPick') { const u = ui.welcome.upl, m = MAILBOX.find(x => x.id === e.target.value); u.files = e.target.checked ? [...u.files, { id: m.id, name: m.att, kb: 180 }] : u.files.filter(x => x.id !== m.id); u.err = ''; render(); } });
document.addEventListener('dragover', e => { if (e.target.closest?.('.w-upl-drop')) { e.preventDefault(); e.target.closest('.w-upl-drop').classList.add('over'); } });
document.addEventListener('dragleave', e => { e.target.closest?.('.w-upl-drop')?.classList.remove('over'); });
document.addEventListener('drop', e => { if (e.target.closest?.('.w-upl-drop')) { e.preventDefault(); wAddFiles(e.dataTransfer.files); } });
document.addEventListener('input', e => { if (e.target.closest?.('.w-upl') && e.target.dataset.m) wUplSync(ui.welcome.upl); });
document.addEventListener('change', e => { if (e.target.id === 'wu-file') { const u = ui.welcome.upl; wUplSync(u); render(); } });

/* Opening a personnel file in the chat (Head of HR Records) */
function wPfForm(m, mi) {
  if (m.pfDone) return wDoneCard(m.pfDone, '#/hrrecords?tab=files');
  if (curChat()?.msgs.indexOf(m) !== curChat()?.msgs.length - 1 && !m.pfLive) return '';
  return `<div class="w-form w-pf"><div class="w-meta-g"><div class="field"><label for="pf-pno">P/NO <span class="req">*</span></label><input class="input mono" id="pf-pno" data-change="hrPfPno" placeholder="e.g. 1231338"><span class="hint" id="pf-digit">The last digit decides the digit holder.</span></div>
    <div class="field"><label for="pf-name">Employee name <span class="req">*</span></label><input class="input" id="pf-name" placeholder="Full name"></div>
    <div class="field"><label for="pf-cadre">Job cadre <span class="req">*</span></label><input class="input" id="pf-cadre" list="pf-cadres" placeholder="e.g. Nursing Officer"><datalist id="pf-cadres">${JOB_CADRES.map(c => `<option value="${c}">`).join('')}</datalist></div>
    <div class="field"><label for="pf-desig">Designation</label><input class="input" id="pf-desig" placeholder="e.g. Nursing Officer II"></div>
    <div class="field wide"><label for="pf-why">Why are you opening it? <span class="req">*</span></label><select class="select" id="pf-why" data-change="hrPfWhy">${PF_REASONS.map((r, i) => `<option value="${i}">${r}</option>`).join('')}</select><span class="hint" id="pf-why-h">${PF_HINT(0)}</span></div>
    <div class="field wide" id="pf-miss" hidden><label for="pf-mnote">Where was it looked for? <span class="req">*</span></label><textarea class="textarea" id="pf-mnote" rows="2" placeholder="e.g. Digit 3 cabinet and the HR strongroom – not found"></textarea></div></div>
    <p class="form-err" id="pf-err" role="alert" hidden></p>
    <div class="w-acts"><button type="button" class="btn btn-primary btn-sm" id="pf-go" data-act="wPfGo" data-i="${mi}">${PF_BTN(0)}</button></div></div>`;
}

function wSuForm(m, mi) {
  if (m.suDone) return wDoneCard(m.suDone, '#/admin?tab=users');
  const Y = ensureSys(), fld = (k, l, req, extra = '') => `<div class="field"><label for="su-${k}">${l}${req ? ' <span class="req">*</span>' : ''}</label><input class="input" id="su-${k}" ${extra}></div>`;
  return `<div class="w-form"><div class="w-meta-g">${fld('first', 'First name', true)}${fld('other', 'Other names')}${fld('email', 'Email address', true, 'type="email" autocomplete="off"')}${fld('phone', 'Phone (optional)', false, 'type="tel" autocomplete="off"')}
    <div class="field wide"><label for="su-role">Role <span class="req">*</span></label><select class="select" id="su-role"><option value="">Choose a role…</option>${Y.roles.map(r => `<option>${esc(r.name)}</option>`).join('')}</select></div>
    <label class="w-chk"><input type="checkbox" id="su-2fa" checked> Require two-step sign-in (a code by email)</label></div><p class="form-err" id="su-err" role="alert" hidden></p>
    <div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wSuGo" data-i="${mi}">${ic('userPlus')} Create user</button></div></div>`;
}

/* Open a new file (Registry) and Request a file (officers), in the chat */
const wDoneCard = (t, go) => `<div class="w-task done"><span class="w-ic">${ic('checkCircle')}</span><div class="w-task-b"><b>${esc(t)}</b></div>${wVis(go)}</div>`;
function wNfForm(m, mi) {
  if (m.nfDone) return wDoneCard(m.nfDone, m.sel ? `#/file/${m.sel}` : '#/records?tab=requests');
  const leaves = FILE_PLAN.filter(([, r]) => r.split('/').length >= 4), full = S.files.filter(f => !f.draft && f.state === 'Open' && !f.nextVolId && !f.personnel).sort((a, b) => liveDocs(b).length - liveDocs(a).length).slice(0, 60);
  const why = m.nfWhy || 'new';
  return `<div class="w-form"><div class="seg w-vseg"><button type="button" class="${why === 'new' ? 'on' : ''}" data-act="wNfWhy" data-i="${mi}" data-v="new">${esc(OPEN_NEW)}</button><button type="button" class="${why === 'full' ? 'on' : ''}" data-act="wNfWhy" data-i="${mi}" data-v="full">${esc(OPEN_FULL())}</button></div>
    ${why === 'new' ? `<div class="field"><label for="wn-ref">Subject from the file plan <span class="req">*</span></label><input class="input" id="wn-ref" list="wn-plan" placeholder="Type a subject or reference, e.g. KEMSA or SDMS/ADM/1/1/9"><datalist id="wn-plan">${leaves.map(([n, r]) => `<option value="${esc(r)} — ${esc(n)}">`).join('')}</datalist></div>
      <div class="field"><label for="wn-name">File name (optional)</label><input class="input" id="wn-name" placeholder="Leave empty to use the subject's name"></div>
      <p class="err" id="wn-err" hidden></p><div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wNfGo" data-i="${mi}">${ic('send')} Send for approval</button></div>`
    : `<div class="field"><label for="wn-file">The file that is full <span class="req">*</span></label><select class="select" id="wn-file"><option value="">Choose the file…</option>${full.map(f => `<option value="${f.id}">${esc(f.ref)} — ${esc(f.name)} · Vol. ${esc(f.vol)} · ${liveDocs(f).length} folios</option>`).join('')}</select><span class="hint">The next volume opens straight away – no approval is needed.</span></div>
      <p class="err" id="wn-err" hidden></p><div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wNfGo" data-i="${mi}">${ic('folderPlus')} Open the next volume</button></div>`}</div>`;
}
function wRqForm(m, mi) {
  if (m.rqDone) return wDoneCard(m.rqDone, '#/access');
  const fs = S.files.filter(f => !f.draft && f.state !== 'Disposed' && !f.personnel && !f.bulk).concat(S.files.filter(f => f.bulk && !f.personnel).slice(0, 300));
  return `<div class="w-form"><div class="field"><label for="wr-file">File <span class="req">*</span></label><input class="input" id="wr-file" list="wr-files" placeholder="Type the name or reference number"><datalist id="wr-files">${fs.map(f => `<option value="${esc(f.ref)} — ${esc(f.name)}">`).join('')}</datalist></div>
    <div class="field"><label for="wr-why">Why do you need it? <span class="req">*</span></label><textarea class="textarea" id="wr-why" rows="2" placeholder="e.g. To prepare the response to KEMSA"></textarea></div>
    <div class="field"><label for="wr-days">For how long?</label><select class="select" id="wr-days">${[3, 7, 14, 30].map(d => `<option value="${d}" ${d === 7 ? 'selected' : ''}>${d} days</option>`).join('')}</select></div>
    <p class="err" id="wr-err" hidden></p><div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wRqGo" data-i="${mi}">${ic('send')} Send request</button></div></div>`;
}
const wFileFromInput = v => { const ref = String(v || '').split(' — ')[0].trim().toLowerCase(); return S.files.find(f => f.ref.toLowerCase() === ref) || S.files.find(f => (f.ref + ' — ' + f.name).toLowerCase() === String(v).toLowerCase()); };
/* movements of a file, electronic and paper, newest first */
function wTrackHTML(f) {
  const ev = [...(f.movements || []).map(m => ({ at: m.date, t: `${person(m.from).fullName || person(m.from).name} → ${m.to === 'registry' ? 'the Registry' : person(m.to).fullName || person(m.to).name}`, k: 'Electronic', i: 'send', note: m.note })),
    ...S.handovers.filter(h => h.fileId === f.id).map(h => ({ at: h.sent, t: `Paper file: ${person(h.by).fullName || person(h.by).name} → ${h.toKind === 'room' ? h.room : person(h.to).fullName || person(h.to).name}`, k: h.status === 'RECEIVED' ? 'Paper · confirmed' : h.status === 'DISPUTED' ? 'Paper · not received' : 'Paper · waiting', i: 'archive', note: h.purpose }))]
    .sort((a, b) => (b.at || '').localeCompare(a.at || ''));
  return `<div class="w-track"><p class="w-track-h">${ic('swap')} Movements · now ${esc((STAGES[f.stage] || STAGES.registry).label.toLowerCase())}${f.cabinet ? ` · paper file in ${esc(f.room || 'the Registry')}, ${esc(f.cabinet)}${f.shelf ? ', ' + esc(f.shelf) : ''}` : ''}</p>
    ${ev.length ? `<ol>${ev.map(e => `<li><span class="w-ic">${ic(e.i)}</span><span><b>${esc(e.t)}</b><small>${esc(e.k)} · ${esc(fmtDT ? fmtDT(e.at) : ago(e.at))}${e.note ? ' · ' + esc(e.note) : ''}</small></span></li>`).join('')}</ol>` : '<p class="muted">This file has not moved yet.</p>'}${wVis(role() === 'registry' ? '#/movements' : `#/file/${f.id}`, role() === 'registry' ? 'View in File Movement Register' : 'View in system')}</div>`;
}

/* History: a line from the chat, and a preview when a document or file was involved */
function wChatSnip(c) { const m = c.msgs.find(x => x.who === 'ai' && !x.thinking && x.text); return m ? m.text.replace(/\s+/g, ' ').slice(0, 90) : 'New chat'; }
function wChatPrev(c) {
  for (let i = c.msgs.length - 1; i >= 0; i--) { const m = c.msgs[i];
    if (m.doc) { const f = getFile(m.doc[0]), d = f && f.docs.find(x => x.id === m.doc[1]); if (d) return `<div class="w-hl-p w-hl-doc">${pageHTML(f, d)}</div>`; }
    const lt = (m.items || []).find(x => x.task && x.task.t === 'letter' && /saved/i.test(m.text || '')); if (lt) { const l = getLetter(lt.task.id); if (l) return `<div class="w-hl-p w-hl-doc">${pageHTML(letterFile(l), letterDoc(l))}</div>`; }
    const fid = m.sel || (m.files && m.files.length === 1 ? m.files[0] : null), f = fid && getFile(fid); if (f) return `<div class="w-hl-p w-hl-file">${coverHTML(f, 2)}</div>`; }
  return '';
}

/* ---------- Doing the work inside the chat ---------- */
/* Run a system action without leaving the chat: its own screen change is skipped, the chat re-draws */
function wDo(act, data) { window.__wStay = true; try { ACT[act]({ dataset: data }); } finally { window.__wStay = false; } }
const wFormKey = (mi, ii, k) => `${mi}:${ii}:${k}`;
const wOpenForm = (mi, ii, k) => ui.welcome.form === wFormKey(mi, ii, k);
function wFormHTML(k, id, mi, ii, f) {
  const sub = (label, icon = 'check') => `<div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wSubmit" data-k="${k}" data-id="${id}" data-i="${mi}" data-ii="${ii}">${ic(icon)} ${label}</button><button type="button" class="btn btn-light btn-sm" data-act="wForm" data-i="${mi}" data-ii="${ii}" data-k="">Cancel</button></div>`;
  const ta = (fid, label, ph) => `<div class="field"><label for="${fid}">${label} <span class="req">*</span></label><textarea class="textarea" id="${fid}" rows="2" placeholder="${ph}"></textarea></div>`;
  const sel = (fid, label, opts) => `<div class="field"><label for="${fid}">${label}</label><select class="select" id="${fid}">${opts}</select></div>`;
  const body = {
    markLetter: () => sel('lm-to', me().registry === 'hr' ? 'Mark to (HR officer)' : 'Action Officer', me().registry === 'hr' ? peopleOpts(p => p.role === 'action' && p.registry === 'hr', 'hrtrain') : peopleOpts(p => p.role === 'action', 'virah')) + ta('lm-ins', 'Instruction', 'e.g. Please handle and advise') + sub('Mark and sign', 'stamp'),
    markFile: () => sel('mk-to', 'Action Officer', peopleOpts(p => p.role === 'action', 'virah')) + ta('mk-ins', 'Instruction', 'e.g. Please handle') + sub('Mark and return to the Registry', 'stamp'),
    declineAccess: () => ta('acc-why', 'Why are you declining?', 'e.g. The file is with the Auditor until Friday') + '<p class="err" id="acc-err" hidden></p>' + sub('Decline', 'x'),
    reject: () => ta('ap-note', 'Why are you rejecting it?', 'Say what needs to change') + '<p class="err" id="ap-err" hidden></p>' + sub('Reject', 'x'),
    sendFile: () => sel('sd-to', 'Officer to see', peopleOpts(p => p.role === 'action', f?.markedTo || 'virah')) + `<div class="field"><label for="sd-note">Minute (optional)</label><textarea class="textarea" id="sd-note" rows="2" placeholder="e.g. For your action, please"></textarea></div>` + sub('Send the file', 'send'),
    sendMark: () => { const l = getLetter(id), stamped = l && normMarks(letterDoc(l).marks)?.stamp?.on; return stamped ? sel('ls-to', 'Marking Officer', '<option value="">Choose the office…</option>' + peopleOpts(p => p.role === 'marking', 'vera')) + `<div class="field"><label for="ls-note">Note (optional)</label><textarea class="textarea" id="ls-note" rows="2" placeholder="e.g. Urgent – reply needed by Friday"></textarea></div><p class="err" id="ls-err" hidden></p>` + sub('Send for marking', 'send')
      : `<p class="err">This letter has no Registry stamp yet, and it cannot go for marking without one.</p><div class="w-acts"><button type="button" class="btn btn-primary btn-sm" data-act="wSubmit" data-k="stampIt" data-id="${id}" data-i="${mi}" data-ii="${ii}">${ic('stamp')} Stamp it now</button></div>`; },
    fileLetter: () => { const l = getLetter(id), fs = S.files.filter(ff => !ff.draft && ff.state !== 'Disposed' && (l.registry === 'hr' ? ff.registry === 'hr' : ff.registry !== 'hr'));
      return `<p class="w-hint">Marked to ${esc(person(l.marking?.to).fullName || person(l.marking?.to).name || '')}: “${esc(l.marking?.ins || '')}”</p>` + sel('lf-file', 'File it into', '<option value="">Choose the file…</option>' + fs.map(ff => `<option value="${ff.id}">${esc(ff.name)} – ${esc(ff.ref)}</option>`).join('')) + sub('File it', 'folder'); },
    sendAction: () => { const l = getLetter(id); return sel('ls-to', 'Action Officer', peopleOpts(p => p.role === 'action', l?.marking?.to || 'virah')) + `<div class="field"><label for="ls-note">Minute (optional)</label><textarea class="textarea" id="ls-note" rows="2" placeholder="e.g. Follow the marking instruction"></textarea></div><p class="err" id="ls-err" hidden></p>` + sub('Send the whole file', 'send'); },
    minute: () => ta('wm-text', 'Minute', 'Write your minute on the latest folio') + sub('Add minute', 'penLine'),
    done: () => ta('dn-note', 'Closing minute', 'e.g. Response sent. File may be put away.') + sub('Return to the Registry', 'undo'),
    missing: () => ta('dm-note', 'Where did you look?', 'e.g. Room 4, cabinet B, shelf 2 – not there') + '<p class="err" id="dm-err" hidden></p>' + sub('Mark missing', 'info'),
  }[k];
  return body ? `<div class="w-form">${body()}</div>` : '';
}
function wTask(x, mi, ii) {
  const t = x.task, r = role(), b = (label, icon, act, extra = '', primary) => `<button type="button" class="btn ${primary ? 'btn-primary' : 'btn-light'} btn-sm" data-act="${act}" data-i="${mi}" data-ii="${ii}" data-id="${t.id}" ${extra}>${ic(icon)} ${label}</button>`;
  const form = k => b(k === 'reject' ? 'Reject…' : k === 'markLetter' ? 'Mark…' : k === 'missing' ? 'Mark missing…' : k, k === 'reject' ? 'x' : k === 'missing' ? 'info' : 'stamp', 'wForm', `data-k="${k}"`, k === 'markLetter');
  let acts = '', extra = '';
  if (!x.done) {
    if (t.t === 'letter') { const l = getLetter(t.id); acts = b(x.reading ? 'Hide' : 'Read', 'eye', 'wRead') + (l && l.stage === 'marking' && r === 'marking' ? form('markLetter') : '') + (l && l.stage === 'registry' && r === 'registry' ? b('Send for marking…', 'send', 'wForm', 'data-k="sendMark"', true) : '') + (l && l.stage === 'marked' && r === 'registry' ? b('File it…', 'folder', 'wForm', 'data-k="fileLetter"', true) : '') + (l && l.stage === 'filed' && r === 'registry' && l.marking ? b('Send to the Action Officer…', 'send', 'wForm', 'data-k="sendAction"', true) : '');
      if (x.reading && l) { const ld = letterDoc(l); extra = `<div class="w-read">${pageHTML(letterFile(l), ld)}</div>`; } }
    if (t.t === 'approval') acts = b('Approve', 'check', 'wQuick', 'data-k="approve"', true) + form('reject');
    if (t.t === 'access') acts = b('Grant', 'check', 'wQuick', 'data-k="grant"', true) + b('Decline…', 'x', 'wForm', 'data-k="declineAccess"');
    if (t.t === 'sop') { const f = getFile(t.id), n = (f && f.sopReminders || []).length; acts = n >= 3 ? (f.sopEscalated ? '' : b('Escalate to the supervisor', 'arrowUp', 'wQuick', 'data-k="sopEscalate"', true)) : b(`Send reminder (${n + 1} of 3)`, 'bell', 'wQuick', 'data-k="sopRemind"', true); }
    if (t.t === 'ho') { const h = S.handovers.find(x => x.id === t.id); acts = h && h.to === meId() && h.status === 'SENT' ? b('I have it', 'check', 'wQuick', 'data-k="hoYes"', true) + b("I don't have it", 'x', 'wQuick', 'data-k="hoNo"') : ''; }
    if (t.t === 'ip') acts = ensureSys().blockedIps.includes(t.id) ? b('Unblock', 'undo', 'wQuick', 'data-k="unblock"') : b('Block this address', 'lock', 'wQuick', 'data-k="block"', true);
    if (t.t === 'dreq') acts = b('Hand to Head of HR', 'send', 'wQuick', 'data-k="hand"', true) + form('missing');
  }
  const open = ['markLetter', 'reject', 'missing', 'sendMark', 'fileLetter', 'sendAction', 'declineAccess'].find(k => wOpenForm(mi, ii, k));
  return `<div class="w-task ${x.done ? 'done' : ''}"><span class="w-ic">${ic(x.done ? 'checkCircle' : x.icon)}</span><div class="w-task-b"><span class="w-k">${esc(x.kind)}</span><b>${esc(x.title)}</b><small>${esc(x.sub || '')}</small>
    ${x.done ? `<p class="w-done">${ic('check')} ${esc(x.done)}</p>` : `<div class="w-acts">${acts}</div>`}${extra}${open ? wFormHTML(open, t.id, mi, ii) : ''}</div>${wVis(wTaskGo(x))}</div>`;
}
/* actions on the file being looked at in the chat */
function wFileActs(f, m, mi) {
  const r = role(), mine = f.withUser === meId(), ks = [];
  if (r === 'registry' && ['registry', 'returned_marking', 'returned_action'].includes(f.stage)) ks.push(['sendFile', 'send', 'Send to an officer…']);
  if (r === 'marking' && f.stage === 'marking' && mine) ks.push(['markFile', 'stamp', 'Mark…']);
  if (r === 'action' && ['action', 'delegated'].includes(f.stage) && mine) ks.push(['minute', 'penLine', 'Add a minute…'], ['done', 'undo', 'Return to the Registry…']);
  if (m.fdone && m.fdone[f.id]) return `<p class="w-done">${ic('check')} ${esc(m.fdone[f.id])}</p>`;
  if (!ks.length) return '';
  const open = ks.find(([k]) => wOpenForm(mi, 'v', k));
  return `<div class="w-acts w-facts">${ks.map(([k, i, l], n) => `<button type="button" class="btn ${n ? 'btn-light' : 'btn-primary'} btn-sm" data-act="wForm" data-i="${mi}" data-ii="v" data-k="${k}">${ic(i)} ${l}</button>`).join('')}</div>${open ? wFormHTML(open[0], f.id, mi, 'v', f) : ''}`;
}

/* The + in the Q-BITS box: the same ways to upload as the Upload page, for this role */
function wUploads() {
  if (['admin', 'digit'].includes(role())) return [];
  const list = [['single', 'file', 'Single document', 'One letter or document'], ['bulk', 'layers', 'Bulk upload', 'Several files, each its own folio'], ['email', 'mail', 'From email', 'Attachments from a mailbox']];
  if (role() === 'registry') { list.push(['officers', 'users', 'From officers', 'Correspondence officers wrote']); if (!(typeof isHrHead === 'function' && isHrHead())) list.push(['outside', 'globe', 'From SAGAs', 'Letters from state agencies']); }
  return list;
}
function wPlusMenu(open) { const m = $('.w-upmenu'), b = $('.w-plus'); if (!m || !b) return; m.hidden = !open; b.setAttribute('aria-expanded', open); b.classList.toggle('on', open); if (open) m.querySelector('button')?.focus(); }
document.addEventListener('click', e => { if ($('.w-upmenu:not([hidden])') && !e.target.closest('.w-upmenu, .w-plus')) wPlusMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('.w-upmenu:not([hidden])')) { wPlusMenu(false); $('.w-plus')?.focus(); } });
/* ---------- Search results: one document shown with its file; files to drag through and look inside ---------- */
function wDocView([fid, did]) {
  const f = getFile(fid), d = f && f.docs.find(x => x.id === did); if (!d) return '';
  const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : '';
  return `<div class="w-doc"><div class="w-doc-pg">${pageHTML(f, d)}</div>
    <div class="w-doc-info"><span class="w-k">Document</span><h4>${esc(d.title)}</h4>${wVis(`#/file/${f.id}/doc/${d.id}`)}
      <dl>${row('In file', `<a href="#/file/${f.id}/doc/${d.id}">${esc(f.name)}</a><small>${esc(f.ref)} · Vol. ${esc(f.vol)}</small>`)}${row('Folio', esc(d.folio))}${row('From', esc(d.from || ''))}${row('To', esc(d.to || ''))}
        ${row('Date', fmtDay(d.date))}${row('Type', esc((d.kind || '').replace(/^./, c => c.toUpperCase())))}${row('Pages', esc(String(d.pages || 1)))}${row('EDMS no.', `<span class="mono">${esc(d.edms || '')}</span>`)}
        ${row('File is', esc((STAGES[f.stage] || STAGES.registry).label))}${row('Confidentiality', esc(f.confidentiality || ''))}</dl>
      <div class="w-acts"><a class="btn btn-primary btn-sm" href="#/file/${f.id}/doc/${d.id}">${ic('eye')} Open in the file</a><a class="btn btn-light btn-sm" href="#/file/${f.id}">${ic('folder')} Go to file</a></div></div></div>`;
}
/* The same file card as on Registries & Files (cover colour, stage, reference, registry, folios), but tapping it looks inside */
const wFileCard = (f, m, mi) => fileCard(f)
  .replace(/<article class="fcard" data-href="[^"]*"[^>]*>/, `<article class="fcard w-fc ${m.sel === f.id ? 'on' : ''}" data-act="wPickFile" data-i="${mi}" data-id="${f.id}" role="option" aria-selected="${m.sel === f.id}" tabindex="0" aria-label="${esc(f.name)}">`)
  .replace(/<button class="star[^"]*"[\s\S]*?<\/button>/, '').replace(/<button class="menu"[\s\S]*?<\/button>/, '');
const wFilesLink = m => `<button type="button" class="w-later w-filesgo" data-act="wFilesGo" data-q="${esc(m.fq || '')}">${ic('folders')} Go to Registries &amp; Files${m.fq ? ` with “${esc(m.fq)}”` : ''}</button>`;
function wFileStrip(m, mi) {
  const fs = m.files.map(getFile).filter(Boolean), sel = m.sel && getFile(m.sel);
  const find = `<form class="w-fsearch" data-i="${mi}" role="search"><label class="w-fs-in">${ic('search')}<input id="wfs-${mi}" value="${esc(m.fq || '')}" placeholder="Search by name or reference number, e.g. SDMS/ADM/…" aria-label="Search files by name or reference number" autocomplete="off"></label><button class="btn btn-primary btn-sm" type="submit">${ic('search')} Search</button></form>${m.fq != null ? `<p class="w-fs-n">${m.ftotal ? `${m.ftotal.toLocaleString()} ${m.ftotal === 1 ? 'file' : 'files'} for “${esc(m.fq)}”${m.ftotal > fs.length ? ` – showing the first ${fs.length}` : ''}` : `No files for “${esc(m.fq)}”. Try part of the name or the start of the reference.`}</p>` : ''}`;
  const strip = find + `<div class="w-strip ${fs.length > 4 ? 'two' : ''}" role="listbox" aria-label="Files – drag to see more">${fs.map(f => wFileCard(f, m, mi)).join('')}</div>
    ${fs.length > 1 ? `<p class="w-strip-hint">${ic('swap')} Drag or scroll sideways · tap a file to look inside</p>` : ''}`;
  if (!sel) return strip + wFilesLink(m);
  const docs = liveDocs(sel).slice().sort(byFolio), n = docs.length, pg = Math.min(m.pg || 0, Math.max(0, n - 1)), flip = m.view === 'flip';
  const body = !n ? '<p class="muted">This file has no folios yet.</p>' : flip
    ? `<div class="w-flip"><button type="button" class="w-flip-nav" data-act="wPg" data-i="${mi}" data-d="-1" ${pg ? '' : 'disabled'} aria-label="Previous folio">${ic('chevL')}</button>
        <div class="w-flip-pg" style="--dir:${m.dir || 1}" key="${pg}">${pageHTML(sel, docs[pg])}</div>
        <button type="button" class="w-flip-nav" data-act="wPg" data-i="${mi}" data-d="1" ${pg < n - 1 ? '' : 'disabled'} aria-label="Next folio">${ic('chevR')}</button></div>
       <p class="w-flip-c">Folio ${esc(docs[pg].folio)} · ${esc(docs[pg].title)} <span>${pg + 1} of ${n}</span></p>`
    : `<div class="w-scrollv">${docs.map(d => `<div class="w-sp"><p>Folio ${esc(d.folio)} · ${esc(d.title)}</p>${pageHTML(sel, d)}</div>`).join('')}</div>`;
  return strip + `<div class="w-viewer"><div class="w-vh"><span><b>${esc(sel.name)}</b><small>${esc(sel.ref)} · Vol. ${esc(sel.vol)} · ${plural(n, 'folio')} · ${esc((STAGES[sel.stage] || STAGES.registry).label)}</small></span>
      <span class="seg w-vseg" role="group" aria-label="View as"><button type="button" class="${flip ? '' : 'on'}" data-act="wView" data-i="${mi}" data-v="scroll">${ic('scrollDown')} Scroll</button><button type="button" class="${flip ? 'on' : ''}" data-act="wView" data-i="${mi}" data-v="flip">${ic('book')} Flip</button></span>
      </div>${wFileActs(sel, m, mi)}${m.track ? wTrackHTML(sel) : ''}${body}${wVis(`#/file/${sel.id}`, 'View this file in system')}</div>` + wFilesLink(m);
}
/* drag the file strip with a mouse; a drag is not a click */
let wDrag = null;
document.addEventListener('pointerdown', e => { const st = e.target.closest('.w-strip'); if (!st || e.pointerType !== 'mouse') return; wDrag = { st, x: e.clientX, left: st.scrollLeft, moved: false }; });
document.addEventListener('pointermove', e => { if (!wDrag) return; const dx = e.clientX - wDrag.x; if (Math.abs(dx) > 5) { wDrag.moved = true; wDrag.st.classList.add('dragging'); } if (wDrag.moved) wDrag.st.scrollLeft = wDrag.left - dx; });
document.addEventListener('pointerup', () => { if (!wDrag) return; const d = wDrag; setTimeout(() => d.st.classList.remove('dragging'), 0); if (d.moved) { const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => document.removeEventListener('click', stop, { capture: true }), 50); } wDrag = null; });
function wMsgSet(i, fn) { const c = curChat(), m = c && c.msgs[+i]; if (!m) return; const st = $$('.w-strip')[0] ? [...$$('.w-strip')].map(x => x.scrollLeft) : []; fn(m); save(); render();
  $$('.w-strip').forEach((x, k) => { if (st[k] != null) x.scrollLeft = st[k]; }); }

function viewWelcome() {
  const p = me(), W = ui.welcome = ui.welcome || { q: '', chatId: null }, first = (p.fullName || p.name).split(' ')[0];
  if (W.hist === undefined) { const wide = innerWidth > 980; let v = null; try { v = localStorage.getItem('edrms-hist'); } catch (e) {} W.hist = wide ? v !== '0' : false; }
  const chat = curChat(), anim = !W.seen; W.seen = true;
  const roleTag = `<span class="role-pill">${esc(p.title)}</span>`;
  const where = [(p.dept || regName(p.registry) || '').replace(/^Ministry of Health\s*[-–]\s*/i, ''), 'Ministry of Health'].filter(Boolean).join(' · ');
  const notes = myNotifs().slice(0, 5), chats = wChats().slice(0, 12), log = myLog().slice(0, 14);
  const ups = wUploads();
  const plus = ups.length ? `<button type="button" class="w-plus" data-act="wPlus" aria-haspopup="menu" aria-expanded="false" aria-label="Upload" title="Upload">${ic('plus')}</button>` : `<span class="w-s-ic">${ic('sparkles')}</span>`;
  const menu = ups.length ? `<div class="w-upmenu" role="menu" hidden><p>Upload</p>${ups.map(([k, i, l, d]) => `<button type="button" role="menuitem" data-act="wUpload" data-k="${k}"><span class="w-ic">${ic(i)}</span><span><b>${l}</b><small>${d}</small></span></button>`).join('')}</div>` : '';
  const seat = `<form class="w-seat" role="search">${menu}<label class="w-search">${plus}<span class="sr">Ask Q-BITS</span>
      <input id="w-q" type="search" autocomplete="off" enterkeyhint="send" placeholder="${chat ? 'Ask a follow-up…' : 'Ask Q-BITS or search a file, letter or reference'}"><button class="w-send" type="submit" aria-label="Send">${ic('arrowUp')}</button></label>
      <qbits-mascot state="resting" look="glass" class="w-mascot w-m-rest"></qbits-mascot><qbits-mascot state="searching" class="w-m-search"></qbits-mascot>${chat ? `<button type="button" class="w-down" data-act="wDown" aria-label="Back to the latest message" title="Back to the latest message">${ic('scrollDown')}</button>` : ''}</form>`;
  const hero = `<section class="w-hero">
      <h1 class="w-hello"><span>Hello,</span> <span class="w-name">${esc(first)}</span> ${roleTag}</h1>
      <p class="w-role">${esc(where)}</p>
      <h2 class="w-ask">What can Q-BITS help you with today?</h2>${seat}${wUplPanel()}
      <div class="w-start"><div class="w-start-h">${ic('sparkles')} Start here</div>
        <div class="w-chips">${wPrompts().map(([i, l, d]) => `<button class="w-chip" data-act="wPrompt" data-q="${esc(l)}"><span class="w-ic">${ic(i)}</span><span><b>${esc(l)}</b><small>${esc(d)}</small></span></button>`).join('')}</div></div>
    </section>`;
  const thread = chat ? `<section class="w-chat"><div class="w-chat-h"><button class="w-clear w-newchat" data-act="wNew">${ic('plus')} New chat</button></div>
      <div class="w-thread" id="w-thread">${chat.msgs.map(wMsg).join('')}${wUplPanel()}</div>${seat}</section>` : '';
  const hist = `<aside class="w-hist ${W.hist ? 'open' : ''}" aria-label="History">
      <button class="w-hist-t" data-act="wHist" aria-expanded="${W.hist}" title="${W.hist ? 'Collapse history' : 'Show history'}">${ic(W.hist ? 'chevR' : 'clock')}<span>${W.hist ? 'Hide' : 'History'}</span></button>
      <div class="w-hist-b"><div class="w-hist-h"><h3>Chat history</h3></div>
        <label class="w-hs">${ic('search')}<input id="w-hq" value="${esc(W.hq || '')}" placeholder="Search…" aria-label="Search chat history" autocomplete="off"></label>
        ${(() => { const list = chats.filter(c => !W.hq || (c.title + ' ' + wChatSnip(c)).toLowerCase().includes(W.hq.toLowerCase()));
          return list.length ? `<ul class="w-hl2">${list.map(c => `<li><div role="button" tabindex="0" class="w-hl-i ${c.id === W.chatId ? 'on' : ''}" data-act="wOpen" data-id="${c.id}"><b>${esc(c.title)}</b><small class="w-hl-s">${esc(wChatSnip(c))}</small>${wChatPrev(c)}<small class="w-hl-t">${ago(c.at)}</small></div></li>`).join('')}</ul>` : `<p class="muted">${W.hq ? 'No chats match.' : 'Your chats will show here.'}</p>`; })()}
        <button class="btn w-hist-new" data-act="wNew">${ic('plus')} Create new chat</button>
        </div></aside>`;
  const busy = !!(chat && chat.msgs.some(m => m.thinking));
  return `<div class="welcome${anim ? ' w-anim' : ''}${chat ? ' has-chat' : ''}${W.hist ? ' hist-open' : ''}${busy ? ' w-busy' : ''}${W.idle && !busy ? ' w-idle' : ''}">
    <header class="w-top">${chat ? `<div class="w-top-hello">Hello, ${esc(first)} ${roleTag}</div>` : ''}<div class="w-brand" ${chat ? 'hidden' : ''}><img src="assets/coat-of-arms.png" alt="Republic of Kenya" width="44" height="40"><span><b>Ministry of Health</b><small>Q-BITS EDRMS</small></span></div>
      <div class="w-top-r"><div class="ph-icons w-icons"><button class="ph-ic" data-act="openNotifs" aria-label="Notifications">${ic('bell')}${unread() ? `<span class="badge">${unread()}</span>` : ''}</button></div><button class="btn w-sys" data-act="wGo">${ic('grid')} Go to system</button><button class="avatar-btn" data-act="acctMenu" aria-label="Account">${avatar(meId())}</button></div></header>
    <div class="w-body"><div class="w-mainc">${chat ? thread : hero}</div>${hist}</div>
  </div>`;
}
function wRun(q) {
  const W = ui.welcome; q = (q || '').trim(); if (!q) return;
  let c = curChat(); if (!c) { c = { id: nid('ch'), title: q.length > 42 ? q.slice(0, 40) + '…' : q, at: new Date().toISOString(), msgs: [] }; wChats().unshift(c); W.chatId = c.id; }
  c.at = new Date().toISOString(); c.msgs.push({ who: 'me', text: q }); const tk = nid('tk'); c.msgs.push({ who: 'ai', thinking: true, tk });
  logAct(`Asked Q-BITS: “${q.length > 34 ? q.slice(0, 32) + '…' : q}”`, '#home', 'sparkles');
  save(); render(); wScroll();
  setTimeout(() => { const ch = wChats().find(x => x.id === c.id); if (!ch) return; const i = ch.msgs.findIndex(m => m.tk === tk); if (i < 0) return;
    ch.msgs[i] = { who: 'ai', ...wAnswer(q, ch) }; save(); if (parseHash().parts[0] === 'home') { render(); wScroll(); } }, c.draft || /correspondence|letter|memo|circular/i.test(q) ? 900 : 1700);
}
const wScroll = () => setTimeout(() => { const t = $('#w-thread'); if (t) { t.lastElementChild?.scrollIntoView({ block: 'end', behavior: 'smooth' }); } $('#w-q')?.focus(); }, 60);
Object.assign(ACT, {
  wGo: () => { go('#/'); },
  wPrompt: el => wRun(el.dataset.q),
  wNfWhy: el => wMsgSet(el.dataset.i, m => { m.nfWhy = el.dataset.v; }),
  wNfGo: el => { const mi = el.dataset.i, m = curChat().msgs[+mi], err = t => { const e = $('#wn-err'); e.textContent = t; e.hidden = false; };
    if ((m.nfWhy || 'new') === 'full') { const f = getFile(val('wn-file')); if (!f) return err('Choose the file that is full.'); const nf = roomFor(f, fileMax(f)); save();
      wMsgSet(mi, x => { x.nfDone = `${nf.name} Vol. ${nf.vol} is open (${nf.ref}). New folios go into it.`; x.files = [nf.id]; x.sel = nf.id; }); logAct('Opened ' + nf.name + ' Vol. ' + nf.vol, '#/home', 'folderPlus'); return; }
    const v = val('wn-ref'), ref = v.split(' — ')[0].trim(), row = FILE_PLAN.find(([, r]) => r.toLowerCase() === ref.toLowerCase()); if (!row) return err('Pick a subject from the list – type part of its name or reference.');
    const name = val('wn-name') || row[0];
    S.recReqs.push({ id: nid('rq'), type: 'OPEN', series: row[1], subject: name, planRef: row[1], reason: OPEN_NEW, status: 'Awaiting approval', at: now(), by: meId() }); save();
    wMsgSet(mi, x => { x.nfDone = `Sent for approval: ${name} (${row[1]}). I'll tell you when the ${DIRECTOR_RECORDS} approves, then you can open it.`; }); logAct('Asked to open ' + name, '#/home', 'send'); },
  wRqGo: el => { const mi = el.dataset.i, f = wFileFromInput(val('wr-file')), why = val('wr-why'), err = t => { const e = $('#wr-err'); e.textContent = t; e.hidden = false; };
    if (!f) return err('Pick the file from the list – type part of its name or reference number.'); if (!why) return err('Say why you need it.');
    S.access.unshift({ id: nid('a'), by: meId(), fileId: f.id, reason: why, days: +val('wr-days') || 7, at: new Date().toISOString(), status: 'open' }); notify('registry', 'Requested a file.', meId(), f.id); save();
    wMsgSet(mi, x => { x.rqDone = `Request sent to the Registry for ${f.name} (${f.ref}) for ${val('wr-days') || 7} days.`; }); logAct('Requested ' + f.name, '#/home', 'send'); },
  wFilesGo: el => { ui.files.q = el.dataset.q || ''; ui.files.limit = 60; go('#/files'); },
  wSuGo: el => { const n = ensureSys().users.length; wDo('sysUserSave', { id: '' }); if (ensureSys().users.length > n) { const u = ensureSys().users[0]; wMsgSet(el.dataset.i, m => { m.suDone = `${u.name} is created (${u.title}). They can sign in with ${u.email}.`; }); logAct('Created ' + u.name, '#/home', 'userPlus'); } },
  wPfGo: el => { const nF = S.files.length, nQ = S.recReqs.length; wDo('hrPfSend', {});
    if (S.files.length > nF) { const f = S.files[0]; wMsgSet(el.dataset.i, m => { m.pfDone = `${f.name} is open (digit ${digitOf(f.pno)}). You can file its letters now.`; }); logAct('Opened ' + f.name, '#/home', 'folderPlus'); }
    else if (S.recReqs.length > nQ) { const q = S.recReqs[S.recReqs.length - 1]; wMsgSet(el.dataset.i, m => { m.pfDone = `Sent to the Director, HR for approval: ${q.subject}. I'll show it here once approved.`; }); } },
  wForm: el => { const k = el.dataset.k; ui.welcome.form = k ? wFormKey(el.dataset.i, el.dataset.ii, k) : null; wMsgSet(el.dataset.i, () => {}); setTimeout(() => $('.w-form textarea, .w-form select')?.focus(), 30); },
  wRead: el => wMsgSet(el.dataset.i, m => { const x = m.items[+el.dataset.ii]; x.reading = !x.reading; }),
  wQuick: el => { const k = el.dataset.k, id = el.dataset.id; let done = '';
    if (k === 'approve') { wDo('apDecide', { id, k: 'approved' }); done = 'Approved. The officer has been told.'; }
    if (k === 'grant') { wDo('accessDecide', { id, v: 'approved' }); done = 'Access granted.'; }
    if (k === 'sopRemind') { wDo('sopRemind', { id }); const n = (getFile(id)?.sopReminders || []).length; done = `Reminder ${n} of 3 sent.${n >= 3 ? ' Next time it goes to the supervisor.' : ''}`; }
    if (k === 'sopEscalate') { wDo('sopEscalate', { id }); done = 'Escalated to the supervisor.'; }
    if (k === 'hand') { wDo('dhHand', { id }); done = 'Handed to the Head of HR Records.'; }
    if (k === 'hoYes') { wDo('hoReceive', { id }); done = 'Confirmed – you have the paper file.'; }
    if (k === 'hoNo') { wDo('hoNotHere', { id }); done = 'Marked as not received. The sender has been told.'; }
    if (k === 'block') { wDo('sysBlockIp', { ip: id }); done = `${id} is blocked. Sign-ins from it are refused.`; }
    if (k === 'unblock') { wDo('sysUnblock', { ip: id }); done = `${id} is unblocked.`; }
    wMsgSet(el.dataset.i, m => { m.items[+el.dataset.ii].done = done; }); logAct(done, '#/home', 'check'); },
  wSubmit: el => { const k = el.dataset.k, id = el.dataset.id, mi = el.dataset.i, ii = el.dataset.ii; let done = '';
    if (k === 'markLetter') { if (!val('lm-ins')) return need('lm-ins', 'Instruction'); const to = val('lm-to'); wDo(me().registry === 'hr' ? 'letterMarkHR' : 'letterMark', { id }); done = `Marked to ${person(to).fullName || person(to).name}, signed and sent back to the Registry.`; }
    if (k === 'reject') { if (!val('ap-note')) { const e = $('#ap-err'); e.textContent = 'Write why you are rejecting it, so the officer knows what to change.'; e.hidden = false; return; } wDo('apDecide', { id, k: 'rejected' }); done = 'Sent back with your comment.'; }
    if (k === 'missing') { if (!val('dm-note')) { const e = $('#dm-err'); e.textContent = 'Say where you looked.'; e.hidden = false; return; } wDo('dhMissingOk', { id }); done = 'Marked missing. The Head of HR Records can see it.'; }
    if (k === 'declineAccess') { const why = val('acc-why'); if (!why) { const e = $('#acc-err'); e.textContent = 'Write why you are declining, so the officer knows.'; e.hidden = false; return; } wDo('accessDecide', { id, v: 'declined', note: why }); done = `Declined: “${why}”. The officer has been told.`; }
    if (k === 'markFile') { if (!val('mk-ins')) return need('mk-ins', 'Instruction'); const to = val('mk-to'); wDo('confirmMark', { id }); done = `Marked to ${person(to).fullName || person(to).name} and returned to the Registry.`; }
    if (k === 'sendFile') { const to = val('sd-to'); wDo('confirmSend', { id }); done = `Sent to ${person(to).fullName || person(to).name}.`; }
    if (k === 'stampIt') { const l = getLetter(id), ld = letterDoc(l); ld.marks = { page: 0, stamp: { on: true, x: 60, y: 70, w: 28, by: meId(), at: now(), label: stampLabelFor(meId()) }, sign: { on: true, x: 8, y: 76, w: 32, by: meId(), at: now() }, locked: true }; save(); toast('Stamped.'); wMsgSet(mi, () => {}); return; }
    if (k === 'sendMark') { const to = val('ls-to'); if (!to) { const e = $('#ls-err'); e.textContent = 'Choose the Marking Officer.'; e.hidden = false; return; } wDo('letterSendConfirm', { ids: id, to: 'marking' }); done = `Sent to ${person(to).fullName || person(to).name} for marking.`; }
    if (k === 'fileLetter') { const fid = val('lf-file'); if (!fid) return need('lf-file', 'The file'); wDo('letterFile', { id }); const l = getLetter(id); ui.welcome.form = null;
      wMsgSet(mi, m => { const x = m.items[+ii]; x.sub = `Filed as folio ${l.folio} in ${getFile(l.fileId)?.name} · next: send it to the Action Officer`; }); logAct('Filed a letter', '#/home', 'folder'); return; }
    if (k === 'sendAction') { const to = val('ls-to'); wDo('letterSendConfirm', { ids: id, to: 'action' }); done = `The whole file went to ${person(to).fullName || person(to).name}.`; }
    if (k === 'minute') { const t = need('wm-text', 'Minute'); if (!t) return; const f = getFile(id); addMinute(f, [...liveDocs(f)].sort(byFolio).pop(), t, meId()); f.updated = now(); save(); toast('Minute added.'); ui.welcome.form = null; wMsgSet(mi, () => {}); logAct('Added a minute', '#/home', 'penLine'); return; }
    if (k === 'done') { if (!val('dn-note')) return need('dn-note', 'Closing minute'); wDo('confirmDone', { id }); done = 'Returned to the Registry.'; }
    ui.welcome.form = null;
    wMsgSet(mi, m => { if (ii === 'v') (m.fdone = m.fdone || {})[id] = done; else m.items[+ii].done = done; }); logAct(done, '#/home', 'check'); },
  wPickDoc: el => { const c = curChat(); if (!c) return; const f = getFile(el.dataset.f), d = f && f.docs.find(x => x.id === el.dataset.d); if (!d) return;
    c.msgs.push({ who: 'ai', text: `“${d.title}” is folio ${d.folio} in the file ${f.name}.`, doc: [f.id, d.id] }); save(); render(); wScroll(); },
  wPickFile: el => wMsgSet(el.dataset.i, m => { m.sel = m.sel === el.dataset.id ? null : el.dataset.id; m.pg = 0; }),
  wView: el => wMsgSet(el.dataset.i, m => { m.view = el.dataset.v; }),
  wPg: el => wMsgSet(el.dataset.i, m => { m.dir = +el.dataset.d; m.pg = Math.max(0, (m.pg || 0) + m.dir); }),
  wPlus: () => wPlusMenu($('.w-upmenu')?.hidden !== false),
  wUpload: el => { const k = el.dataset.k; wPlusMenu(false);
    if (k === 'officers' || k === 'outside') { const c = wEnsureChat('Upload'); c.msgs.push({ who: 'ai', text: k === 'officers' ? 'Correspondence from officers is recorded against what each officer wrote, in its own register. That register is not wired into Q-BITS yet, so open it in the system to record these.' : 'Letters from SAGAs are recorded in their own register with the agency details. That register is not wired into Q-BITS yet, so open it in the system to record them.', items: [{ kind: 'Go to', icon: k === 'officers' ? 'users' : 'globe', title: k === 'officers' ? 'From officers' : 'From SAGAs', sub: 'Record them in the system', go: k === 'officers' ? '#/fromofficers' : '#/fromsagas' }] }); save(); render(); wScroll(); return; }
    ui.welcome.upl = { tab: k, step: 'pick', files: [], metas: [], fileId: '', stamp: false, err: '' }; render();
    setTimeout(() => $('.w-upl')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60); },
  wUplStamp: () => { const u = ui.welcome.upl; wUplSync(u); u.stamp = !u.stamp; render(); },
  wUplClose: () => { ui.welcome.upl = null; render(); },
  wUplTab: el => { Object.assign(ui.welcome.upl, { tab: el.dataset.k, files: [], err: '' }); render(); },
  wUplRemove: el => { const u = ui.welcome.upl; u.files.splice(+el.dataset.n, 1); render(); },
  wUplRead: () => { const u = ui.welcome.upl; if (!u.files.length) { u.err = u.tab === 'email' ? 'Tick at least one email attachment.' : 'Choose a document first.'; render(); return; }
    u.step = 'reading'; u.err = ''; render();
    setTimeout(() => { if (ui.welcome.upl !== u) return; u.metas = u.files.map(x => aiExtract(x, getFile(u.fileId))); u.step = 'check'; render(); }, 1800); },
  wUplSave: () => { const u = ui.welcome.upl; wUplSync(u);
    for (let i = 0; i < u.metas.length; i++) { const e = validateMeta(u.metas[i]); if (e) { u.err = `${u.files.length > 1 ? 'Document ' + (i + 1) + ': ' : ''}${e}`; render(); return; } }
    if (!u.fileId && u.stamp) u.metas.forEach(m => { m._signed = true; });
    const f0 = getFile(u.fileId), before = f0 ? f0.docs.length : 0, nL = (S.letters || []).length;
    ui.upload = { ...freshUpload(), tab: u.tab, files: u.files, metas: u.metas, fileId: u.fileId };
    wDo('upSave', {}); closeModal();
    const c = wEnsureChat('Upload');
    if (f0) { const f = getFile(u.fileId) || f0, added = f.docs.slice(before);
      c.msgs.push({ who: 'ai', text: `Saved ${added.length > 1 ? plural(added.length, 'document') : `“${added[0]?.title}”`} into ${f.name} as folio ${added.map(d => d.folio).join(', ')}. Here it is.`, doc: added.length === 1 ? [f.id, added[0].id] : null, files: added.length > 1 ? [f.id] : null, sel: added.length > 1 ? f.id : null, view: 'scroll', pg: 0 }); }
    else { const made = S.letters.slice(0, S.letters.length - nL);
      c.msgs.push({ who: 'ai', text: `Saved ${made.length > 1 ? plural(made.length, 'letter') : `“${made[0]?.title}”`} in the Inward Register${u.stamp ? ', with the Registry stamp' : ''}. ${role() === 'registry' ? 'Send ' + (made.length > 1 ? 'them' : 'it') + ' to the Marking Officer from here when ready.' : ''}`, items: made.map(wLetterItem) }); }
    logAct('Uploaded ' + plural(u.files.length, 'document'), '#/home', 'upload');
    ui.welcome.upl = null; save(); render(); wScroll(); },
  wDown: () => { const sc = wScroller(); sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' }); setTimeout(() => $('#w-q')?.focus({ preventScroll: true }), 400); },
  wDraftOpen: el => { const c = wChats().find(x => x.id === el.dataset.chat), d = c && c.draft; if (!d) return;
    const co = { id: nid('co'), subject: d.subject, kind: d.kind, from: meId(), goes: d.kind === 'letter' || d.kind === 'forwarding' ? 'External' : 'Internal', to: d.to, at: new Date().toISOString(), status: 'draft', body: d.body };
    S.corr.unshift(co); c.draft = null; c.msgs.push({ who: 'ai', text: `Saved as a draft in My correspondence: “${co.subject}”.`, items: [{ kind: CORR_KIND[co.kind], icon: 'fileEdit', title: co.subject, sub: 'Draft · to ' + co.to, go: '#/mycorrespondence' }] });
    logAct(`Drafted ${CORR_KIND[co.kind]}: ${co.subject}`, '#/mycorrespondence', 'fileEdit'); save(); go('#/mycorrespondence'); setTimeout(() => corrWriteModal(co), 120); },
  wDraftSend: el => { const c = wChats().find(x => x.id === el.dataset.chat), d = c && c.draft; if (!d) return;
    const co = { id: nid('co'), subject: d.subject, kind: d.kind, from: meId(), goes: d.kind === 'letter' || d.kind === 'forwarding' ? 'External' : 'Internal', to: d.to, at: new Date().toISOString(), status: 'waiting', body: d.body, returnNote: '' };
    S.corr.unshift(co); notify('registry', `${CORR_KIND[co.kind]} from ${me().name}: ${co.subject}`, meId(), null); c.draft = null;
    c.msgs.push({ who: 'ai', text: `Sent to the Registry to record, file and send: “${co.subject}”. You'll be told when it is recorded.`, items: [{ kind: CORR_KIND[co.kind], icon: 'send', title: co.subject, sub: 'With the Registry · to ' + co.to, go: '#/mycorrespondence' }], follow: wPrompts().map(x => x[1]).slice(0, 3) });
    logAct(`Sent ${CORR_KIND[co.kind]} to the Registry: ${co.subject}`, '#/mycorrespondence', 'send'); save(); render(); wScroll(); toast('Sent to the Registry'); },
  wDraftKind: el => { const c = wChats().find(x => x.id === el.dataset.chat); if (!c || !c.draft) return; c.msgs.push({ who: 'ai', text: 'Which type should it be?', follow: CORR_KINDS.map(([, l]) => l) }); save(); render(); wScroll(); },
  wNew: () => { ui.welcome.chatId = null; render(); setTimeout(() => $('#w-q')?.focus(), 0); },
  wOpen: el => { ui.welcome.chatId = el.dataset.id; render(); wScroll(); },
  wHist: () => { const W = ui.welcome; W.hist = !W.hist; try { localStorage.setItem('edrms-hist', W.hist ? '1' : '0'); } catch (e) {} render(); },
  wGoLog: el => { const h = el.dataset.h; if (h === '#home') return; location.hash = h || '#overview'; },
});
/* Q-BITS sits on the search bar after 2 minutes with nothing happening; any activity and he gets up */
const W_IDLE_MS = 120000; let wIdleT = 0;
function wActive() { const W = ui.welcome; if (!W) return; if (W.idle) { W.idle = false; $('.welcome')?.classList.remove('w-idle'); }
  clearTimeout(wIdleT); wIdleT = setTimeout(() => { if (!S.session || !$('.welcome')) return; W.idle = true; if (!$('.welcome.w-busy')) $('.welcome').classList.add('w-idle'); }, W_IDLE_MS); }
['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => addEventListener(ev, wActive, { passive: true }));
addEventListener('hashchange', wActive); setTimeout(wActive, 0);
/* Scrolled up in a chat: the input shrinks to an arrow that brings you back down */
const wScroller = () => { let el = $('#w-thread'); while (el && el !== document.body) { const o = getComputedStyle(el).overflowY; if ((o === 'auto' || o === 'scroll') && el.scrollHeight > el.clientHeight) return el; el = el.parentElement; } return document.scrollingElement; };
function wAwayCheck() { const w = $('.welcome.has-chat'); if (!w) return; const sc = wScroller(), gap = sc.scrollHeight - sc.scrollTop - sc.clientHeight;
  const away = gap > 160; w.classList.toggle('w-away', away);
  const d = $('.w-down'), m = $('.w-chat'); if (d && m) { const r = m.getBoundingClientRect(); const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1; d.style.left = ((r.left + r.width / 2) / z) + 'px'; } }
document.addEventListener('scroll', () => requestAnimationFrame(wAwayCheck), true);
addEventListener('resize', () => requestAnimationFrame(wAwayCheck));
document.addEventListener('submit', e => { if (!e.target.matches('.w-seat')) return; e.preventDefault(); const v = $('#w-q').value; $('#w-q').value = ''; wRun(v); });
if (typeof LIVE_ROUTES === 'object') LIVE_ROUTES.home = viewWelcome;
/* every script is loaded now: draw again so routes added by later files (welcome, admin, digit) work on a reload */
if (S.session) render();

/* The Director, HR's decision on a missing-file request reaches the Head of HR Records' request */
ACT.apDecide = (orig => el => { const a = S.approvals.find(x => x.id === el.dataset.id); orig(el);
  if (a && a.reqId && a.status !== 'open') { const q = S.recReqs.find(x => x.id === a.reqId); if (q) { q.status = a.status === 'approved' ? 'Approved' : 'Rejected'; q.decidedBy = meId(); q.decidedAt = now(); save(); } } })(ACT.apDecide);  /* here, after live.js defines apDecide */

/* Searching inside a files answer: by name or reference number, without leaving the chat */
document.addEventListener('submit', e => { const f = e.target.closest?.('.w-fsearch'); if (!f) return; e.preventDefault();
  const i = f.dataset.i, q = (f.querySelector('input').value || '').trim();
  wMsgSet(i, m => { const hits = wSearch(q).filter(x => x.file); m.fq = q; m.ftotal = q ? wSearch.total : null; if (!q) m.fq = null; m.files = hits.slice(0, 40).map(x => x.file.id); m.sel = hits.length === 1 ? hits[0].file.id : null; m.pg = 0; });
  setTimeout(() => { const inp = $(`#wfs-${i}`); inp?.focus(); inp?.setSelectionRange(inp.value.length, inp.value.length); }, 30); }, true);

document.addEventListener('input', e => { if (e.target.id !== 'w-hq') return; const p = e.target.selectionStart; ui.welcome.hq = e.target.value; render(); const i = $('#w-hq'); if (i) { i.focus(); i.setSelectionRange(p, p); } });

document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('w-hl-i')) { e.preventDefault(); e.target.click(); } });
