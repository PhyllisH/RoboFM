// Language switch. English lives in index.html; Chinese lives in zh.js.
// #zh or #en at the end of the link opens that language.
{
const root = document.documentElement, button = document.getElementById('lang');
const BLOCK = 'p,h1,h2,h3,h4,figcaption,blockquote,dd,dt,footer';
const SKIP = 'script,style,code,#bib,#lang';
const norm = s => s.replace(/\s+/g, ' ').trim();
const dict = new Map(Object.entries(ZH));
for (const k in ZH_STEPS) TRACES[k].steps.forEach((s, i) => { if (ZH_STEPS[k][i]) dict.set(s[1], ZH_STEPS[k][i]); });
const PATTERNS = [ // texts that contain a changing number
  [/^(\d+)× speed$/, '$1 倍速'],
  [/^(\d+) reasoning steps$/, '共 $1 步推理'],
  [/^\+([\d.]+) points$/, '+$1 个百分点'],
  [/^(\d+) episodes$/, '$1 次测试'],
  [/^Real robot: (.+)$/, (_, t) => '真机：' + (dict.get(t) || t)],
  [/^OOD, (\d+) episodes$/, 'OOD，$1 次测试']];
const lookup = s => {
  if (dict.has(s)) return dict.get(s);
  for (const [re, to] of PATTERNS) if (re.test(s)) return s.replace(re, to);
};
const texts = new Map(), blocks = new Map(), attrs = [];
const title = document.title;
let lang = 'en';

const text = n => {
  if (!n.parentElement || n.parentElement.closest(SKIP)) return;
  const zh = lookup(norm(n.data));
  if (zh === undefined || zh === n.data) return;
  const out = n.data.replace(n.data.trim(), () => zh); // keep the spaces around it
  texts.set(n, [n.data, out]); n.data = out;
};
const walk = el => {
  if (el.nodeType === 3) return text(el);
  if (el.nodeType !== 1 || el.closest(SKIP)) return;
  for (const b of [el, ...el.querySelectorAll(BLOCK)]) {
    if (!b.matches(BLOCK) || !b.children.length || b.querySelector(BLOCK)) continue;
    const zh = dict.get(norm(b.innerHTML));
    if (zh !== undefined) { blocks.set(b, b.innerHTML); b.innerHTML = zh; }
  }
  const w = document.createTreeWalker(el, 4), list = [];
  while (w.nextNode()) list.push(w.currentNode);
  list.forEach(text);
};
const watch = new MutationObserver(list => {
  for (const m of list) for (const n of m.addedNodes) walk(n);
  watch.takeRecords();
});
const set = to => {
  if (to !== lang) {
    // keep the reader at the same place while the text length changes
    const seen = scrollY > 200 && [...document.querySelectorAll('#page>*')].find(e => e.getBoundingClientRect().bottom > 80);
    const top = seen && seen.getBoundingClientRect().top;
    watch.disconnect(); lang = to;
    document.title = to === 'zh' ? 'RoboRFM 项目主页' : title;
    root.lang = to === 'zh' ? 'zh-CN' : 'en';
    if (to === 'zh') {
      walk(document.body);
      for (const e of document.querySelectorAll('[aria-label],[alt]')) for (const a of ['aria-label', 'alt']) {
        const v = e.getAttribute(a), zh = v && lookup(v);
        if (zh) { attrs.push([e, a, v]); e.setAttribute(a, zh); }
      }
      watch.observe(document.body, { childList: true, subtree: true });
    } else {
      for (const [n, [en, zh]] of texts) if (n.data === zh) n.data = en;
      for (const [b, en] of blocks) b.innerHTML = en;
      for (const [e, a, v] of attrs) e.setAttribute(a, v);
      texts.clear(); blocks.clear(); attrs.length = 0;
    }
    if (seen) scrollBy({ top: seen.getBoundingClientRect().top - top, behavior: 'instant' });
  }
  button.textContent = to === 'zh' ? 'English' : '中文';
  button.lang = to === 'zh' ? 'en' : 'zh-CN';
  button.setAttribute('aria-label', to === 'zh' ? 'Switch to English' : '切换到中文');
};
button.onclick = () => {
  const to = lang === 'zh' ? 'en' : 'zh';
  set(to);
  try { localStorage.setItem('lang', to); } catch {}
  try { history.replaceState(null, '', '#' + to); } catch {}
};
const fromLink = () => /^#(zh|en)$/.exec(location.hash)?.[1];
let saved; try { saved = localStorage.getItem('lang'); } catch {}
set(fromLink() || (saved === 'zh' ? 'zh' : 'en'));
addEventListener('hashchange', () => { const l = fromLink(); if (l) set(l); });
}
