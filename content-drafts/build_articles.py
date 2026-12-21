# Converts the article drafts (a1-a3.txt) into web/app/content/articles.js.
import json, re, sys, html
src, out = sys.argv[1], sys.argv[2]
LINKS = {
  'my kitchens page': '/kitchens',
  'my built-ins page': '/built-ins',
  'my mudroom lockers page': '/mudroom-lockers',
}
def para(t):
    t = html.escape(t, quote=False)
    for k, v in LINKS.items():
        t = t.replace(k, f'<a href="{v}">{k}</a>')
    return t
arts = []
for n in ('a1', 'a2', 'a3'):
    a = {'sections': [], 'faq': []}
    sec = None; in_faq = False; q = None
    for line in open(f'{src}/{n}.txt').read().split('\n'):
        line = line.rstrip()
        if not line: continue
        m = re.match(r'^(SLUG|TITLE|SEO|DESC|PROJECT|HERO|QUICK|END|Q|A): (.*)$', line)
        if line.startswith('## '):
            h = line[3:]
            if h == 'FAQ': in_faq = True; continue
            sec = {'h': h, 'p': []}; a['sections'].append(sec); continue
        if m:
            k, v = m.groups()
            if k == 'Q': q = v; continue
            if k == 'A': a['faq'].append({'q': q, 'a': v}); continue
            key = {'SLUG':'slug','TITLE':'title','SEO':'seoTitle','DESC':'description','PROJECT':'project','HERO':'hero','QUICK':'quick','END':'end'}[k]
            a[key] = v; continue
        sec['p'].append(para(line))
    a['published'] = '2026-12-21'
    arts.append(a)
js = ("// Blog articles (Bob, 2026-12-21: three articles, written in his voice with\n"
      "// the bob-voice skill). Every claim comes from Duse's old site copy or the\n"
      "// project photos. Section paragraphs may hold <a> links to project pages.\n\n"
      "export const ARTICLES = " + json.dumps(arts, indent=2, ensure_ascii=False) + ";\n\n"
      "export const article = (slug) => ARTICLES.find((a) => a.slug === slug);\n")
open(out, 'w').write(js)
print(len(arts), 'articles;', [len(x['sections']) for x in arts], 'sections;', [len(x['faq']) for x in arts], 'faq')
