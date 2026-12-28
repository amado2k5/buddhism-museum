#!/usr/bin/env python3
"""The tables of the Tibetan feast days (calendars/*.json), made from the harvested program tibcal.

usage: python3 -I tools/ingest/feast-days-tibetan.py <harvest root> <folder calendars>

The program of tibcal is run, not copied. Its days of 2026 are compared here with the published calendar of the
monastery of Mindrolling; one difference stops the script. A year in which the day is left out or doubled in the
Tibetan calendar gets no line, because no source on file says which day is then kept.
"""
import datetime, html, json, re, sys, tarfile, types
ROOT, OUT = sys.argv[1:3]
YEARS = range(2026, 2036)
with tarfile.open(f'{ROOT}/datasets/git/dorjeduck__tibcal.tar.gz') as t:
    n = next(x for x in t.getnames() if x.endswith('public/tibetan_calendar.py'))
    code = t.extractfile(n).read().decode()
tc = types.ModuleType('tibetan_calendar'); sys.modules['tibetan_calendar'] = tc
exec(compile(code, 'tibetan_calendar.py', 'exec'), tc.__dict__)

# table: month, day, title, the words by which the line of Mindrolling is found, the day of the month in words
F = {
    'losar': (1, 1, 'Losar', 'Tibetan New Year', 'first day of the first month'),
    'chotrul-duchen': (1, 15, 'Chötrul Düchen', 'Chotrul Düchen', '15th day of the first month'),
    'saga-dawa': (4, 15, 'Saga Dawa', 'Saga Dawa', '15th day of the fourth month'),
    'chokhor-duchen': (6, 4, 'Chökhor Düchen', 'First Turning of the Wheel', 'fourth day of the sixth month'),
    'lhabab-duchen': (9, 22, 'Lhabab Düchen', 'Lha Bab', '22nd day of the ninth month'),
}
t = open(f'{ROOT}/docs/leads-2026-12-27/mindrolling-calendar-2026-2027.html', errors='replace').read()
t = re.sub(r'<(script|style).*?</\1>', '', t, flags=re.S)
rows = [x.strip() for x in html.unescape(re.sub(r'<[^>]+>', '\n', t)).split('\n') if x.strip()]
MONTH = {m: i + 1 for i, m in enumerate('January February March April May June July August September October November December'.split())}
MONTH['Februar'] = 2
printed, day, year, last = {}, None, 2026, 0
for r in rows:
    m = re.fullmatch(r'(\d\d?) ([A-Z][a-z]+)', r)
    if m and m.group(2) in MONTH:
        if MONTH[m.group(2)] < last: year += 1
        last = MONTH[m.group(2)]; day = datetime.date(year, last, int(m.group(1)))
        continue
    if day:
        for k, f in F.items():
            if f[3] in r: printed.setdefault(k, []).append(day)

def days(y, month, d):
    """The days of the common calendar that carry this Tibetan date: none, one or several."""
    out = []
    for m in tc.tibetan_calendar_for_year(y).months:
        for x in m.days:
            if (x.month, x.day) == (month, d) and x.gregorian and x.gregorian.year == y: out.append(x.gregorian)
    return out

compared = 0
for k, f in F.items():
    if not printed.get(k): sys.exit(f'{k}: not found in the calendar of Mindrolling')
    for p in printed[k]:
        if days(p.year, f[0], f[1]) != [p]: sys.exit(f'{k}: Mindrolling has {p}, the table {days(p.year, f[0], f[1])}')
        compared += 1
for k, f in F.items():
    lines, out = [], []
    for y in YEARS:
        g = days(y, f[0], f[1])
        if len(g) == 1: lines.append({'feast': f'feast/{k}', 'on': str(g[0]), 'local': f'day {f[1]} of month {f[0]}, royal year {y + 127}'})
        else: out.append(y)
    n = len(printed[k])
    limits = ['The Tsurphu reckoning, and the calendars of Bhutan and Mongolia, count differently. Their days are not in this table.',
              'Only the days of the year 2026 and the New Year of 2027 could be compared with a published calendar.']
    if out: limits.append(f'{" and ".join(map(str, out))}: the calendar leaves this day out or has it twice, and no source on file says which day is kept. The table has no line for {"that year" if len(out) == 1 else "those years"}.')
    j = {'v': 1, 'id': k, 'calendar': 'tibetan', 'title': f'{f[2]}, {YEARS[0]} to {YEARS[-1]}',
         'rule': f'The table gives the {f[4]} of the Tibetan calendar in the Phugpa reckoning. The monastery of Mindrolling kept the feast on this day in 2026.',
         'source': 'source/tibcal',
         'maker': {'name': 'tibcal', 'url': 'https://github.com/dorjeduck/tibcal', 'terms': 'MIT; run to make the table, no code copied'},
         'tested': [f'the calendar of the monastery of Mindrolling for 2026 and 2027: {n} {"day" if n == 1 else "days"} of this feast compared, 0 differ ({compared} days of five feasts, 0 differ)'],
         'limits': limits, 'days': lines}
    with open(f'{OUT}/{k}.json', 'w') as h: h.write(json.dumps(j, ensure_ascii=False, indent=1) + '\n')
    print(k, len(lines), 'days, without', out)
print(compared, 'days compared, 0 differ')
