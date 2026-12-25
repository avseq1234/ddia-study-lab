#!/usr/bin/env python3
"""Build the Traditional Chinese pages from the upstream English/Persian pages.

Source pages are read from git (SOURCE_REV), so a page can be rebuilt at any time and
upstream updates can be merged by moving SOURCE_REV. Translations live in
assets/zh/*.tsv as "source text <TAB> Chinese"; every file is one shared memory.

  python3 assets/build_zh.py status                 pages and missing segments
  python3 assets/build_zh.py extract PAGE [FROM TO] numbered segments still to translate
  python3 assets/build_zh.py load PAGE FILE         merge "number|Chinese" lines
  python3 assets/build_zh.py build [PAGE ...]       write the pages (complete ones only)
  python3 assets/build_zh.py labs                   print untranslated lab strings
  python3 assets/build_zh.py --check                fail when a built page is stale

Chinese text comes from the English block. Worked examples that exist only in Persian
are translated from Persian and appended, because other pages link to them; examples with
an English version (data-en-example) use that and take over the canonical anchor. Technical
terms are written once per paragraph as 複本(replica); see TERMS.
build_solutions.py regenerates the English/Persian solutions pages: rerun this after it.
"""
import json, re, subprocess, sys
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ZH = ROOT / 'assets' / 'zh'
SOURCE_REV = 'b8c1985'
VOID = set('area base br col embed hr img input link meta source track wbr path circle rect line polyline polygon ellipse'.split())
BLOCK = 'article|aside|p|li|ul|ol|h[1-6]|div|table|thead|tbody|tr|td|th|caption|time|dl|dt|dd|figure|figcaption|details|summary|section|header|blockquote|main|nav'
SPLIT = re.compile(r'(<pre\b.*?</pre>|<svg\b.*?</svg>|</?(?:%s)\b[^>]*>|<br\s*/?>)' % BLOCK, re.S)
TAG = re.compile(r'<(/?)([a-zA-Z0-9]+)((?:\s[^>]*?)?)(/?)>|<!--.*?-->', re.S)
ARABIC = re.compile('[\u0600-\u06ff]')
FA_DIGITS = str.maketrans('۰۱۲۳۴۵۶۷۸۹٪٫٬', '0123456789%.,')
CHROME = {'فارسی': 'EN', 'EN': 'EN'}
FONTS = ('family=Vazirmatn:wght@300;400;500;700;900', 'family=Noto+Sans+TC:wght@400;500;700;900')

# Chinese term -> (English shown, pattern that must occur in the source paragraph)
TERMS = [l.split('|', 2) for l in (ZH / 'terms.txt').read_text(encoding='utf-8').split('\n') if l and l[0] != '#']
TERMS = sorted(((z, e, re.compile(r'(?<![A-Za-z])(?:%s)' % (p[0] if p else re.escape(e)), re.I)) for z, e, *p in TERMS),
               key=lambda t: -len(t[0]))


def source(page):
    return subprocess.run(['git', 'show', f'{SOURCE_REV}:{page}'], cwd=ROOT, check=True,
                          capture_output=True).stdout.decode('utf-8')


def pages():
    out = []
    for n in range(1, 15):
        d = next(ROOT.glob(f'ch{n}-*')).name
        out += ([f'{d}/index.html'] if n > 1 else []) + [f'{d}/solutions.html']
    return out


def slots(src):
    """(lang, tag start, inner start, inner end, tag end) for outermost .fa/.en elements."""
    out, stack = [], []
    raw = [m.span() for m in re.finditer(r'<(script|style)\b.*?</\1>', src, re.S)]
    ri = 0
    for m in TAG.finditer(src):
        while ri < len(raw) and raw[ri][1] <= m.start():
            ri += 1
        if ri < len(raw) and raw[ri][0] <= m.start() or not m[2]:
            continue
        name = m[2].lower()
        if m[1]:
            if not any(x[0] == name for x in stack):
                continue
            while True:
                x = stack.pop()
                if x[0] == name:
                    break
            if x[1]:
                out.append((x[1], x[2], x[3], m.start(), m.end()))
        elif name not in VOID and not m[4]:
            c = re.search(r'\bclass="([^"]*)"', m[3] or '')
            c = c[1].split() if c else []
            lang = 'fa' if 'fa' in c else 'en' if 'en' in c else None
            stack.append((name, None if any(x[1] for x in stack) else lang, m.start(), m.end()))
    return sorted(out, key=lambda x: x[1])


