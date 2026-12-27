#!/usr/bin/env python3
"""Cuts the passages of the museum out of the harvested editions, letter for letter.

usage: python3 tools/ingest/passages-cut.py <root of the harvest> <root of the shared harvest> <folder for the files>

It writes one file for a passage, texts/passages/<slug>.json, in the form of texts/samples/*.json of
the harvest, and prints the lines for ingest/own-manifest.jsonl. No letter is typed here: a
passage is named by its file and its number, or by the words that stand at its edge.

What the script leaves out, and nothing else: white space at the end of a line and line breaks
inside a paragraph; the mark <j> of Bilara, which is an order to the printer; the numbers of the
notes of an editor, such as [3], and the notes themselves.
"""
import hashlib, json, os, re, sys, tarfile, zipfile

RAW, SHARED, OUT = sys.argv[1:4]
GIT = 'datasets/git/'
BILARA = tarfile.open(next(p for r in (RAW, SHARED) for p in [os.path.join(r, GIT, 'suttacentral__bilara-data.tar.gz')] if os.path.exists(p)))
BOOKS = zipfile.ZipFile(os.path.join(RAW, 'texts/gutenberg/gutenberg-books.zip'))
COMMIT = '8851e5e80806bf9983f0da10ddb0a9cb2032d8a0'
PALI = 'The ancient text is in the public domain by age; the repository states CC0 for its translations and says nothing separate about this edition of the Pali'
CC0 = 'CC0 1.0 (statement of the repository: all translations made in Bilara)'
PG = 'Public domain in the USA (statement of Project Gutenberg)'

def join(t, sep=' '):
    return sep.join(x.strip() for x in t.split('\n') if x.strip())

def book(n):
    t = BOOKS.read(f'pg{n}.txt').decode('utf-8').replace('\r\n', '\n')
    return t[t.index('*** START OF'):t.index('*** END OF')]

def between(t, a, b):
    if t.count(a) != 1: raise SystemExit(f'"{a}" stands {t.count(a)} times')
    i = t.index(a)
    return t[i:t.index(b, i + len(a))]

def bilara(path, lang, edition, translator, licence):
    d = json.load(BILARA.extractfile(path))
    lines = [[k, v.replace('<j>', '').strip()] for k, v in d.items() if v.strip()]
    return {'lang': lang, 'dir': 'ltr', 'edition': edition, 'translator': translator, 'licence': licence,
            'source_url': f'https://github.com/suttacentral/bilara-data/blob/{COMMIT}/{path}', 'lines': lines}

def pali(ref, folder, who):
    v = [bilara(f'root/pli/ms/sutta/kn/{folder}{ref}_root-pli-ms.json', 'pi', 'Mahāsaṅgīti edition, SuttaCentral bilara-data', None, PALI)]
    names = {'sujato': 'Bhikkhu Sujato', 'soma': 'Bhikkhuni Soma'}
    return v + [bilara(f'translation/en/{w}/sutta/kn/{folder}{ref}_translation-en-{w}.json', 'en', 'SuttaCentral bilara-data', names[w], CC0) for w in who]

def pg(n, lang, edition, translator, lines):
    if not lines or not all(w for _, w in lines): raise SystemExit(f'pg{n}: an empty line')
    return {'lang': lang, 'dir': 'ltr', 'edition': edition + f'; Project Gutenberg {n}', 'translator': translator, 'licence': PG,
            'source_url': f'https://www.gutenberg.org/ebooks/{n}', 'lines': lines}

NOTE = re.compile(r'\s?\[\d+\]')

