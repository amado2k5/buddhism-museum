#!/usr/bin/env python3
"""Cuts the quotations of the records out of the harvested files, letter for letter.

usage: python3 tools/ingest/quotes-cut.py <root of the harvest>

The table tools/ingest/quotes.json names for each quotation the record, the file, the page of a
pdf, and the first and last words. The script cuts everything between them, joins the lines, and
compares the result with the sentence that stands in ingest/selected/. It writes nothing. A
quotation that is not in its file, or whose first words begin two different passages, or that differs, is a fault.
A file inside a zip is written as path.zip!member. A pdf is read with pdftotext; a word that a
line break cut in two is joined again.
"""
import glob, json, os, re, subprocess, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
HYPHEN = re.compile('(\\w)[\u2010\u2011\u00ad-]\\s*\\n\\s*(\\w)')

def flat(t):
    return re.sub(r'\s+', ' ', t).strip()

def text(root, file, page=None):
    if file.endswith('.pdf'):
        run = subprocess.run(['pdftotext', '-f', str(page), '-l', str(page), os.path.join(root, file), '-'], capture_output=True, check=True)
        return flat(HYPHEN.sub(r'\1\2', run.stdout.decode('utf-8', 'replace')))
    if '!' in file:
        z, m = file.split('!')
        return flat(zipfile.ZipFile(os.path.join(root, z)).read(m).decode('utf-8'))
    return flat(open(os.path.join(root, file), encoding='utf-8').read())

def cut(whole, start, end):
    found, at = [], whole.find(start)
    while at >= 0:
        found.append(whole[at:whole.index(end, at) + len(end)])
        at = whole.find(start, at + 1)
    if not found:
        raise SystemExit(f'"{start}" is not in the file')
    if len(set(found)) > 1:
        raise SystemExit(f'"{start}" begins {len(found)} different passages in the file')
    return found[0]

def main():
    root = sys.argv[1]
    rows = json.load(open(os.path.join(HERE, 'quotes.json'), encoding='utf-8'))['quotes']
    said = {}
    for f in glob.glob(os.path.join(HERE, '../../ingest/selected/*.json')):
        for r in json.load(open(f, encoding='utf-8'))['records']:
            said.setdefault(r['id'], []).extend(x['t'] for x in r.get('said', []))
    bad = 0
    for q in rows:
        c = cut(text(root, q['file'], q.get('page')), q['from'], q['to'])
        if not any(c in t for t in said.get(q['record'], [])):
            bad += 1
            print('FAIL', q['record'], c[:160])
    print(f'{len(rows)} quotations, {bad} faults')
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
