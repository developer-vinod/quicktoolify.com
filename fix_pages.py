import re, glob

files = glob.glob('app/tools/**/*.tsx', recursive=True)
fixed = []

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()

    original = content

    # Fix 1: Extra-indented j2p-compare-table opening (>14 spaces before it)
    # Normalize to exactly 12 spaces
    content = re.sub(
        r' {14,}(<div className="j2p-compare-table)',
        r'            \1',
        content
    )

    # Fix 2: Double closing </div> after compare table map
    # Pattern: ))} \n spaces</div> \n spaces</div> \n spaces</div>
    # The triple close means: map-row-close + table-close + orphan-scroll-close + section-close
    # We want to remove the orphan one (3rd div becomes 2nd)
    content = re.sub(
        r'(\s+\)\)\}\n)(\s+</div>\n)(\s+</div>\n)(\s+</div>\n)',
        lambda m: m.group(1) + m.group(2) + m.group(4),
        content
    )

    if content != original:
        with open(f, 'w', encoding='utf-8', newline='') as fh:
            fh.write(content)
        fixed.append(f)

print(f'Fixed {len(fixed)} files:')
for f in fixed:
    print(f'  {f}')

if not fixed:
    print('No files needed fixing')
