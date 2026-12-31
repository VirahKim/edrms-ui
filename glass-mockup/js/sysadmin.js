/* ==========================================================================
   System Administrator: users, roles & routing, security audit, organisation settings
   (as on the live Admin Center, made simpler: one side menu, plain words, actions on each row)
   ========================================================================== */
const isAdmin = () => role() === 'admin';
const SYS_ROUTING = ['None (ordinary role)', 'Registry Officer', 'Marking Officer', 'Action Officer', 'Head of HR Records', 'HR Action Officer', 'HR Digit Holder'];
const SYS_LANDING = { 'Registry Officer': 'Registry Officer Dashboard', 'Marking Officer': 'Marking Officer Dashboard', 'Action Officer': 'Action Officer Dashboard', 'Head of HR Records': 'Head of HR Records Dashboard', 'HR Action Officer': 'Action Officer Dashboard', 'HR Digit Holder': 'HR Digit Holder Dashboard', 'None (ordinary role)': 'Module Launcher' };
const SYS_STATUS = { ok: ['Signed in', 't-green'], code: ['Code sent (2FA)', 't-blue'], codeok: ['Signed in with code', 't-green'], bad: ['Wrong password', 't-red'], blocked: ['Blocked', 't-red'] };
const SYS_TABS = [['users', 'users', 'Users'], ['roles', 'key', 'Roles & routing'], ['security', 'shield', 'Security audit'], ['org', 'building', 'Organisation settings']];

function ensureSys() {
  if (S.sys) return S.sys;
  const routingOf = p => p.id === 'rachael' ? 'Head of HR Records' : /^HR Officer/.test(p.title) ? 'HR Action Officer' : p.role === 'registry' ? 'Registry Officer' : p.role === 'marking' ? 'Marking Officer' : p.role === 'action' ? 'Action Officer' : 'None (ordinary role)';
  const initials = t => (t.match(/\b[A-Z]/g) || []).slice(0, 3).join('');
  const titles = [...new Set(Object.values(PEOPLE).map(p => p.title))];
  const roles = titles.map((t, i) => { const p = Object.values(PEOPLE).find(x => x.title === t), r = routingOf(p);
    return { id: 'ro' + (i + 1), name: t, initials: r === 'Marking Officer' ? initials(t) : '', routing: r, landing: SYS_LANDING[r], secretaryTo: '', desc: r === 'None (ordinary role)' ? '' : `${r} — ${t}` }; });
  roles.push({ id: 'ro' + (roles.length + 1), name: 'Secretary to the Principal Secretary', initials: '', routing: 'Action Officer', landing: SYS_LANDING['Action Officer'], secretaryTo: 'Principal Secretary', desc: 'Sees what this post sees, acts on its behalf and can bring urgent items to its attention.' });
  const phones = ['0712 408 551', '', '0722 913 004', '', '0733 120 876', '0701 555 218', ''];
  const users = Object.values(PEOPLE).map((p, i) => ({ id: p.id, name: p.name, email: emailOf(p), phone: phones[i % phones.length], title: p.title, status: p.id === 'hrest' ? 'Inactive' : 'Active', lastLogin: daysAgo(i % 9, 8 + i % 8, (i * 7) % 60), twofa: i % 3 !== 1 }));
  const who = Object.values(PEOPLE).filter(p => p.id !== 'sysadmin'), ips = ['41.90.64.12', '41.90.11.91', '196.201.214.7', '102.68.77.140'];
  const attempts = []; let n = 1300;
  for (let i = 0; i < 34; i++) { const p = who[(i * 5) % who.length], st = i === 3 || i === 4 || i === 5 ? 'bad' : i === 6 ? 'blocked' : i % 4 === 0 ? 'code' : i % 4 === 1 ? 'codeok' : 'ok';
    attempts.push({ id: n--, user: st === 'blocked' || i === 3 || i === 4 || i === 5 ? 'erickson' : p.id, ip: i >= 3 && i <= 6 ? '102.68.77.140' : ips[i % 3], status: st, at: daysAgo(Math.floor(i / 6), 17 - (i % 6) * 2, (i * 13) % 60), agent: i % 2 ? 'Chrome · Windows' : 'Edge · Windows' }); }
  S.sys = { users, roles, attempts, blockedIps: [], otp: { signatures: true, stamps: true },
    stamps: [{ id: 'st1', name: 'Records Office', text: 'RECORDS MANAGEMENT UNIT · RECEIVED', authorised: ['john', 'rachael'] }, { id: 'st2', name: 'Office of the Principal Secretary', text: 'OFFICE OF THE PRINCIPAL SECRETARY', authorised: ['vera'] }, { id: 'st3', name: 'HR Registry', text: 'HUMAN RESOURCE REGISTRY · RECEIVED', authorised: ['rachael'] }] };
  save(); return S.sys;
}
const sysUser = id => ensureSys().users.find(u => u.id === id) || { name: person(id).name, email: emailOf(person(id)) };
const sysToday = a => new Date(a.at).toDateString() === new Date().toDateString();
const sysFailedIps = () => { const Y = ensureSys(), m = {}; Y.attempts.filter(a => ['bad', 'blocked'].includes(a.status)).forEach(a => { m[a.ip] = (m[a.ip] || 0) + 1; }); return Object.entries(m).filter(([ip, c]) => c >= 3 && !Y.blockedIps.includes(ip)); };

