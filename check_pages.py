import re, glob

files = glob.glob('app/tools/**/*.tsx', recursive=True)
issues = []

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()

    # Check 1: Extra-indented compare table div (bad)
    if re.search(r' {14,}<div className="j2p-compare-table', content):
        issues.append(('EXTRA_INDENT', f))

    # Check 2: Triple closing div after map (orphan div still there)
    if re.search(r'\s+\)\)\}\n\s+</div>\n\s+</div>\n\s+</div>\n', content):
        issues.append(('TRIPLE_DIV', f))

if issues:
    print(f'ISSUES FOUND ({len(issues)}):')
    for kind, f in issues:
        print(f'  {kind}: {f}')
else:
    print('ALL CLEAN - No broken patterns found')