def diamond(k, name, after):
    zh = between(book(24098), name, after)
    body = [x.strip() for x in zh.split('\n') if x.strip()][1:]
    en = between(book(64623), f'[Chapter {k}]', f'[Chapter {k + 1}]') if k < 32 else book(64623)[book(64623).index('[Chapter 32]'):]
    en = en.split('\n  [1] ')[0].split('\n', 1)[1]
    paragraphs = [NOTE.sub('', join(p)) for p in re.split(r'\n\s*\n', en) if p.strip()]
    return [pg(24098, 'lzh', '金剛般若波羅蜜經', 'Kumārajīva, into Chinese', [[f'chapter {k}', ''.join(body)]]),
            pg(64623, 'en', 'The Diamond Sutra (Chin-Kang-Ching), London 1912', 'William Gemmell', [[f'chapter {k}', ' '.join(paragraphs)]])]

def platform():
    t = book(23844); e = book(71157)
    shen = between(t, '「身是菩提樹', '」') + '」'; hui = between(t, '「菩提本無樹', '」') + '」'
    a = between(e, '“This body is the Bodhi-tree', '”') + '”'; b = between(e, '“The Bodhi is not like the tree', '”') + '”'
    return [pg(23844, 'lzh', '六祖壇經', None, [['chapter 1, verse of Shenxiu', join(shen, '')], ['chapter 1, verse of Huineng', join(hui, '')]]),
            pg(71157, 'en', 'Essays in Zen Buddhism, 1927', 'Daisetz Teitaro Suzuki', [['verse of Shenxiu', join(a)], ['verse of Huineng', join(b)]])]

def vows(first, last):
    t = book(25498)
    parts = t.split('設我得佛')[1:]
    out = []
    for k in range(first, last + 1):
        lines = [x.strip() for x in ('設我得佛' + parts[k - 1]).split('\n')]
        out.append([f'vow {k}', ''.join(x for x in lines if x and x != '?')])
    return [pg(25498, 'lzh', '佛說無量壽經', 'Attributed in the edition to Kang Sengkai (康僧鎧), into Chinese', out)]

def psalms(first, last):
    t = book(7015); out = []
    for k in range(first, last + 1):
        m = re.search(rf'\n{k}\. (.*?)(?=\n{k + 1}\. )', t, re.S)
        out.append([f'psalm {k}', join(m.group(1))])
    return [pg(7015, 'en', 'Buddhist Psalms, translated from the Japanese of Shinran Shōnin (Wisdom of the East)', 'S. Yamabe and L. Adams Beck', out)]

VAN = 'Minor Tibetan Texts I, Asiatic Society, Calcutta 1919'

def migtsema():
    t = book(67451)
    bo = [x.strip() for x in between(t, 'དམིགས་མེད་བརྩེ་བའི', '    To the unfathomable').split('\n') if x.strip()]
    en, out = between(t, '    To the unfathomable', 'The chief difference'), []
    for x in en.split('\n'):
        if x.startswith('    To '): out.append(x.strip())
        elif x.strip(): out[-1] += ' ' + x.strip()
    return [pg(67451, 'bo', VAN, None, [[f'line {i + 1}', x] for i, x in enumerate(bo)]),
            pg(67451, 'en', VAN, 'Johan van Manen', [[f'line {i + 1}', x] for i, x in enumerate(out)])]

ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV']

def unmark(x):
    # The numbers of the editor's notes go. The space before a number goes with it only after a tsheg,
    # where the edition has it for the number's sake; everywhere else the space of the edition stays.
    x = re.sub(r'(?<=\u0f0b) \[\d+\](?=[\u0f40-\u0fbc])', '', x)
    return re.sub(r' {2,}', ' ', re.sub(r'\[\d+\]', '', x)).strip()

