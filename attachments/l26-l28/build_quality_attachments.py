#!/usr/bin/env python3
"""Build or read back the offline student source ZIP without fetching dependencies."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BUNDLE = HERE / 'quality-labs.zip'
HANDOUTS = [HERE / 'START-HERE.md', *sorted(HERE.glob('lesson*/*.md'))]
EXACT = ['package.json', 'package-lock.json', '.nvmrc', '.gitignore', 'playwright.config.ts', '.github/workflows/playwright.yml']

def source_paths():
    return sorted([ROOT / p for p in EXACT] + [p for p in (ROOT / 'lab').rglob('*') if p.is_file()])

def sha(data):
    return hashlib.sha256(data).hexdigest()

def members():
    return {'quality-labs/' + str(p.relative_to(ROOT)): p.read_bytes() for p in source_paths()}

def metadata():
    return {
        'format': 1,
        'scope': 'Local reviewed L26/L28 source companion; not live delivery',
        'narration_source': 'Saved lesson 26 and 28 scripts; comparison recorded in each handout',
        'successors': [
            {'lesson': 26, 'slot': 1, 'original': '01-tests-checkout-accessibility.spec.ts.txt', 'successor': 'lesson26/01-accessibility-test.md'},
            {'lesson': 26, 'slot': 2, 'original': '02-Accessibility-scan-commands.txt', 'successor': 'lesson26/02-offline-setup.md'},
            {'lesson': 26, 'slot': 3, 'original': '03-Finding-record.txt', 'successor': 'lesson26/03-finding-record.md'},
            {'lesson': 28, 'slot': 1, 'original': '01-visual-baseline.spec.ts.txt', 'successor': 'lesson28/01-visual-baseline-test.md'},
            {'lesson': 28, 'slot': 2, 'original': '02-Visual-baseline-review.txt', 'successor': 'lesson28/02-baseline-review.md'},
        ],
        'required_companion': 'quality-labs.zip',
        'excluded_prerequisites': ['Node/npm binaries', 'npm cache', 'node_modules', 'Chromium binaries', 'OS libraries'],
        'engine': {'name': 'axe-core', 'version': '4.13.0', 'sha256': 'c24f097bd2f451d4f933e8bc7d8d539f8672a2ebcb5cc9f9f3eec8ca9470a0c1'},
        'baseline_sha256': 'd1495a37525cd5be0585be51804850d9858b257d25fa9ecdfdd808baa5871ff9',
    }

def inventory(data):
    entries = [(name, sha(body)) for name, body in data.items()]
    for p in [*HANDOUTS, HERE / 'successor-map.json', HERE / 'build_quality_attachments.py', BUNDLE]:
        entries.append((str(p.relative_to(HERE)), sha(p.read_bytes())))
    return ''.join(f'{digest}  {name}\n' for name, digest in sorted(entries))

def verify():
    data = members()
    with zipfile.ZipFile(BUNDLE) as archive:
        assert archive.testzip() is None
        assert len(archive.namelist()) == len(set(archive.namelist()))
        assert set(archive.namelist()) == set(data)
        for name, body in data.items():
            assert archive.read(name) == body, name
        for name in archive.namelist():
            assert name.startswith('quality-labs/') and '..' not in Path(name).parts
            assert not any(x in Path(name).parts for x in ['node_modules', '.git', 'playwright-report', 'test-results'])
    assert (HERE / 'SHA256SUMS').read_text() == inventory(data)
    assert json.loads((HERE / 'successor-map.json').read_text()) == metadata()
    assert len(HANDOUTS) == 6
    for p in HANDOUTS:
        for link in re.findall(r'\]\(([^)]+)\)', p.read_text()):
            assert not re.match(r'\w+://', link), (p, link)
            assert (p.parent / link).resolve().is_file(), (p, link)
    package = json.loads(data['quality-labs/package.json'])
    lock = json.loads(data['quality-labs/package-lock.json'])
    assert package['devDependencies'] == {'@playwright/test': '1.64.1'}
    assert lock['packages']['node_modules/@playwright/test']['version'] == '1.64.1'
    assert sha(data['quality-labs/lab/vendor/axe.min.js']) == metadata()['engine']['sha256']
    assert sha(data['quality-labs/lab/tests/visual.spec.ts-snapshots/completed-item-chromium-linux.png']) == metadata()['baseline_sha256']
    for name, digest in [('DejaVuSans.ttf', 'ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280'), ('DejaVuSans-Bold.ttf', '5c1247acef7f2b8522a31742c76d6adcb5569bacc0be7ceaa4dc39dd252ce895')]:
        assert sha(data['quality-labs/lab/reference-fonts/' + name]) == digest
    print(f'PASS: {len(data)} exact ZIP members; five mapped successors + start guide; links, hashes, lockfile, assets/licenses read back offline')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true', help='read back only; no changes')
    args = parser.parse_args()
    if not args.check:
        with zipfile.ZipFile(BUNDLE, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
            for name, body in members().items():
                info = zipfile.ZipInfo(name, date_time=(2026, 12, 7, 0, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                info.external_attr = 0o100644 << 16
                archive.writestr(info, body)
        (HERE / 'successor-map.json').write_text(json.dumps(metadata(), indent=2) + '\n')
        (HERE / 'SHA256SUMS').write_text(inventory(members()))
    verify()