/* ---------- Side menu ---------- */
function sysSections(L) {
  const Y = ensureSys(), t = parseHash().q?.tab || 'users', cur = parseHash().parts[0];
  const A = (k, l, i, n) => { const on = cur === 'admin' && t === k; return `<a href="#/admin?tab=${k}" class="${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''}>${ic(i)} ${l}${n ? `<span class="count">${n}</span>` : ''}</a>`; };
  return [
    ['Overview', [L('dashboard', '#/', 'Overview', 'grid')]],
    ['Access controls', [A('users', 'Users', 'users', Y.users.filter(u => u.status === 'Inactive').length), A('roles', 'Roles & routing', 'key'), A('security', 'Security audit', 'shield', sysFailedIps().length)]],
    ['Organisation', [A('org', 'Organisation settings', 'building'), A('stamps', 'Org stamps', 'stamp'), A('signing', 'Signing security', 'lock')]],
  ];
}

/* ---------- Overview ---------- */
function viewSysHome(hero) {
  const Y = ensureSys(), bad = sysFailedIps(), off = Y.users.filter(u => u.status === 'Active' && !u.twofa);
  const n = bad.length + (off.length ? 1 : 0);
  const alert = n ? `<section class="pf-alert" role="region" aria-label="Needs your attention"><h2>${plural(n, 'thing')} need${n === 1 ? 's' : ''} your attention</h2>
    <p>Repeated failed sign-ins may be someone guessing a password. Two-step sign-in keeps an account safe even if its password leaks.</p>
    <ul class="pf-rows">${bad.map(([ip, c]) => `<li class="pf-row"><span class="pf-row-t"><b>${c} failed sign-ins</b> <span class="muted">from</span> <span class="mono">${esc(ip)}</span> <span class="muted">– last ${ago(Y.attempts.filter(a => a.ip === ip)[0].at)}</span></span><button class="btn btn-light btn-xs" data-act="sysBlockIp" data-ip="${esc(ip)}">${ic('lock')} Block this address</button></li>`).join('')}
      ${off.length ? `<li class="pf-row"><span class="pf-row-t"><b>${plural(off.length, 'active user')}</b> <span class="muted">– two-step sign-in is off: ${off.slice(0, 3).map(u => esc(u.name)).join(', ')}${off.length > 3 ? '…' : ''}</span></span><button class="btn btn-light btn-xs" data-act="sys2faAll">${ic('shield')} Turn it on for them</button></li>` : ''}</ul></section>` : '';
  const tiles = [tile('users', 'Users', `${Y.users.filter(u => u.status === 'Active').length} active · ${Y.users.filter(u => u.status !== 'Active').length} inactive`, '#/admin?tab=users'),
    tile('key', 'Roles & routing', `${plural(Y.roles.length, 'role')}`, '#/admin?tab=roles'),
    tile('shield', 'Security audit', `${plural(Y.attempts.length, 'sign-in attempt')} logged`, '#/admin?tab=security', bad.length || ''),
    tile('stamp', 'Org stamps', plural(Y.stamps.length, 'stamp'), '#/admin?tab=stamps'),
    tile('lock', 'Signing security', Y.otp.signatures || Y.otp.stamps ? 'One-time code is on' : 'One-time code is off', '#/admin?tab=signing'),
    tile('userPlus', 'Create user', 'Add someone to EDRMS', 'sysUserNew')];
  const recent = Y.attempts.slice(0, 6).map(a => `<li><span class="chip ${SYS_STATUS[a.status][1]}">${SYS_STATUS[a.status][0]}</span><b>${esc(sysUser(a.user).name)}</b><span class="muted mono">${esc(a.ip)}</span><span class="muted">${ago(a.at)}</span></li>`).join('');
  return pageHead({ hero }) + `<div class="dash-stack sys-home"><div class="tiles-wrap">${alert}<div class="tiles-h"><h2>Quick actions</h2><button type="button" class="btn btn-glass btn-sm" data-act="viewAllScreens">${ic('gridView')} View all</button></div><section class="tiles" aria-label="Admin tasks">${tiles.join('')}</section></div>
    <section class="panel glass sys-recent"><div class="set-ph"><h2>${ic('shield')} Latest sign-ins</h2><a class="link-btn" href="#/admin?tab=security">Open the security audit</a></div><ul class="sys-list">${recent}</ul></section></div>`;
}