def norm(s):
    return re.sub(r'\s+', ' ', s).strip()


def compact(seg):
    """Replace inline tags that carry attributes with short numbered ones."""
    tags = []
    def f(m):
        if m[1] or not (m[3] or '').strip() or not m[2]:
            return m[0]
        tags.append(m[0])
        return f'<{m[2]}{len(tags)}>'
    return TAG.sub(f, seg), tags


def expand(zh, tags):
    for i, t in enumerate(tags, 1):
        name = TAG.match(t)[2]
        if f'<{name}{i}>' not in zh:
            raise ValueError(f'missing <{name}{i}> in: {zh[:80]}')
        zh = zh.replace(f'<{name}{i}>', t)
    return zh


def unwrap(seg):
    """Peel inline wrappers around the whole segment: returns (prefix, core, suffix)."""
    pre = suf = ''
    while True:
        m = re.fullmatch(r'\s*(<(\w+)[^>]*>)(.*)(</\2>)\s*', seg, re.S)
        if not m or m[2] == 'code' or re.search(r'</?%s\b' % m[2], m[3]):
            return pre, seg.strip(), suf
        pre, seg, suf = pre + m[1], m[3], m[4] + suf


def trivial(core):
    t = re.sub(r'<code\b.*?</code>', '', core, flags=re.S)
    t = re.sub(r'&\w+;|<[^>]+>', '', t)
    return not re.search(r'[^\W\d_]', t)


def leaves(html):
    """Split block HTML into (is_text, piece)."""
    for part in SPLIT.split(html):
        if part:
            yield (not SPLIT.fullmatch(part) and bool(part.strip())), part


class Memory:
    def __init__(self):
        self.d = {}
        for f in sorted(ZH.glob('*.tsv')):
            for line in f.read_text(encoding='utf-8').split('\n'):
                if line:
                    k, v = line.split('\t')
                    self.d.setdefault(k, v)


def annotate(zh, en, seen=None):
    """First mention of a term in a paragraph becomes 中文(English)."""
    zh = re.sub(r'（([A-Za-z0-9][\x20-\x7e]*)）', r'(\1)', zh)
    hold = []
    def keep(m):
        hold.append(m[0])
        return '\x00%d\x01' % (len(hold) - 1)
    zh = re.sub(r'<code\b.*?</code>|<[^>]+>', keep, zh, flags=re.S)
    done = set()
    for term, eng, rx in TERMS:
        at = zh.find(term)
        if at < 0 or eng in done or not rx.search(re.sub(r'<[^>]+>', '', en)):
            continue
        end = at + len(term)
        rest = re.sub('\x00\\d+\x01', '', zh[end:end + 12])
        named = re.search(r'(?<![A-Za-z])%s' % re.escape(eng), zh, re.I)
        text = term if named or rest[:1] in '(（' else f'{term}({eng})'
        done.add(eng)
        hold.append(text)
        zh = zh[:at] + '\x00%d\x01' % (len(hold) - 1) + zh[end:].replace(term, '\x02' + '\x02'.join(term) + '\x02')
    zh = zh.replace('\x02', '')
    while '\x00' in zh:
        zh = re.sub('\x00(\\d+)\x01', lambda m: hold[int(m[1])], zh)
    return zh


