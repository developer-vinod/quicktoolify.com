import re, glob

files = glob.glob('app/tools/**/*.tsx', recursive=True)
fixed = []

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()

    original = content

    # Fix: Remove j2p-compare-scroll wrapper (opening tag)
    # Pattern: any whitespace + <div className="j2p-compare-scroll">\n
    content = re.sub(r'\n[ \t]*<div className="j2p-compare-scroll">\n', '\n', content)

    # Fix: Clean up the broken closing pattern left by removing j2p-compare-scroll
    # After ))} the pattern is now:
    #   ))}
    #   </div>   <- closes j2p-compare-table  (correct, keep)
    #   </div>   <- was closing j2p-compare-scroll (orphan, remove)
    #   </div>   <- closes j2p-seo-content (keep)
    # But we need to be careful - only target the compare table area

    # Find all occurrences of: ))} then whitespace+</div> appearing 3 times
    # where the middle one is the orphan
    content = re.sub(
        r'(\s+\)\)\}\n)([ \t]+</div>\n)([ \t]+</div>\n)([ \t]+</div>\n)',
        lambda m: (
            # Check indentation levels to determine which is orphan
            m.group(1) + m.group(2) + m.group(4)
            if len(m.group(3).strip()) == 0
            else m.group(0)
        ),
        content
    )

    # Also fix the specific pattern in merge-pdf and similar:
    # ))}
    #               </div>       <- closes j2p-compare-table with extra indent
    #           </div>           <- closes j2p-compare-scroll (orphan)
    #         </section>
    # Should be:
    # ))}
    #             </div>         <- closes j2p-compare-table
    #           </div>           <- closes j2p-seo-content
    #         </section>

    # Fix triple closing: ))} + 3 closing divs -> ))} + 2 closing divs
    content = re.sub(
        r'(\)\)\}\n)([ \t]{14,}</div>\n)([ \t]{10,}</div>\n)([ \t]{8,}</section>)',
        lambda m: m.group(1) + '            </div>\n' + '          </div>\n' + m.group(4),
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
