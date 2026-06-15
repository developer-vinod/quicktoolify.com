import re, glob

files = glob.glob('app/tools/**/*.tsx', recursive=True)
fixed = []

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()

    original = content

    # Fix orphan closing div after usecases/features grid map
    # Pattern: ))}
    #               </div>    <- extra (was j2p-compare-scroll or similar orphan)
    #             </div>      <- correct (closes j2p-usecases-grid or j2p-compare-table)
    # Fix: remove the extra </div>

    # Case 1: 14-space </div> followed by 12-space </div> after ))}
    content = re.sub(
        r'(\s+\)\)\}\n)([ ]{14,16}</div>\n)([ ]{12}</div>\n)',
        lambda m: m.group(1) + m.group(3),
        content
    )

    # Case 2: 14-space </div> followed by 12-space </div> (usecases grid orphan)
    content = re.sub(
        r'(\s+\)\)\}\n)([ ]{14}</div>\n)([ ]{12}</div>\n)',
        lambda m: m.group(1) + m.group(3),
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