class Page:
    def __init__(self, page, memory):
        self.page, self.mem, self.missing, self.used = page, memory.d, [], set()
        self.src = source(page)
        self.titles = {}
        for m in re.finditer(r'data-en-example="([^"]+)">\s*<p class="example-title"><b>(.*?)</b>', self.src, re.S):
            self.titles[m[1]] = norm(m[2])

    def text(self, core, note=True):
        core = norm(core)
        done = re.fullmatch(r'<!--zh-->(.*)<!--/zh-->', core)
        if done:
            return done[1]
        if trivial(core):
            return core.translate(FA_DIGITS)
        short, tags = compact(core)
        if short in CHROME:
            return CHROME[short]
        zh = self.mem.get(short)
        if zh is None:
            if short not in self.missing:
                self.missing.append(short)
            return core
        self.used.add(short)
        if note:
            zh = annotate(zh, short)
        return expand(zh, tags)

    def attrs(self, tag):
        def f(m):
            return f'{m[1]}="{escape(self.text(m[2], False))}"' if ARABIC.search(m[2]) else m[0]
        return re.sub(r'([\w-]+)="([^"]*)"', f, tag)

    def block(self, html, note=True):
        out = []
        for is_text, part in leaves(html):
            if not is_text:
                out.append(self.attrs(part) if part[0] == '<' and not part.startswith(('<pre', '<svg')) else part)
                continue
            lead, trail = re.match(r'\s*', part)[0], re.search(r'\s*$', part)[0]
            # a leading label such as <span class="tagline">Lens 1</span> is its own segment
            m = re.match(r'\s*(<span class="(?:tagline|num|tag|jump-label|kicker)">)([^<]*)(</span>)(.*)', part, re.S)
            if m and m[4].strip():
                out.append(lead + m[1] + self.text(m[2], note) + m[3])
                part = m[4]
                lead = re.match(r'\s*', part)[0]
            pre, core, suf = unwrap(part)
            out.append(lead + self.attrs(pre) + self.text(core, note) + suf + trail)
        return ''.join(out)

    def convert(self, fa, en, note):
        s = self.src
        fa_tag, fa_in = (s[fa[1]:fa[2]], s[fa[2]:fa[3]]) if fa else ('', '')
        en_tag, en_in = (s[en[1]:en[2]], s[en[2]:en[3]]) if en else ('', '')
        swap = lambda t: re.sub(r'(class="(?:[^"]* )?)(?:fa|en)((?: [^"]*)?")', r'\1zh\2', t, count=1)
        if not en:
            found = list(self.examples(fa_in))
            if found:       # the prose around it is a duplicate of the English block nearby
                return ''.join('<div class="zh">' + self.block(x, note) + '</div>\n' for x in found if not self.known(x))
            if 'example-index' in fa_tag:
                def title(m):
                    if m[1] not in self.titles:
                        return m[0]
                    t = self.text(self.titles[m[1]], False)
                    return f'<a href="#{m[1]}"><!--zh-->{re.sub("^範例：", "", t)}<!--/zh--></a>'
                fa_in = re.sub(r'<a href="#([^"]+)">(.*?)</a>', title, fa_in, flags=re.S)
            return self.attrs(swap(fa_tag)) + self.block(fa_in, note) + s[fa[3]:fa[4]]
        inner = en_in
        tag, end = swap(en_tag), s[en[3]:en[4]]
        if fa:
            names = lambda h: [m[2] for m in TAG.finditer(h) if m[2] and not m[1]]
            if names(fa_in) == names(en_in):      # same skeleton: keep the canonical ids
                opens = iter([m[0] for m in TAG.finditer(fa_in) if m[2] and not m[1]])
                def pick(m):
                    if m[1] or not m[2]:
                        return m[0]
                    f = next(opens)
                    i = re.search(r'\sid="[^"]*"', f)
                    t = re.sub(r'\sid="[^"]*"', '', m[0])
                    extra = ''.join(re.findall(r'\sdata-(?:reviewed-exercise|example-version|example-part)="[^"]*"', f))
                    t = re.sub(r'\sdata-(?:reviewed-exercise|example-version|example-part)="[^"]*"', '', t)
                    return t[:len(m[2]) + 1] + (i[0] if i else '') + extra + t[len(m[2]) + 1:]
                inner = TAG.sub(pick, en_in)
            else:
                inner = re.sub(r'(<[^>]*?)\sid="[^"]*"', r'\1', en_in)
            if re.match(r'<(\w+)', fa_tag)[1] == re.match(r'<(\w+)', en_tag)[1]:
                tag = self.attrs(swap(fa_tag))
        out = self.anchor(self.block(inner, note))
        if fa and 'technical-example' in fa_in and 'technical-example' not in inner:
            for ex in self.examples(fa_in):
                if self.known(ex):
                    continue
                out += '\n' + self.block(ex, note)
        return tag + out + end

    def known(self, html):
        return re.search(r'id="([^"]+)"', html)[1] in self.titles

    @staticmethod
    def anchor(html):
        def f(m):
            parts = iter(['setup', 'steps', 'result'])
            body = re.sub(r'<p(?: data-example-part="\w+")?><b>', lambda _: f'<p data-example-part="{next(parts)}"><b>', m[2])
            return ('<div class="technical-example concept-example callout" data-example-version="technical-v2" '
                    f'id="{m[1]}">{body}</div>')
        return re.sub(r'<div(?: [^>]*)? class="callout" data-en-example="([^"]+)">(.*?)</div>', f, html, flags=re.S)

    @staticmethod
    def examples(html):
        for m in re.finditer(r'<div class="technical-example', html):
            depth = 0
            for t in re.finditer(r'<(/?)div\b[^>]*>', html[m.start():]):
                depth += -1 if t[1] else 1
                if not depth:
                    yield html[m.start():m.start() + t.end()]
                    break

    def build(self):
        s, o = self.src, slots(self.src)
        quiet = [m.span() for m in re.finditer(r'<(header class="topbar|nav class="toc|p class="crumb|title)\b.*?</(?:header|nav|p|title)>', s, re.S)]
        edits, i = [], 0
        while i < len(o):
            a, b = o[i], o[i + 1] if i + 1 < len(o) else None
            note = not any(x <= a[1] < y for x, y in quiet)
            if b and a[0] != b[0] and not s[a[4]:b[1]].strip():
                fa, en = (a, b) if a[0] == 'fa' else (b, a)
                zh = self.convert(fa, en, note)
                edits.append((fa[1], fa[4], zh))
                if norm(s[en[2]:en[3]]) == 'فارسی':
                    edits.append((en[2], en[3], '中文'))
                i += 2
            else:
                zh = self.convert(a if a[0] == 'fa' else None, a if a[0] == 'en' else None, note)
                edits.append((a[1], a[4], zh) if a[0] == 'fa' else (a[1], a[1], zh))
                i += 1
        edits.sort()
        out, at = [], 0
        for x, y, t in edits:
            out += [self.outside(s[at:x]), t]
            at = y
        s = ''.join(out + [self.outside(s[at:])])
        title = self.text(re.search(r'data-title-en="([^"]*)"', self.src)[1], False)
        s = re.sub(r'<html\b[^>]*>', lambda m: re.sub(r'data-title-fa="[^"]*"', f'data-title-zh="{title}"', m[0]).replace('lang="en"', 'lang="zh-Hant"'), s, count=1)
        s = re.sub(r'<title>.*?</title>', f'<title>{title}</title>', s, count=1, flags=re.S)
        s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{title}：互動圖表、逐步解說與面試重點的繁體中文研讀指南。">', s, count=1)
        s = s.replace(*FONTS)
        s = re.sub(r'(<script src="((?:\.\./)+assets/)glossary-data\.js"></script>)', r'\1\n<script src="\2glossary-zh.js"></script>', s)
        return s

    def outside(self, html):
        """Shared markup between the language blocks: only stray Persian needs work."""
        if not ARABIC.search(html):
            return html
        out = []
        for part in re.split(r'(<pre\b.*?</pre>|<script\b.*?</script>|<style\b.*?</style>|<title>.*?</title>|<(?:html|meta)\b[^>]*>|<[^>]+>)', html, flags=re.S):
            if not ARABIC.search(part) or part.startswith(('<script', '<style', '<title', '<html', '<meta')):
                out.append(part)
            elif part.startswith('<pre'):     # shared code: every Persian comment line follows its English twin
                body = part[:-6].split('\n')
                out.append('\n'.join(x for x in body if not ARABIC.search(x)) + '</pre>')
            elif part[0] == '<':
                out.append(self.attrs(part))
            else:
                t = part.translate(FA_DIGITS)
                out.append(re.match(r'\s*', t)[0] + self.text(t.strip()) + re.search(r'\s*$', t)[0] if ARABIC.search(t) else t)
        return ''.join(out)


