// The table of Vesak in Myanmar (calendars/vesak-myanmar.json), made from the harvested program upcal (it carries the MMCAL library).
// usage: tar -xzOf <harvest root>/datasets/git/vpnry__upcal.tar.gz <member docs/Upcal_Module.js> | node tools/ingest/feast-days-myanmar.mjs <folder calendars>
// The program is run in a closed context, not copied. Its full moons of 2026 are compared here with the list of public holidays that the
// air navigation service of Myanmar published for that year; one difference stops the script. The program itself calls its years after 2022
// uncertain, so the table has the year that was compared and no other.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const text = readFileSync(0, 'utf8');
const from = text.indexOf('function returnClass_ceMmDateTime() {');
const cut = text.slice(from, text.indexOf('\nfunction returnSunCalc()', from));
const T = vm.runInContext(`${cut.slice(0, cut.lastIndexOf('}') + 1)}\nreturnClass_ceMmDateTime()`, vm.createContext({}));
const MONTH = { 2: 'Kason', 4: 'Waso', 7: 'Thadingyut', 8: 'Tazaungmon', 12: 'Tabaung' };
const moons = {};
for (let t = Date.UTC(2026, 0, 1); t < Date.UTC(2027, 0, 1); t += 864e5) {
  const m = T.j2m(t / 864e5 + 2440588);
  if (T.cal_mp(m.md, m.mm, m.myt) === 1 && MONTH[m.mm]) moons[MONTH[m.mm]] = { on: new Date(t).toISOString().slice(0, 10), year: m.my };
}
// AIC A 03/2026 of 1 January 2026, page 1. The Lighting Festival and Tazaungmon are printed as two days; one of them is the full moon.
const printed = { Tabaung: ['2026-03-02'], Kason: ['2026-04-30'], Waso: ['2026-07-29'], Thadingyut: ['2026-10-26', '2026-10-27'], Tazaungmon: ['2026-11-23', '2026-11-24'] };
for (const [k, days] of Object.entries(printed)) if (!days.includes(moons[k]?.on)) throw new Error(`${k}: printed ${days}, computed ${moons[k]?.on}`);
const n = Object.keys(printed).length;
writeFileSync(join(process.argv[2], 'vesak-myanmar.json'), `${JSON.stringify({
  v: 1, id: 'vesak-myanmar', calendar: 'burmese', title: 'Vesak in Myanmar, 2026',
  rule: 'The full moon day of the month Kason.', source: 'source/upcal',
  maker: { name: 'upcal, with the MMCAL library', url: 'https://github.com/vpnry/upcal', terms: 'MIT; run to make the table, no code copied' },
  tested: [`the public holidays of Myanmar for 2026, published on 1 January 2026: ${n} full moons compared, 0 differ`],
  limits: ['The program calls its years after 2022 uncertain. Only 2026 was compared, so there is no other year.', 'Sri Lanka and Thailand count their own days. They are named in the text of the page and are not in this table.'],
  days: [{ feast: 'feast/vesak', on: moons.Kason.on, local: `full moon of Kason ${moons.Kason.year}`, for: 'tradition/theravada-in-myanmar' }],
}, null, 1)}\n`);
console.log(n, 'full moons compared, 0 differ;', moons.Kason.on);