/* ---------- Admin pages ---------- */
function viewSysAdmin(q) {
  if (!isAdmin()) return viewDashboard();
  const Y = ensureSys(), tab = ['users', 'roles', 'security', 'org', 'stamps', 'signing'].includes(q.tab) ? q.tab : 'users';
  const titles = { users: ['Users', 'Everyone who can sign in to EDRMS. Edit details, reset two-step sign-in or switch an account off.'], roles: ['Roles & routing', 'Each designation and the routing job it does: the Registry Officer receives and files, a Marking Officer marks, an Action Officer acts. Changes apply straight away.'],
    security: ['Security audit', 'Every attempt to sign in. Repeated failures from one address may be someone guessing a password.'], org: ['Organisation settings', 'Settings that apply to the whole State Department.'],
    stamps: ['Org stamps', 'Digital stamps owned by the organisation, and who may apply each one.'], signing: ['Signing & stamping security', 'Ask for an emailed one-time code before a signature or stamp is accepted on a document.'] };
  const [title, sub] = titles[tab];
  let body = '', right = '';
  if (tab === 'users') {
    right = `<button class="btn btn-primary" data-act="sysUserNew">${ic('userPlus')} Create user</button>`;
    body = simpleTable(['Name', 'Phone', 'Role', 'Two-step sign-in', 'Status', 'Last sign-in', ''], Y.users.map(u => `<tr><td><div class="fname">${avatar(u.id)}<div><b>${esc(u.name)}</b><small>${esc(u.email)}</small></div></div></td>
      <td class="nowrap">${u.phone ? esc(u.phone) : '<span class="muted">—</span>'}</td><td>${esc(u.title)}</td><td data-v="${u.twofa ? 'On' : 'Off'}">${u.twofa ? '<span class="chip t-green">On</span>' : '<span class="chip t-neutral">Off</span>'}</td>
      <td data-v="${u.status}"><span class="chip ${u.status === 'Active' ? 't-green' : 't-neutral'}">${u.status}</span></td><td data-d="${u.lastLogin || ''}">${u.lastLogin ? ago(u.lastLogin) : 'Never'}</td>
      <td><div class="row-btns"><button class="btn btn-light btn-xs" data-act="sysUserEdit" data-id="${u.id}">${ic('pen')} Edit</button><button class="btn btn-light btn-xs" data-act="sysUserToggle" data-id="${u.id}">${u.status === 'Active' ? `${ic('x')} Deactivate` : `${ic('check')} Activate`}</button></div></td></tr>`),
      'No users.', { key: 'sysusers', search: 'Search users – name, email or phone', facets: [[2, 'Role'], [3, 'Two-step sign-in'], [4, 'Status']], paged: true });
  } else if (tab === 'roles') {
    right = `<button class="btn btn-primary" data-act="sysRoleEdit">${ic('plus')} New role</button>`;
    body = simpleTable(['Role', 'Initials', 'Routing job', 'Opens on', 'Users', ''], Y.roles.map(r => `<tr><td><b>${esc(r.name)}</b>${r.secretaryTo ? `<small class="sub">Secretary to the ${esc(r.secretaryTo)}</small>` : r.desc ? `<small class="sub">${esc(r.desc)}</small>` : ''}</td>
      <td class="mono">${esc(r.initials || '—')}</td><td data-v="${esc(r.routing)}"><select class="select select-xs" data-change="sysRouting" data-id="${r.id}" aria-label="Routing job for ${esc(r.name)}">${SYS_ROUTING.map(x => `<option ${x === r.routing ? 'selected' : ''}>${x}</option>`).join('')}</select></td>
      <td>${esc(r.landing)}</td><td>${Y.users.filter(u => u.title === r.name).length}</td><td><button class="btn btn-light btn-xs" data-act="sysRoleEdit" data-id="${r.id}">${ic('pen')} Edit</button></td></tr>`),
      'No roles.', { key: 'sysroles', search: 'Search roles', facets: [[2, 'Routing job']] });
  } else if (tab === 'security') {
    const c = k => Y.attempts.filter(a => k.includes(a.status)).length;
    const stat = (l, v, tone, i) => `<div class="lc-stat card"><span class="lc-ic ${tone}">${ic(i)}</span><span class="l">${l}</span><b>${v}</b></div>`;
    body = `<div class="lc-stats sys-stats">${stat('All attempts', Y.attempts.length, 't-teal', 'shield')}${stat('Signed in', c(['ok', 'codeok']), 't-teal', 'check')}${stat('Failed', c(['bad']), 't-red', 'x')}${stat('Blocked', c(['blocked']), 't-red', 'lock')}</div>
      ${sysFailedIps().map(([ip, n]) => `<p class="form-note sys-warn">${ic('info')}<span><b>${n} failed sign-ins from <span class="mono">${esc(ip)}</span>.</b> If these were not your staff, block the address.</span><button class="btn btn-light btn-xs" data-act="sysBlockIp" data-ip="${esc(ip)}">${ic('lock')} Block this address</button></p>`).join('')}
      ${Y.blockedIps.length ? `<p class="form-note">${ic('lock')}<span>Blocked addresses: ${Y.blockedIps.map(ip => `<span class="mono">${esc(ip)}</span> <button class="link-btn" data-act="sysUnblock" data-ip="${esc(ip)}">Unblock</button>`).join(' · ')}</span></p>` : ''}
      ${simpleTable(['No.', 'User', 'IP address', 'Browser', 'Result', 'When'], Y.attempts.map(a => `<tr><td class="mono">#${a.id}</td><td><b>${esc(sysUser(a.user).name)}</b><small class="sub">${esc(sysUser(a.user).email)}</small></td><td class="mono">${esc(a.ip)}</td><td>${esc(a.agent)}</td>
        <td data-v="${SYS_STATUS[a.status][0]}"><span class="chip ${SYS_STATUS[a.status][1]}">${SYS_STATUS[a.status][0]}</span></td><td data-d="${a.at}">${fmtDT(a.at)}</td></tr>`),
        'No sign-in attempts.', { key: 'sysaudit', search: 'Search – user, email or IP address', date: [5, 'From', 'To'], facets: [[1, 'User'], [4, 'Result']], paged: true })}`;
  } else if (tab === 'org') {
    const card = (i, t, d, items, h) => `<a class="card sys-org" href="${h}"><span class="rc-ic">${ic(i)}</span><div><b>${t}</b><p>${d}</p><div>${items.map(x => `<span class="chip ghost">${x}</span>`).join('')}</div></div>${ic('chevR')}</a>`;
    body = `<div class="sys-orgs">${card('key', 'Routing roles', 'Which role is the Registry Officer, a Marking Officer, an Action Officer or the HR Action Officer.', ['Registry Officer', 'Marking Officers', 'Action Officers', 'HR'], '#/admin?tab=roles')}
      ${card('stamp', 'Org stamps', 'Digital stamps owned by the organisation (e.g. Records Office) and who may apply each one.', ['Stamp images', 'Authorised users'], '#/admin?tab=stamps')}
      ${card('lock', 'Signing & stamping security', 'An emailed one-time code before a signature or stamp is accepted.', ['One-time code', 'Signatures', 'Stamps'], '#/admin?tab=signing')}
      ${card('listChecks', 'File plan', 'Classes, sub-classes and subjects used to open files.', ['Classification scheme'], '#/settings?tab=classes')}
      ${card('users', 'Users', 'Who can sign in, their roles and two-step sign-in.', ['Create', 'Edit', 'Deactivate'], '#/admin?tab=users')}
      ${card('shield', 'Security audit', 'Sign-in attempts, failures and blocked addresses.', ['Monitor', 'Block'], '#/admin?tab=security')}</div>`;
  } else if (tab === 'stamps') {
    right = `<button class="btn btn-primary" data-act="sysStampNew">${ic('plus')} New stamp</button>`;
    body = `<div class="sys-stamps">${Y.stamps.map(s => `<div class="card sys-stamp"><div class="sys-stamp-img" aria-hidden="true"><span>${esc(s.text)}</span><small>${fmtDay(now())}</small></div>
      <div><b>${esc(s.name)}</b><p class="muted">Who may apply it</p><div class="sys-chips">${s.authorised.map(id => `<span class="chip ghost">${esc(person(id).name)} <button class="link-btn" data-act="sysStampDrop" data-id="${s.id}" data-u="${id}" aria-label="Remove ${esc(person(id).name)}">${ic('x')}</button></span>`).join('') || '<span class="muted">No one yet</span>'}</div>
      <label class="sr" for="sa-${s.id}">Add a person</label><select class="select select-xs" id="sa-${s.id}" data-change="sysStampAdd" data-id="${s.id}"><option value="">Add a person…</option>${Object.values(PEOPLE).filter(p => !s.authorised.includes(p.id) && p.id !== 'sysadmin').sort(byDesig).map(p => `<option value="${p.id}">${esc(p.name)} – ${esc(p.title)}</option>`).join('')}</select></div></div>`).join('')}</div>`;
  } else if (tab === 'signing') {
    const sw = (k, l, d) => `<label class="sys-switch card"><span><b>${l}</b><small>${d}</small></span><input type="checkbox" role="switch" data-change="sysOtp" data-k="${k}" ${Y.otp[k] ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
    body = `<div class="sys-switches">${sw('signatures', 'Signatures need a one-time code', 'When someone signs a letter or minute, EDRMS emails them a code to confirm it.')}${sw('stamps', 'Stamps need a one-time code', 'When someone applies an org stamp, EDRMS emails them a code to confirm it.')}</div>
      <p class="set-note">${ic('info')} This applies to everyone in the organisation, straight away.</p>`;
  }
  const crumbs = [['Admin', '#/admin?tab=users'], [title]];
  return pageHead({ crumbs, title, sub, right }) + `<section class="panel glass">${body}</section>`;
}

function sysUserModal(id) {
  const Y = ensureSys(), u = id ? Y.users.find(x => x.id === id) : { name: '', email: '', phone: '', title: '', twofa: true }, [first, ...rest] = (u.name || '').split(' ');
  const fld = (k, l, v, req, extra = '') => `<div class="field"><label for="su-${k}">${l}${req ? ' <span class="req">*</span>' : ' <span class="muted" style="font-weight:500">(optional)</span>'}</label><input class="input" id="su-${k}" value="${esc(v || '')}" ${extra}></div>`;
  modal(`${mHead(id ? 'pen' : 'userPlus', id ? 'Edit user' : 'Create user', id ? esc(u.name) : 'They sign in with this email address.')}
    <div class="modal-b"><div class="two">${fld('first', 'First name', first, true)}${fld('other', 'Other names', rest.join(' '), false)}</div>
      <div class="two">${fld('email', 'Email address', u.email, true, 'type="email" autocomplete="off"')}${fld('phone', 'Phone number', u.phone, false, 'type="tel" placeholder="e.g. 0712 345 678" autocomplete="off"')}</div>
      <div class="field"><label for="su-role">Role <span class="req">*</span></label><select class="select" id="su-role"><option value="">Choose a role…</option>${Y.roles.map(r => `<option ${r.name === u.title ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select><span class="hint">The role decides the routing job and the page they open on.</span></div>
      <label class="check-row"><input type="checkbox" id="su-2fa" ${u.twofa ? 'checked' : ''}> Require two-step sign-in (a code by email)</label>
      <p class="hint">${ic('info')} A phone number is not needed to save a user.</p><p class="form-err" id="su-err" role="alert" hidden></p></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="sysUserSave" data-id="${id || ''}">${ic('check')} ${id ? 'Update user' : 'Create user'}</button></div>`, '', '#su-first');
}
function sysRoleModal(id) {
  const Y = ensureSys(), r = id ? Y.roles.find(x => x.id === id) : { name: '', initials: '', routing: 'Action Officer', secretaryTo: '', desc: '' };
  modal(`${mHead(id ? 'pen' : 'plus', id ? 'Edit role' : 'New role', id ? esc(r.name) : 'A designation people can be given.')}
    <div class="modal-b"><div class="two" style="grid-template-columns:2fr 1fr"><div class="field"><label for="sr-name">Role name <span class="req">*</span></label><input class="input" id="sr-name" value="${esc(r.name)}"></div>
      <div class="field"><label for="sr-ini">Initials <span class="muted" style="font-weight:500">(optional)</span></label><input class="input mono" id="sr-ini" value="${esc(r.initials)}" placeholder="e.g. PS, D/HR"></div></div>
      <p class="hint" style="margin-top:-6px">Initials are written on every comment this designation makes, so nobody has to type them.</p>
      <div class="field"><label for="sr-routing">Routing job</label><select class="select" id="sr-routing">${SYS_ROUTING.map(x => `<option ${x === r.routing ? 'selected' : ''}>${x}</option>`).join('')}</select><span class="hint">It also decides the page they open on.</span></div>
      <div class="field"><label for="sr-sec">Secretary to <span class="muted" style="font-weight:500">(optional)</span></label><select class="select" id="sr-sec"><option value="">Not a secretary</option>${Y.roles.filter(x => x.id !== id && x.routing === 'Marking Officer' || x.routing === 'Action Officer').filter(x => x.id !== id).map(x => `<option ${x.name === r.secretaryTo ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select><span class="hint">A secretary sees what that post sees and acts for it. A post has one secretary.</span></div>
      <div class="field"><label for="sr-desc">Description <span class="muted" style="font-weight:500">(optional)</span></label><textarea class="textarea" id="sr-desc">${esc(r.desc)}</textarea></div><p class="form-err" id="sr-err" role="alert" hidden></p></div>
    <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="sysRoleSave" data-id="${id || ''}">${ic('check')} Save role</button></div>`, '', '#sr-name');
}
const sysErr = (id, m) => { const e = $('#' + id); e.textContent = m; e.hidden = false; };

Object.assign(ACT, {
  sysUserNew: () => sysUserModal(),
  sysUserEdit: el => sysUserModal(el.dataset.id),
  sysUserSave: el => { const Y = ensureSys(), first = val('su-first').trim(), email = val('su-email').trim(), phone = val('su-phone').trim(), title = val('su-role');
    if (!first) return sysErr('su-err', 'Enter the first name.'); if (!/^\S+@\S+\.\S+$/.test(email)) return sysErr('su-err', 'Enter a valid email address.');
    if (!title) return sysErr('su-err', 'Choose a role.'); if (phone && !/^[+\d][\d\s-]{6,}$/.test(phone)) return sysErr('su-err', 'Enter a valid phone number, or leave it empty.');
    const name = [first, val('su-other').trim()].filter(Boolean).join(' '), twofa = $('#su-2fa').checked;
    let u = Y.users.find(x => x.id === el.dataset.id);
    if (u) Object.assign(u, { name, email, phone, title, twofa }); else { if (Y.users.some(x => x.email.toLowerCase() === email.toLowerCase())) return sysErr('su-err', 'Someone already uses this email address.'); u = { id: nid('u'), name, email, phone, title, twofa, status: 'Active', lastLogin: null }; Y.users.unshift(u); }
    save(); closeModal(); render(); toast(el.dataset.id ? `${name} updated.` : `${name} created. They can sign in with ${email}.`); },
  sys2faAll: () => { const Y = ensureSys(), list = Y.users.filter(u => u.status === 'Active' && !u.twofa); list.forEach(u => { u.twofa = true; }); save(); render(); toast(`Two-step sign-in is on for ${plural(list.length, 'user')}.`); },
  sysUserToggle: el => { const u = ensureSys().users.find(x => x.id === el.dataset.id); u.status = u.status === 'Active' ? 'Inactive' : 'Active'; save(); render(); toast(u.status === 'Active' ? `${u.name} can sign in again.` : `${u.name} is deactivated and can no longer sign in.`); },
  sysRoleEdit: el => sysRoleModal(el.dataset.id),
  sysRoleSave: el => { const Y = ensureSys(), name = val('sr-name').trim(); if (!name) return sysErr('sr-err', 'Enter the role name.');
    const routing = val('sr-routing'), data = { name, initials: val('sr-ini').trim(), routing, landing: SYS_LANDING[routing], secretaryTo: val('sr-sec'), desc: val('sr-desc').trim() };
    const r = Y.roles.find(x => x.id === el.dataset.id); if (r) Object.assign(r, data); else Y.roles.unshift({ id: nid('ro'), ...data });
    save(); closeModal(); render(); toast(`Role saved: ${name}.`); },
  sysBlockIp: el => { const Y = ensureSys(); Y.blockedIps.push(el.dataset.ip); save(); render(); toast(`${el.dataset.ip} is blocked. Sign-ins from it are refused.`); },
  sysUnblock: el => { const Y = ensureSys(); Y.blockedIps = Y.blockedIps.filter(x => x !== el.dataset.ip); save(); render(); toast(`${el.dataset.ip} is unblocked.`); },
  sysStampNew: () => { modal(`${mHead('stamp', 'New stamp', 'A digital stamp owned by the organisation.')}<div class="modal-b"><div class="field"><label for="ss-name">Name <span class="req">*</span></label><input class="input" id="ss-name" placeholder="e.g. Accounts Office"></div><div class="field"><label for="ss-text">Wording on the stamp <span class="req">*</span></label><input class="input" id="ss-text" placeholder="e.g. ACCOUNTS UNIT · RECEIVED"></div><p class="form-err" id="ss-err" role="alert" hidden></p></div>
      <div class="modal-f"><button class="btn btn-light" data-act="close">Cancel</button><button class="btn btn-primary" data-act="sysStampSave">${ic('check')} Create stamp</button></div>`, '', '#ss-name'); },
  sysStampSave: () => { const n = val('ss-name').trim(), t = val('ss-text').trim(); if (!n || !t) return sysErr('ss-err', 'Enter the name and the wording.'); ensureSys().stamps.push({ id: nid('st'), name: n, text: t.toUpperCase(), authorised: [] }); save(); closeModal(); render(); toast(`Stamp created: ${n}. Add the people who may apply it.`); },
  sysStampDrop: el => { const s = ensureSys().stamps.find(x => x.id === el.dataset.id); s.authorised = s.authorised.filter(x => x !== el.dataset.u); save(); render(); toast(`${person(el.dataset.u).name} can no longer apply ${s.name}.`); },
});
document.addEventListener('change', e => {
  const k = e.target.dataset.change; if (!k || !k.startsWith('sys')) return; const Y = ensureSys();
  if (k === 'sysRouting') { const r = Y.roles.find(x => x.id === e.target.dataset.id); r.routing = e.target.value; r.landing = SYS_LANDING[r.routing]; save(); render(); toast(`${r.name} is now: ${r.routing}.`); }
  if (k === 'sysOtp') { Y.otp[e.target.dataset.k] = e.target.checked; save(); render(); toast(`One-time code for ${e.target.dataset.k} is ${e.target.checked ? 'on' : 'off'}.`); }
  if (k === 'sysStampAdd' && e.target.value) { const s = Y.stamps.find(x => x.id === e.target.dataset.id); s.authorised.push(e.target.value); save(); render(); toast(`${person(e.target.value).name} may now apply ${s.name}.`); }
});
if (typeof LIVE_ROUTES === 'object') LIVE_ROUTES.admin = viewSysAdmin;