def song():
    t = book(67451)
    bo, now, lines = between(t, '\nB. TEXT.', '\nC. THE VARIANTS.'), None, {}
    for x in bo.split('\n'):
        m = re.match(r'^(?:([IVX]+)\s+)?\s*(\d+) (\S.*)$', x)
        if not m: continue
        if m.group(1): now = ROMAN.index(m.group(1)) + 1
        lines.setdefault(now, []).append(unmark(m.group(3)))
    en = between(t, '\nD. TRANSLATION.', '\nE. ') if '\nE. ' in t else t[t.index('\nD. TRANSLATION.'):]
    out = []
    for k in range(1, 15):
        m = re.search(rf'\n{k}\.\s+(.*?)(?=\n\s*\n)', en, re.S)
        out.append([str(k), join(m.group(1))])
    if sorted(lines) != list(range(1, 15)) or any(len(v) != 4 for v in lines.values()): raise SystemExit('song: a verse has not four lines')
    return [pg(67451, 'bo', VAN, None, [[str(k), ' '.join(lines[k])] for k in range(1, 15)]),
            pg(67451, 'en', VAN, 'Johan van Manen', out)]

SEG = 'Pali: collection chapter.verse:segment, the numbers of SuttaCentral'
P = [
    ('thig-1-11', 'Therīgāthā 1.11, the verse of Muttā', SEG, lambda: pali('thig1.11', 'thig/', ['sujato', 'soma'])),
    ('thig-5-10', 'Therīgāthā 5.10, the verses of Paṭācārā', SEG, lambda: pali('thig5.10', 'thig/', ['sujato', 'soma'])),
    ('thig-6-6', 'Therīgāthā 6.6, the verses of Mahāpajāpatī Gotamī', SEG, lambda: pali('thig6.6', 'thig/', ['sujato', 'soma'])),
    ('snp-1-8', 'Sutta Nipāta 1.8, the Mettasutta', SEG, lambda: pali('snp1.8', 'snp/vagga1/', ['sujato'])),
    ('diamond-sutra-5', 'Diamond Sutra, chapter 5', 'The 32 chapters of the Chinese edition', lambda: diamond(5, '如理實見分第五', '正信希有分第六')),
    ('diamond-sutra-32', 'Diamond Sutra, chapter 32', 'The 32 chapters of the Chinese edition', lambda: diamond(32, '應化非真分第三十二', '\n\n\n\n')),
    ('platform-sutra-two-verses', 'Platform Sutra, the two verses on the wall', 'Chapter of the Chinese edition, and who wrote the verse', platform),
    ('larger-pure-land-sutra-vows-17-19', 'Larger Pure Land Sutra, vows 17 to 19', 'The vows, counted in the order in which they stand in the Chinese text', lambda: vows(17, 19)),
    ('shinran-psalms-1-6', 'Buddhist Psalms of Shinran, 1 to 6', 'The numbers of the English edition of 1921', lambda: psalms(1, 6)),
    ('migtsema', 'A daily prayer to Tsongkhapa', 'The lines as they are printed in the edition of 1919', migtsema),
    ('song-of-the-eastern-snow-mountain', 'The Song of the Eastern Snow Mountain', 'The fourteen verses, numbered by the editor in the text and in the translation', song),
]

def main():
    os.makedirs(os.path.join(OUT, 'texts/passages'), exist_ok=True)
    for slug, title, system, make in P:
        versions = make()
        body = (json.dumps({'title': title, 'reference_system': system, 'versions': versions}, ensure_ascii=False, indent=1) + '\n').encode()
        path = f'texts/passages/{slug}.json'
        with open(os.path.join(OUT, path), 'wb') as f: f.write(body)
        note = '; '.join(f"{i} {v['lang']}: {v['licence']}" for i, v in enumerate(versions))
        print(json.dumps({'source': 'museum-passage', 'source_id': slug, 'local_path': path, 'source_url': versions[0]['source_url'],
                          'license': 'Each version has its own licence: see the note', 'license_class': 'mixed',
                          'license_note': f'{note}. Cut by tools/ingest/passages-cut.py.', 'sha256': hashlib.sha256(body).hexdigest(),
                          'file_size_bytes': len(body), 'timestamp_utc': '2026-12-27T16:00:00Z', 'kind': 'scripture-sample', 'title': title}, ensure_ascii=False))

if __name__ == '__main__':
    main()
