import re, glob

files = glob.glob('app/tools/**/*.tsx', recursive=True)
fixed = []

for f in files:
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()

    original = content

    # We need to fix unescaped & in JSX prop strings (description="...", title="...", etc.)
    # Pattern: inside a JSX attribute value (double-quoted), & not followed by amp; apos; lt; gt; #
    # Strategy: find JSX string attributes and replace & with &amp; inside them

    def fix_jsx_attr(m):
        inner = m.group(1)
        # Replace & not already escaped
        inner = re.sub(r'&(?!amp;|apos;|lt;|gt;|quot;|#)', '&amp;', inner)
        return f'"{inner}"'

    # Fix double-quoted JSX attribute values that span a single line
    content = re.sub(r'"([^"\n]*&[^"\n]*)"', fix_jsx_attr, content)

    if content != original:
        with open(f, 'w', encoding='utf-8', newline='') as fh:
            fh.write(content)
        fixed.append(f)

print(f'Fixed {len(fixed)} files:')
for f in fixed:
    print(f'  {f}')
if not fixed:
    print('No files needed fixing')
