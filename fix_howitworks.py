#!/usr/bin/env python3
import os
import re
from pathlib import Path

# Files with HowItWorks steps array that need fixing
files_to_fix = [
    "app/tools/base64-encoder/page.tsx",
    "app/tools/binary-to-text/page.tsx",
    "app/tools/lorem-ipsum-generator/page.tsx",
    "app/tools/remove-duplicates/page.tsx",
    "app/tools/random-number-generator/page.tsx",
    "app/tools/password-generator/page.tsx",
    "app/tools/sort-text/page.tsx",
    "app/tools/text-case-converter/page.tsx",
    "app/tools/word-counter/page.tsx",
]

for file_path in files_to_fix:
    full_path = Path(file_path)
    if full_path.exists():
        with open(full_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Replace desc: with description: in HowItWorks steps
        # This pattern looks for { title: '...', desc: '...', icon: '...' }
        content = re.sub(
            r"(\{\s*title:\s*'[^']*',\s*)desc:(\s*'[^']*',)",
            r"\1description:\2",
            content
        )
        # Also handle cases with desc before title
        content = re.sub(
            r"(\{\s*)desc:(\s*'[^']*',)",
            r"\1description:\2",
            content
        )
        
        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"✓ Fixed {file_path}")
    else:
        print(f"✗ File not found: {file_path}")

print("\nDone!")
