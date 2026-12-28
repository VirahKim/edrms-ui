/* A realistic number of files: about 2,000 more, built from the State Department's file plan (and HR personnel files).
   Same every time (seeded), kept light (two small folios each) so the demo stays quick. */
(() => {
const DEPT = { ADM: 'Administration', HR: 'Human Resource Management', ACC: 'Accounts', SCM: 'Supply Chain Management', MI: 'Medical Infrastructure' };
const COLS = ['blue', 'green', 'yellow', 'red', 'manila', 'purple', 'orange', 'grey'];
const FROM = ['Kenyatta National Hospital', 'KEMSA', 'KMPDC', 'Moi Teaching and Referral Hospital', 'National Treasury', 'Public Service Commission', 'County Department of Health, Nakuru', 'County Department of Health, Kisumu', 'Office of the Auditor-General', 'Ministry of Interior', 'Directorate of ICT', 'Kenya Medical Training College'];
const PLACES = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Garissa', 'Machakos', 'Nyeri', 'Kakamega', 'Kericho', 'Meru', 'Embu'];
const FIRST = ['James', 'Mary', 'Peter', 'Grace', 'John', 'Faith', 'David', 'Mercy', 'Samuel', 'Esther', 'Joseph', 'Ruth', 'Daniel', 'Agnes', 'Paul', 'Lucy', 'Kevin', 'Joyce', 'Brian', 'Caroline'];
const LAST = ['Otieno', 'Wanjiku', 'Kamau', 'Achieng', 'Mutua', 'Njeri', 'Kiprono', 'Atieno', 'Mwangi', 'Chebet', 'Omondi', 'Wambui', 'Kariuki', 'Akinyi', 'Kiptoo', 'Nyambura', 'Odhiambo', 'Jeptoo', 'Ndungu', 'Muthoni'];
const CADRES = ['Nursing Officer', 'Clinical Officer', 'Medical Officer', 'Pharmacist', 'Laboratory Technologist', 'Health Records and Information Officer', 'Records Management Officer', 'Accountant', 'Supply Chain Management Officer', 'Driver'];
let seed = 20261228; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648; const pick = a => a[Math.floor(rnd() * a.length)];
const day = (d, h = 9) => { const t = new Date(); t.setDate(t.getDate() - d); t.setHours(h, Math.floor(rnd() * 60), 0, 0); return t.toISOString(); };
let ed = 5000;
const folio = (fid, n, title, from, d) => ({ id: `${fid}d${n}`, folio: String(n), title, kind: 'letter', mime: 'PDF', from, date: day(d), edms: 'EDMS-0001-2026-' + String(ed++).padStart(7, '0'),
  pages: 1 + Math.floor(rnd() * 3), sizeKB: 120 + Math.floor(rnd() * 400), minutes: [], stickies: [], signed: false, status: 'filed', to: 'The Principal Secretary, State Department for Medical Services' });
function bulkFiles() {
  seed = 20261228; ed = 5000;
  const out = [], refs = FILE_PLAN.map(([, r]) => r), leaves = FILE_PLAN.filter(([, r]) => r.split('/').length >= 4 && !refs.some(x => x.startsWith(r + '/')));   /* every subject with no sub-files, in all classes */
  let n = 0;
  /* Main Registry: each subject in the file plan gets several files (by year, county or volume) */
  while (out.length < 1650) {
    const [name, ref] = leaves[n % leaves.length], cls = ref.split('/')[1], round = Math.floor(n / leaves.length); n++;
    if (cls === 'HR' && rnd() < .5) continue;
    const kind = round % 3, yr = 2026 - (round % 6), place = pick(PLACES);
    const fname = kind === 0 ? `${name} – ${yr}` : kind === 1 ? `${name} – ${place}` : `${name} – Vol. ${2 + (round % 4)}`;
    const id = 'bf' + out.length, d = 20 + Math.floor(rnd() * 1400);
    const from = pick(FROM);
    const secret = out.length % 19 === 7;   /* about 1 in 19 files is kept in the Secret Registry */
    out.push({ id, name: fname, ref: `${ref.replace(/\/+$/, '')}/${round + 1}`, vol: kind === 2 ? String(2 + (round % 4)) : '1', registry: secret ? 'secret' : 'main', type: 'original', bulk: true,
      cover: { color: pick(COLS), dept: DEPT[cls] || 'Administration' }, createdBy: 'john', created: day(d), visibility: 'organization', confidentiality: secret ? 'Secret' : rnd() < .15 ? 'Confidential' : 'Restricted',
      description: `${name}${kind === 1 ? ', ' + place : ''}.`, stage: 'filed', withUser: 'registry', updated: day(Math.max(1, d - Math.floor(rnd() * 15))), movements: [],
      docs: [folio(id, 1, `${name} – correspondence`, from, d), ...(rnd() < .6 ? [folio(id, 2, `Re: ${name}`, pick(FROM), Math.max(1, d - 7))] : [])],
      state: 'Open', activity: d > 1000 ? 'Semi-Current' : 'Current', cabinet: `Cabinet ${1 + Math.floor(rnd() * 24)}`, shelf: `Shelf ${'ABCDEF'[Math.floor(rnd() * 6)]}` });
  }
  /* HR Registry: personnel files, one per officer, found by P/NO */
  for (let i = 0; i < 400; i++) {
    const nm = `${pick(FIRST)} ${pick(LAST)}`, pno = String(1990000000 + Math.floor(rnd() * 39999999)), cadre = pick(CADRES), id = 'bp' + i, d = 30 + Math.floor(rnd() * 3000);
    out.push({ id, name: `${nm} (P/NO ${pno})`, ref: `P/NO ${pno}`, pno, cadre, designation: `${cadre} ${['I', 'II', 'III'][i % 3]}`, vol: '1', registry: 'hr', type: 'original', personnel: true, bulk: true,
      cover: { color: 'blue', dept: 'Human Resource Management' }, createdBy: 'rachael', created: day(d), visibility: 'department', scopeDept: 'Directorate of Human Resource Management', confidentiality: 'Confidential',
      description: `Personnel file of ${nm}, ${cadre}.`, stage: 'filed', withUser: 'registry', updated: day(Math.max(1, Math.floor(d / 3))), movements: [],
      docs: [folio(id, 1, `Letter of first appointment – ${nm}`, 'Public Service Commission', d)], state: 'Open', activity: 'Current', cabinet: 'HR Cabinet ' + (1 + i % 6), shelf: `Digit ${pno.slice(-1)}`, room: 'HR Registry – Room 12' });
  }
  return out;
}
const addBulk = s => { if (s.bulkSeed === 4) return; s.files = s.files.filter(f => !f.bulk); s.files.push(...bulkFiles()); s.bulkSeed = 4; };   /* 4: with the Secret Registry */   /* 2: all classes (ACC, SCM, MI too) */
const _seed = seedState; seedState = () => { const s = _seed(); addBulk(s); return s; };   /* resets keep the full set */
addBulk(S); save();
})();