def refresh_chapter_1():
    """Chapter 1's page was translated by hand; only its term notes are generated."""
    path = ROOT / 'ch1-tradeoffs/index.html'
    s = path.read_text(encoding='utf-8')
    s = re.sub(r'(<[^>]*class=")((?:[^"]* )?)zh((?: [^"]*)?")', r'\1\2fa\3', s)
    o, edits = slots(s), []
    toc = re.search(r'<nav class="toc">.*?</nav>', s, re.S).span()
    head = re.search(r'<header class="topbar">.*?</header>', s, re.S).span()
    for a, b in zip(o, o[1:]):
        if {a[0], b[0]} != {'fa', 'en'} or s[a[4]:b[1]].strip():
            continue
        fa, en = (a, b) if a[0] == 'fa' else (b, a)
        if any(x <= fa[1] < y for x, y in (toc, head)):
            continue
        E = [p for t, p in leaves(s[en[2]:en[3]]) if t]
        Z = list(leaves(s[fa[2]:fa[3]]))
        n = sum(t for t, _ in Z)
        whole, k, out = s[en[2]:en[3]], 0, []
        for t, p in Z:
            if t:
                p = annotate(p, E[k] if len(E) == n else whole)
                k += 1
            out.append(p)
        edits.append((fa[2], fa[3], ''.join(out)))
    for x, y, t in sorted(edits, reverse=True):
        s = s[:x] + t + s[y:]
    s = re.sub(r'(<[^>]*class=")((?:[^"]* )?)fa((?: [^"]*)?")', r'\1\2zh\3', s)
    return path, s


