#!/usr/bin/env python3
"""Install the skill locally and open the offline style & color preview."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import webbrowser

src = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
targets = {
    'codex': Path(os.environ.get('CODEX_HOME',Path.home()/'.codex'))/'skills',
    'claude': Path.home()/'.claude/skills',
    'agents': Path.home()/'.agents/skills',
    'antigravity': Path.home()/'.gemini/config/skills',
}
parser.add_argument('--agent', choices=targets, default='codex')
parser.add_argument('--dir', type=Path, help='Custom parent skills directory')
parser.add_argument('--no-open', action='store_true', help='Print the preview path only')
args = parser.parse_args()
base = (args.dir or targets[args.agent]).expanduser().resolve()
dst = base/'louise-slides'
if dst.exists() or dst.is_symlink():
    sys.exit(f'{dst} already exists. No files replaced.')
base.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory(dir=base) as tmp:
    staging = Path(tmp)/'louise-slides'
    staging.mkdir()
    for entry in ('SKILL.md','LICENSE','NOTICES.md','assets','scripts','examples','references','agents'):
        if (src/entry).is_dir():
            shutil.copytree(src/entry, staging/entry,
                            ignore=shutil.ignore_patterns('__pycache__','*.pyc','.DS_Store'))
        else:
            shutil.copy2(src/entry, staging/entry)
    subprocess.run([sys.executable, str(staging/'scripts/render.py'), '--preview', '-o', str(staging/'preview.html')],check=True,stdout=subprocess.PIPE)
    staging.rename(dst)
preview = dst/'preview.html'
print(dst)
print(preview.as_uri())
if not args.no_open:
    webbrowser.open(preview.as_uri())
