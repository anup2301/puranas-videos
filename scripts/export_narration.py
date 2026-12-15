#!/usr/bin/env python3
"""Write stories/<id>/narration.txt for VoiceStudio: one paragraph per script line, blank line between lines.

  python scripts/export_narration.py 018-hanuman-curse
  python scripts/export_narration.py 018-hanuman-curse --respell     (spell hard names the way the voice should say them)
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RESPELL = {'Hanuman': 'HUN-oo-mahn', 'Markandeya': 'mar-kun-DAY-ya', 'Yama': 'YAH-mah', 'Brahma': 'BRAH-mah', 'Vayu': 'VAH-yoo',
           'Jambavan': 'JUM-bah-vahn', 'Parvati': 'PAR-vuh-tee', 'Kesari': 'KAY-suh-ree', 'Rahu': 'RAH-hoo', 'Indra': 'IN-druh'}

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    sid = sys.argv[1]; respell = '--respell' in sys.argv
    script = json.loads((ROOT / 'stories' / sid / 'script.en.json').read_text())
    lines = [l['text'] for l in script['lines']]
    if respell:
        for name, say in RESPELL.items(): lines = [re.sub(rf'\b{name}\b', say, t) for t in lines]
    out = ROOT / 'stories' / sid / 'narration.txt'
    out.write_text('\n\n'.join(lines) + '\n')
    print('wrote', out, f'({len(lines)} lines, {sum(len(t.split()) for t in lines)} words)')

if __name__ == '__main__': main()
