/* ==========================================================================
   Welcome (shown after signing in): Hello, name · role · "What can Q-BITS help you with today?"
   A Gemini-like glass search with the seated Q-BITS AI mascot, recent notifications on the left,
   sample prompts on the right. Searching shows glass placeholder cards with a moving border
   that bounce in, then the results. "Go to system" opens the Overview.
   ========================================================================== */
const WELCOME_PROMPTS = {
  registry: [['upload', 'Upload a document', 'Record a letter in the Inward Register'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['folderPlus', 'Open a new file', 'Ask for approval to open a file'], ['inboxIn', 'Letters pending circulation', 'Send them to the Marking Officer'], ['swap', 'Track a file movement', 'Where is a paper or electronic file?'], ['archive', 'Show the Closed File Register', 'Closed files and why']],
  marking: [['inboxIn', 'Letters to mark', 'What the Registry sent you'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['checkCircle', 'Show my pending approvals', 'Files to open, close or dispose'], ['send', 'Start a new correspondence', 'A letter, memo or circular'], ['clock', 'What is due today?', 'Your Bring Up Diary'], ['upload', 'Upload a document', 'Add a letter or document']],
  action: [['inboxIn', 'Files to act on', 'Files marked to you'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['send', 'Start a new correspondence', 'A letter, memo or circular'], ['folders', 'Request a file', 'Ask the Registry for a file'], ['clock', 'What is due today?', 'Your Bring Up Diary'], ['upload', 'Upload a document', 'Add a letter or document']],
  digit: [['send', 'Show file requests', 'Files asked for from your digits'], ['search', 'Trace a personnel file', 'Find it by name or P/NO'], ['info', 'Show missing files', 'Files that could not be found'], ['archive', 'Physical File Register', 'Hand over and confirm receipt']],
  admin: [['users', 'Create a user', 'Add someone to EDRMS'], ['shield', 'Show failed sign-ins', 'The security audit'], ['key', 'Change a routing job', 'Roles and routing'], ['search', 'Search for a user', 'By name or email']],
};
const wPrompts = () => { const r = role(); if (r === 'registry' && typeof isHrHead === 'function' && isHrHead()) return [['inboxIn', 'File HR letters', 'Your HR In-tray'], ['search', 'Search for a personnel file', 'By name or P/NO'], ['folderPlus', 'Open a personnel file', 'For a new officer'], ['send', 'Show file requests', 'Officers asking for files'], ['upload', 'Upload a document', 'Add a letter or document'], ['swap', 'Physical File Register', 'Confirm files handed to you']];
  if (r === 'marking' && typeof isDirHR === 'function' && isDirHR()) return [['inboxIn', 'Open my In-tray', 'HR letters to mark'], ['search', 'Search for a file', 'Find a file by subject or reference'], ['send', 'Start a new correspondence', 'A letter, memo or circular'], ['clock', 'What is due today?', 'Your Bring Up Diary']];
  return WELCOME_PROMPTS[r] || WELCOME_PROMPTS.action; };

/* What a request means: go somewhere, or search the records */
function wIntent(q) {
  const t = q.toLowerCase(), r = role();
  const go = (h, l, d, i = 'arrowR') => ({ go: h, label: l, desc: d, icon: i });
  if (/upload|add a (letter|document)|record a letter/.test(t)) return go('#/upload', 'Upload a document', 'Opens Upload: drop the letter, check the details, and it is recorded in the Inward Register.', 'upload');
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
function wSearch(q) {
  const t = q.toLowerCase().replace(/^(search for|find|trace|show)( a| the)?( personnel)? (file|user|document|letter)s?( called| named| about)?\s*/, '').trim();
  if (role() === 'admin') { const Y = typeof ensureSys === 'function' ? ensureSys() : { users: [] };
    return Y.users.filter(u => !t || (u.name + ' ' + u.email + ' ' + u.title).toLowerCase().includes(t)).slice(0, 6).map(u => ({ kind: 'User', icon: 'user', title: u.name, sub: `${u.email} · ${u.title}`, go: '#/admin?tab=users' })); }
  const files = S.files.filter(f => !f.draft && f.state !== 'Disposed' && (role() !== 'digit' || (typeof myPfs === 'function' && myPfs().includes(f))))
    .filter(f => !t || (f.name + ' ' + f.ref + ' ' + (f.pno || '') + ' ' + (f.description || '')).toLowerCase().includes(t))
    .map(f => ({ kind: f.personnel ? 'Personnel file' : 'File', icon: 'folder', title: f.name, sub: `${f.ref} · Vol. ${f.vol} · ${liveDocs(f).length} folios`, go: `#/file/${f.id}`, file: f }));
  const docs = role() === 'digit' || !t ? [] : S.files.flatMap(f => liveDocs(f).filter(d => (d.title + ' ' + (d.from || '') + ' ' + (d.senderRef || '')).toLowerCase().includes(t)).map(d => ({ kind: 'Document', icon: 'file', title: d.title, sub: `Folio ${d.folio} in ${f.name}${d.from ? ' · from ' + d.from : ''}`, go: `#/file/${f.id}` })));
  const letters = role() === 'digit' || !t ? [] : (S.letters || []).filter(l => (l.title + ' ' + l.from + ' ' + l.senderRef).toLowerCase().includes(t)).map(l => ({ kind: 'Letter', icon: 'mail', title: l.title, sub: `${l.from} · Ref ${l.senderRef}`, go: typeof letterOpen === 'function' ? letterOpen(l) : '#/correspondence' }));
  return [...files.slice(0, 4), ...letters.slice(0, 3), ...docs.slice(0, 3)].slice(0, 8);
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
function wAnswer(q) {
  const t = q.toLowerCase(), intent = wIntent(q), follow = wPrompts().map(x => x[1]).filter(x => x.toLowerCase() !== t).slice(0, 3);
  if (/^(hi|hello|hey|habari|good (morning|afternoon|evening))\b/.test(t) || /what can you do|help me|how do i use/.test(t))
    return { text: `Hello ${(me().fullName || me().name).split(' ')[0]}. I can find files, letters and documents, tell you what is waiting for you, and take you to the right screen. Try one of these:`, items: [], follow };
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
  const items = wSearch(q);
  return { text: items.length ? `I found ${items.length} ${items.length === 1 ? 'match' : 'matches'} for “${q}”.` : `I couldn't find anything for “${q}”. Try a subject, a reference number or a P/NO.`, items, follow };
}
const wCard = (x, i) => `<a class="w-card w-hit" href="${x.go}" style="--d:${i * 0.08}s"><span class="w-ic">${ic(x.icon)}</span><span class="w-k">${esc(x.kind || 'Go to')}</span><b>${esc(x.title || x.label)}</b><small>${esc(x.sub || x.desc)}</small><span class="w-go">Open ${ic('arrowR')}</span></a>`;
function wMsg(m) {
  if (m.who === 'me') return `<div class="w-msg me"><div class="w-bub">${esc(m.text)}</div></div>`;
  if (m.thinking) return `<div class="w-msg ai"><qbits-mascot state="searching" size="small" class="w-av"></qbits-mascot><div class="w-ai"><p class="w-thinking">Looking through your records…</p>
    <div class="w-cards">${[0, 1, 2].map(i => `<div class="w-card w-ph" style="--d:${i * 0.12}s"><span class="w-ph-i"></span><span class="w-ph-l w1"></span><span class="w-ph-l w2"></span><span class="w-ph-l w3"></span></div>`).join('')}</div></div></div>`;
  const cards = [...(m.intent ? [{ ...m.intent, kind: 'Go to', title: m.intent.label, sub: m.intent.desc }] : []), ...(m.items || [])];
  return `<div class="w-msg ai"><qbits-mascot state="waiting" size="small" once class="w-av"></qbits-mascot><div class="w-ai"><p>${esc(m.text)}</p>
    ${cards.length ? `<div class="w-cards">${cards.map(wCard).join('')}</div>` : ''}
    ${m.follow && m.follow.length ? `<div class="w-follow">${m.follow.map(f => `<button class="w-fchip" data-act="wPrompt" data-q="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : ''}</div></div>`;
}

function viewWelcome() {
  const p = me(), W = ui.welcome = ui.welcome || { q: '', chatId: null }, first = (p.fullName || p.name).split(' ')[0];
  if (W.hist === undefined) { const wide = innerWidth > 980; let v = null; try { v = localStorage.getItem('edrms-hist'); } catch (e) {} W.hist = wide ? v !== '0' : false; }
  const chat = curChat(), anim = !W.seen; W.seen = true;
  const roleTag = `<span class="role-pill">${esc(p.title)}</span>`;
  const where = [(p.dept || regName(p.registry) || '').replace(/^Ministry of Health\s*[-–]\s*/i, ''), 'Ministry of Health'].filter(Boolean).join(' · ');
  const notes = myNotifs().slice(0, 5), chats = wChats().slice(0, 12), log = myLog().slice(0, 14);
  const seat = `<form class="w-seat" role="search"><label class="w-search"><span class="w-s-ic">${ic('sparkles')}</span><span class="sr">Ask Q-BITS</span>
      <input id="w-q" type="search" autocomplete="off" enterkeyhint="send" placeholder="${chat ? 'Ask a follow-up…' : 'Ask Q-BITS or search a file, letter or reference'}"><button class="w-send" type="submit" aria-label="Send">${ic('arrowUp')}</button></label>
      <qbits-mascot state="resting" look="glass" class="w-mascot"></qbits-mascot></form>`;
  const hero = `<section class="w-hero">
      <h1 class="w-hello"><span>Hello,</span> <span class="w-name">${esc(first)}</span> ${roleTag}</h1>
      <p class="w-role">${esc(where)}</p>
      <h2 class="w-ask">What can Q-BITS help you with today?</h2>${seat}</section>
    <section class="w-grid">
      <div class="w-panel w-notes"><div class="w-ph2"><h3>${ic('bell')} Recent notifications</h3><a class="link-btn" href="#/" data-act="wGo">See all</a></div>
        ${notes.length ? `<ul>${notes.map(n => `<li class="${n.read ? '' : 'unread'}"><a href="${n.fileId ? `#/file/${n.fileId}` : '#/'}"><span class="w-dot"></span><span><b>${esc(n.text)}</b><small>${n.from ? esc(person(n.from).fullName || person(n.from).name) + ' · ' : ''}${ago(n.at)}</small></span></a></li>`).join('')}</ul>` : `<p class="muted">You're all caught up.</p>`}</div>
      <div class="w-panel w-prompts"><div class="w-ph2"><h3>${ic('sparkles')} Start here</h3></div>
        <div class="w-chips">${wPrompts().map(([i, l, d]) => `<button class="w-chip" data-act="wPrompt" data-q="${esc(l)}"><span class="w-ic">${ic(i)}</span><span><b>${esc(l)}</b><small>${esc(d)}</small></span></button>`).join('')}</div></div>
    </section>`;
  const thread = chat ? `<section class="w-chat"><div class="w-chat-h"><span>Hello, ${esc(first)} ${roleTag}</span><button class="w-clear" data-act="wNew">${ic('plus')} New chat</button></div>
      <div class="w-thread" id="w-thread">${chat.msgs.map(wMsg).join('')}</div>${seat}</section>` : '';
  const hist = `<aside class="w-hist ${W.hist ? 'open' : ''}" aria-label="History">
      <button class="w-hist-t" data-act="wHist" aria-expanded="${W.hist}" title="${W.hist ? 'Collapse history' : 'Show history'}">${ic(W.hist ? 'chevR' : 'clock')}<span>${W.hist ? 'Hide' : 'History'}</span></button>
      <div class="w-hist-b"><div class="w-hist-h"><h3>History</h3><button class="w-clear" data-act="wNew">${ic('plus')} New chat</button></div>
        <h4>Chats with Q-BITS</h4>${chats.length ? `<ul class="w-hl">${chats.map(c => `<li><button class="${c.id === W.chatId ? 'on' : ''}" data-act="wOpen" data-id="${c.id}">${ic('chat')}<span><b>${esc(c.title)}</b><small>${ago(c.at)} · ${plural(c.msgs.filter(m => m.who === 'me').length, 'question')}</small></span></button></li>`).join('')}</ul>` : '<p class="muted">Your chats will show here.</p>'}
        <h4>What you did</h4>${log.length ? `<ul class="w-hl">${log.map(l => `<li><a href="${l.href && l.href.startsWith('#') ? (l.href.startsWith('#/') ? l.href : '#/' + l.href.slice(1).replace(/-/, '/')) : '#/'}" data-act="wGoLog" data-h="${esc(l.href)}">${ic(l.icon)}<span><b>${esc(l.t)}</b><small>${ago(l.at)}</small></span></a></li>`).join('')}</ul>` : '<p class="muted">Screens you open and things you do will show here.</p>'}</div></aside>`;
  return `<div class="welcome${anim ? ' w-anim' : ''}${chat ? ' has-chat' : ''}${W.hist ? ' hist-open' : ''}">
    <header class="w-top"><div class="w-brand"><img src="assets/coat-of-arms.png" alt="Republic of Kenya" width="44" height="40"><span><b>Ministry of Health</b><small>Q-BITS EDRMS</small></span></div>
      <div class="w-top-r"><button class="btn w-sys" data-act="wGo">${ic('grid')} Go to system</button><button class="avatar-btn" data-act="acctMenu" aria-label="Account">${avatar(meId())}</button></div></header>
    <div class="w-body"><div class="w-mainc">${chat ? thread : hero}</div>${hist}</div>
  </div>`;
}
function wRun(q) {
  const W = ui.welcome; q = (q || '').trim(); if (!q) return;
  let c = curChat(); if (!c) { c = { id: nid('ch'), title: q.length > 42 ? q.slice(0, 40) + '…' : q, at: new Date().toISOString(), msgs: [] }; wChats().unshift(c); W.chatId = c.id; }
  c.at = new Date().toISOString(); c.msgs.push({ who: 'me', text: q }); c.msgs.push({ who: 'ai', thinking: true });
  logAct(`Asked Q-BITS: “${q.length > 34 ? q.slice(0, 32) + '…' : q}”`, '#home', 'sparkles');
  save(); render(); wScroll();
  clearTimeout(W.t); W.t = setTimeout(() => { const ch = wChats().find(x => x.id === c.id); if (!ch) return; const i = ch.msgs.findIndex(m => m.thinking); if (i < 0) return;
    ch.msgs[i] = { who: 'ai', ...wAnswer(q) }; save(); if (parseHash().parts[0] === 'home') { render(); wScroll(); } }, 1700);
}
const wScroll = () => setTimeout(() => { const t = $('#w-thread'); if (t) { t.lastElementChild?.scrollIntoView({ block: 'end', behavior: 'smooth' }); } $('#w-q')?.focus(); }, 60);
Object.assign(ACT, {
  wGo: () => { go('#/'); },
  wPrompt: el => wRun(el.dataset.q),
  wNew: () => { ui.welcome.chatId = null; render(); setTimeout(() => $('#w-q')?.focus(), 0); },
  wOpen: el => { ui.welcome.chatId = el.dataset.id; render(); wScroll(); },
  wHist: () => { const W = ui.welcome; W.hist = !W.hist; try { localStorage.setItem('edrms-hist', W.hist ? '1' : '0'); } catch (e) {} render(); },
  wGoLog: el => { const h = el.dataset.h; if (h === '#home') return; location.hash = h || '#overview'; },
});
document.addEventListener('submit', e => { if (!e.target.matches('.w-seat')) return; e.preventDefault(); const v = $('#w-q').value; $('#w-q').value = ''; wRun(v); });
if (typeof LIVE_ROUTES === 'object') LIVE_ROUTES.home = viewWelcome;
/* every script is loaded now: draw again so routes added by later files (welcome, admin, digit) work on a reload */
if (S.session) render();
