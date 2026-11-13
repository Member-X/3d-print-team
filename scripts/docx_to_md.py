import sys, zipfile, re, html

src, dst = sys.argv[1], sys.argv[2]
x = zipfile.ZipFile(src).read('word/document.xml').decode('utf8')
out = []
for p in re.findall(r'<w:p[ >].*?</w:p>', x, re.S):
    t = ''.join(re.findall(r'<w:t[^>]*>(.*?)</w:t>', p, re.S))
    t = html.unescape(t).strip()
    if t:
        out.append(t)
open(dst, 'w', encoding='utf8').write('\n\n'.join(out))
print(dst, len(out), 'paragraphs', len(' '.join(out).split()), 'words')