def lab_strings():
    js = r"""
const {models}=require('./assets/concept-labs.js');
const clone=s=>JSON.parse(JSON.stringify(s)),out={};
for(const m of Object.values(models)){const S=new Set(),q=[m.initial()],seen=new Set();
 for(const b of [m.title,m.prompt,m.assumption,...m.labels,...m.actions.map(a=>a.label)])S.add(b.zh===b.en?b.en:'');
 while(q.length){const s=q.pop(),k=JSON.stringify(s);if(seen.has(k))continue;seen.add(k);if(s.message.zh===s.message.en)S.add(s.message.en);
  for(const a of m.actions)if(a.when(s)){const n=clone(s);a.run(n);q.push(n);}}
 S.delete('');out[m.id]=[...S];}
console.log(JSON.stringify(out));"""
    return json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, check=True, capture_output=True).stdout)


def main(argv):
    cmd, args = argv[0] if argv else 'status', argv[1:]
    mem = Memory()
    if cmd == 'labs':
        only = set(args)
        n = 0
        for lab, strings in lab_strings().items():
            for t in strings:
                n += 1
                if not only or lab in only:
                    print(f'{n}|{t}')
        return 0
    if cmd == 'extract':
        p = Page(args[0], mem)
        p.build()
        lo, hi = (int(args[1]), int(args[2])) if len(args) > 2 else (1, 10 ** 9)
        (ZH / '.pending').write_text(json.dumps([args[0], p.missing], ensure_ascii=False), encoding='utf-8')
        for i, t in enumerate(p.missing, 1):
            if lo <= i <= hi:
                print(f'{i}|{t}')
        return 0
    if cmd == 'load':
        page, pending = json.loads((ZH / '.pending').read_text(encoding='utf-8'))
        assert page == args[0], f'pending list is for {page}'
        rows, bad = [], 0
        for line in Path(args[1]).read_text(encoding='utf-8').split('\n'):
            if not line.strip():
                continue
            i, zh = line.split('|', 1)
            en, zh = pending[int(i) - 1], zh.strip()
            tags = lambda t: sorted(re.findall(r'<\w+\d+>|</?(?:b|i|em|strong|code|span|a|small)>', t))
            if tags(en) != tags(zh):
                print('TAGS', i, tags(en), tags(zh)); bad += 1; continue
            if ARABIC.search(zh) or '\t' in zh:
                print('CHARS', i); bad += 1; continue
            rows.append(f'{en}\t{zh}')
        f = ZH / (page.replace('/', '-').replace('.html', '') + '.tsv')
        old = f.read_text(encoding='utf-8') if f.exists() else ''
        have = {r.split('\t')[0] for r in old.split('\n') if r}
        f.write_text(old + ''.join(r + '\n' for r in rows if r.split('\t')[0] not in have), encoding='utf-8')
        print(f'loaded {len(rows)}, rejected {bad}, pending were {len(pending)}')
        return bool(bad)
    status = 0
    for page in [a for a in args if a != '--check'] or pages():
        p = Page(page, mem)
        html = p.build()
        path = ROOT / page
        if cmd == 'build' and not p.missing:
            path.write_text(html, encoding='utf-8')
        now = path.read_text(encoding='utf-8')
        state = 'built' if now == html else 'stale'
        if 'data-title-zh=' not in now[:1000] and p.missing:
            state = 'untranslated'
        elif state == 'stale':
            status = 1
        if cmd != '--check' or state == 'stale':
            print(f'{state:13}{page}  missing {len(p.missing)} segments, {sum(map(len, p.missing))} characters')
    if cmd == 'build' and not args:
        path, s = refresh_chapter_1()
        path.write_text(s, encoding='utf-8')
    return status if cmd in ('--check', 'build') else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
