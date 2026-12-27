"""Cuts the rows of GeoNames that this museum uses out of the world file, letter for letter.

GeoNames is CC BY 4.0 (credit: GeoNames). The world file has 13 million rows and no line in a manifest of the harvest; the museum
keeps only the rows whose numbers stand in tools/ingest/geonames-ids.txt, in a small file of its own with its line in
ingest/own-manifest.jsonl. Nothing is changed in a row.

    python3 tools/ingest/geonames-cut.py <allCountries.zip> <the museum's own raw folder>
"""
import hashlib, json, os, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = 'datasets/places/geonames-buddhism.tsv'
STAMP = '2026-12-27T15:00:00Z'

def main(world, own):
    ids = {l.split('#')[0].strip() for l in open(os.path.join(HERE, 'geonames-ids.txt'), encoding='utf8')} - {''}
    rows = {}
    z = zipfile.ZipFile(world)
    with z.open(z.namelist()[0]) as f:
        for b in f:
            i = b[:b.index(b'\t')].decode()
            if i in ids: rows[i] = b
    gone = ids - set(rows)
    if gone: sys.exit(f'GeoNames has no row for {sorted(gone)}')
    data = b''.join(rows[i] for i in sorted(rows, key=int))
    path = os.path.join(own, OUT)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'wb').write(data)
    line = {'source': 'geonames', 'source_id': 'geonames-buddhism', 'local_path': OUT, 'source_url': 'https://download.geonames.org/export/dump/',
            'license': 'CC BY 4.0', 'license_class': 'cc-by', 'license_note': f'{len(rows)} rows of allCountries.zip, daily extract of 26 December 2026, cut by tools/ingest/geonames-cut.py. Credit: GeoNames.',
            'sha256': hashlib.sha256(data).hexdigest(), 'file_size_bytes': len(data), 'timestamp_utc': STAMP, 'kind': 'places'}
    man = os.path.join(ROOT, 'ingest', 'own-manifest.jsonl')
    old = [l for l in open(man, encoding='utf8')] if os.path.exists(man) else []
    old = [l for l in old if json.loads(l)['local_path'] != OUT]
    open(man, 'w', encoding='utf8').writelines(old + [json.dumps(line, ensure_ascii=False) + '\n'])
    print(len(rows), 'rows')

if __name__ == '__main__': main(*sys.argv[1:3])
