import { DOCS, PAPERS, TRACKS, PHOTOS, LINKS, POSTS, REPOS } from './data.js';

/* ------------------------------------------------------------------ *
 * Small DOM helpers — every node is constructed, never string-built.
 * ------------------------------------------------------------------ */
const $ = (sel, root = document) => root.querySelector(sel);

const RAW = '';
const RAW_Q = '';
const fileHref = (name) => `${RAW}${name.split('/').map(encodeURIComponent).join('/')}${RAW_Q}`;

function h(tag, props, ...children) {
  const node = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'dataset') Object.assign(node.dataset, v);
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else if (k in node && k !== 'list') node[k] = v;
      else node.setAttribute(k, v);
    }
  }
  append(node, children);
  return node;
}

function append(node, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

/** Render a string or a run array ([{text, href?, code?, strong?}]) into a fragment. */
function rich(content) {
  if (typeof content === 'string') return document.createTextNode(content);
  const frag = document.createDocumentFragment();
  for (const run of content) {
    let node;
    if (run.href) {
      const external = /^https?:/.test(run.href);
      node = h('a', {
        href: run.href,
        ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
        text: run.text,
      });
      if (external) node.append(h('span', { class: 'ext', 'aria-hidden': 'true', text: '↗' }));
    } else if (run.code) {
      node = h('code', { text: run.text });
    } else if (run.strong) {
      node = h('strong', { text: run.text });
    } else {
      node = document.createTextNode(run.text);
    }
    frag.appendChild(node);
  }
  return frag;
}

const arrowIcon = (cls) =>
  h('svg', { class: cls, viewBox: '0 0 16 16', 'aria-hidden': 'true', html: '<path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"/>' });

/* ------------------------------------------------------------------ *
 * Theme
 * ------------------------------------------------------------------ */
const themeBtn = $('#themeBtn');
const root = document.documentElement;

function paintTheme() {
  const t = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = t === 'light' ? '深色' : '浅色';
  themeBtn.setAttribute('aria-label', `切换${next}模式`);
  themeBtn.setAttribute('aria-pressed', String(t === 'light'));
}

function setTheme(t, persist = true) {
  root.setAttribute('data-theme', t);
  if (persist) {
    try { localStorage.setItem('zhiyin-theme', t); } catch { /* private mode */ }
  }
  paintTheme();
}

themeBtn.addEventListener('click', () => {
  setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
});
paintTheme();

/* ------------------------------------------------------------------ *
 * Toast
 * ------------------------------------------------------------------ */
const toastEl = $('#toast');
let toastTimer = 0;
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('is-on'), 2400);
}

const promoBuy = $('#promoBuy');
if (promoBuy) {
  promoBuy.addEventListener('click', () => toast('已加入购物车 · RMB 1'));
}

/* ------------------------------------------------------------------ *
 * Scroll progress + sticky nav border
 * ------------------------------------------------------------------ */
const progressBar = $('#progressBar');
const nav = $('.nav');
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  nav.classList.toggle('is-scrolled', window.scrollY > 4);
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
onScroll();

/* ------------------------------------------------------------------ *
 * Clock + local visit counter
 * ------------------------------------------------------------------ */
const footClock = $('#footClock');
function tick() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  footClock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
tick();
window.setInterval(tick, 1000);

try {
  const visits = Number(localStorage.getItem('zhiyin-visits') || '0') + 1;
  localStorage.setItem('zhiyin-visits', String(visits));
  $('#visitCount').textContent = String(visits).padStart(3, '0');
} catch { /* storage unavailable */ }

/* ------------------------------------------------------------------ *
 * Home — papers
 * ------------------------------------------------------------------ */
const paperRowsEl = $('#paperRows');

const paperPdfLink = (p) =>
  h('a', { class: 'paper__pdf', href: fileHref(p.pdf), target: '_blank', rel: 'noopener' },
    h('span', { text: '论文全文' }),
    arrowIcon('paper__pdf-arrow'),
  );

const paperMeta = (p, credit = true) => [
  h('span', { class: 'paper__venue', text: p.venueLong }),
  ...(p.group === 'tech' ? [] : [h('span', { class: 'paper__dot', 'aria-hidden': 'true' }),
  h('span', { class: 'paper__credit', text: credit ? p.credit : p.role })]),
];

const paperFigure = (p) =>
  h(p.pdf ? 'a' : 'div', {
    class: 'paper__fig',
    href: p.pdf ? fileHref(p.pdf) : null,
    target: p.pdf ? '_blank' : null,
    rel: p.pdf ? 'noopener' : null,
    'aria-label': p.pdf ? `打开论文 PDF：${p.title}` : null,
  },
    h('img', {
      src: p.figure,
      alt: `论文主图：${p.title}`,
      width: p.figureW,
      height: p.figureH,
      loading: 'lazy',
      decoding: 'async',
    }),
    p.pdf ? h('span', { class: 'paper__hint', 'aria-hidden': 'true', text: 'PDF' }) : null,
  );

function paperCard(p, figIndex) {
  const lead = p.featured ? ' paper--lead' : '';
  if (!p.figure) {
    return h('article', { class: `paper paper--compact${lead}` },
      h('p', { class: 'paper__meta' }, ...paperMeta(p, false)),
      h('h3', { class: 'paper__title', text: p.title }),
      h('span', { class: 'paper__status', text: 'PDF 暂未公开' }),
    );
  }
  const flip = figIndex % 2 === 1 ? ' is-flip' : '';
  return h('article', { class: `paper${lead}${flip}` },
    paperFigure(p),
    h('div', { class: 'paper__body' },
      h('p', { class: 'paper__meta' }, ...paperMeta(p)),
      h('h3', { class: 'paper__title', text: p.title }),
      h('p', { class: 'paper__authors', text: p.authors }),
      p.excerpt ? h('p', { class: 'paper__note', text: p.excerpt }) : null,
      p.pdf ? paperPdfLink(p) : null,
    ),
  );
}

const paperGroups = [
  ['published', '已发表 / 录用'],
  ['tech', '技术报告'],
];
let figIndex = 0;
for (const [gid, label] of paperGroups) {
  const list = PAPERS.filter((p) => p.group === gid);
  if (!list.length) continue;
  paperRowsEl.append(
    h('div', { class: 'papergroup' },
      h('span', { class: 'papergroup__label', text: label }),
      h('span', { class: 'papergroup__count', text: `${list.length} 篇` }),
    ),
  );
  for (const p of list) {
    paperRowsEl.append(paperCard(p, figIndex));
    if (p.figure) figIndex += 1;
  }
}

const songs = $('#songs');
for (const t of TRACKS) {
  const url = 'https://music.163.com/#/search/m/?s=' + encodeURIComponent(t.title+' '+t.artist) + '&type=1';
  songs.append(h('a',{class:'song',href:url,target:'_blank',rel:'noopener noreferrer'},
    h('img',{src:t.cover,alt:'',loading:'lazy'}),h('span',{},h('b',{text:t.title}),h('small',{text:t.artist})),h('span',{text:'↗'})));
}
const [leadPost, ...restPosts] = POSTS;

$('#featuredPost').append(
  h('a', { class: 'feature', href: `#/doc/${leadPost.key}` },
    h('p', { class: 'feature__top' },
      h('span', { class: 'feature__tag', text: leadPost.tag }),
      h('span', { class: 'feature__dot', 'aria-hidden': 'true' }),
      h('time', { class: 'feature__date', datetime: leadPost.date, text: leadPost.date }),
      h('span', { class: 'feature__dot', 'aria-hidden': 'true' }),
      h('span', { text: `${leadPost.minutes} 分钟` }),
    ),
    h('h3', { text: leadPost.title }),
    h('p', { text: leadPost.excerpt }),
    h('span', { class: 'feature__more', text: '读全文' }, arrowIcon('feature__arrow')),
  ),
);

$('#postRows').append(
  ...restPosts.map((p) =>
    h('li', {},
      h('a', { class: 'row', href: `#/doc/${p.key}` },
        h('time', { class: 'row__date', datetime: p.date, text: p.date }),
        h('span', {},
          h('span', { class: 'row__title', text: p.title }),
          h('span', { class: 'row__ex', text: p.excerpt }),
        ),
        h('span', { class: 'row__tag', text: p.tag }),
        arrowIcon('row__arrow'),
      ),
    ),
  ),
);

$('#repoRows').append(
  ...REPOS.map((r) =>
    h('a', { class: 'repo', href: r.href, target: '_blank', rel: 'noopener noreferrer' },
      h('span', {},
        h('span', { class: 'repo__name', text: r.name }),
        h('span', { class: 'repo__meta', text: r.desc }),
      ),
      h('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true', html: '<path d="M5 11 11 5M6 5h5v5"/>' }),
    ),
  ),
);

/* ------------------------------------------------------------------ *
 * Home — guestbook
 * ------------------------------------------------------------------ */
const GUEST_KEY = 'zhiyin-guestbook';
const guestForm = $('#guestForm');
const guestName = $('#guestName');
const guestText = $('#guestText');
const guestList = $('#guestList');
const textCount = $('#textCount');

let guestEntries = [];
try {
  const raw = JSON.parse(localStorage.getItem(GUEST_KEY) || '[]');
  if (Array.isArray(raw)) guestEntries = raw.filter((e) => e && typeof e.text === 'string');
} catch { guestEntries = []; }

function deleteGuest(entry) {
  if (!window.confirm('确定删除这条留言吗？删除后无法恢复。')) return;
  const remaining = guestEntries.filter(item => item !== entry);
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(remaining));
  } catch {
    toast('无法保存更改，留言未删除');
    return;
  }
  guestEntries = remaining;
  paintGuests();
  toast('留言已删除');
}

function paintGuests() {
  guestList.replaceChildren();
  if (!guestEntries.length) {
    guestList.append(
      h('div', { class: 'gempty' },
        h('b', { text: '还没有人留言。' }),
        h('span', { text: '空的就空着，比放两条假的强。' }),
      ),
    );
    return;
  }
  for (const entry of guestEntries) {
    const initial = (entry.name || '?').trim().slice(0, 1).toUpperCase();
    guestList.append(
      h('article', { class: 'gitem', role: 'listitem' },
        h('span', { class: 'gitem__who', 'aria-hidden': 'true', text: initial }),
        h('div', {},
          h('header', { class: 'gitem__head' },
            h('span', { class: 'gitem__name', text: entry.name }),
            h('time', { class: 'gitem__time', datetime: entry.date, text: entry.date }),
            h('button', { type: 'button', class: 'gitem__delete', text: '删除',
              'aria-label': '删除' + entry.name + '的留言', onclick: () => deleteGuest(entry) }),
          ),
          h('p', { class: 'gitem__body', text: entry.text }),
        ),
      ),
    );
  }
}

function growTextarea() {
  guestText.style.height = 'auto';
  guestText.style.height = `${Math.min(guestText.scrollHeight, 360)}px`;
  textCount.textContent = String(guestText.value.length);
}

guestText.addEventListener('input', growTextarea);
growTextarea();

guestForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = guestName.value.trim().slice(0, 20);
  const text = guestText.value.trim().slice(0, 200);
  if (!name || !text) {
    toast('名字和内容都填一下');
    return;
  }
  const d = new Date();
  const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  guestEntries.unshift({ name, text, date: stamp });
  guestEntries = guestEntries.slice(0, 30);
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(guestEntries));
  } catch {
    toast('浏览器没让存，这条只在本次有效');
  }
  guestForm.reset();
  guestText.style.height = '';
  growTextarea();
  paintGuests();
  toast('写进来了，只在这台浏览器上');
  guestText.focus();
});

paintGuests();

/* ------------------------------------------------------------------ *
 * Router
 * ------------------------------------------------------------------ */
const homeView = $('#homeView');
const docView = $('#docView');
const baseTitle = document.title;

const views = {
  home: homeView,
  doc: docView,
};

function showOnly(name) {
  for (const [key, node] of Object.entries(views)) node.hidden = key !== name;
}

function jumpTop() {
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  root.style.scrollBehavior = prev;
}

function scrollToAnchor(id, smooth = true) {
  const target = document.getElementById(id);
  if (!target) { jumpTop(); return; }
  requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  });
}

function renderDoc(key) {
  const doc = DOCS[key];
  if (!doc) return false;

  $('#docGroup').textContent = doc.group;
  $('#docKicker').textContent = doc.group;
  const title = $('#docTitle');
  title.textContent = doc.title;
  $('#docLede').textContent = doc.lede;

  const meta = $('#docMeta');
  meta.replaceChildren(...doc.meta.map((m) => h('span', { text: m })));

  const body = $('#docBody');
  body.replaceChildren(...doc.blocks.map(renderBlock));

  const related = $('#docRelated');
  related.replaceChildren(
    ...doc.related
      .filter((k) => DOCS[k])
      .map((k) =>
        h('a', { href: `#/doc/${k}` },
          h('b', { text: DOCS[k].title }),
          h('span', { text: DOCS[k].group }),
        ),
      ),
  );
  document.title = `${doc.title} — 余芷茵`;
  return true;
}

function renderBlock(block) {
  switch (block.type) {
    case 'h3':
    case 'h2':
      return h('h2', { text: block.text });
    case 'ul':
    case 'ol':
      return h(block.type, {}, ...block.items.map((item) => h('li', {}, rich(item))));
    case 'quote':
      return h('blockquote', {}, rich(block.content));
    case 'code':
      return h('pre', {}, h('code', { text: block.text }));
    case 'note':
      return h('p', { class: 'note' }, rich(block.content));
    case 'links':
      return h('div', { class: 'links' },
        ...block.items.map((item) =>
          h('a', { href: item.href },
            h('span', { class: 'when', text: item.when }),
            h('span', {},
              h('b', {}, rich(item.title)),
              h('span', { class: 'sub', text: item.sub }),
            ),
            h('span', { class: 'arrow', text: '→' }),
          ),
        ),
      );
    default:
      return h('p', {}, rich(block.content));
  }
}

function route() {
  const hash = location.hash || '';
  const safe = (fn, fallback = '#top') => {
    if (fn()) return true;
    history.replaceState(null, '', fallback);
    return false;
  };

  if (hash.startsWith('#/doc/')) {
    const key = decodeURIComponent(hash.slice(6));
    if (!safe(() => renderDoc(key))) { showOnly('home'); document.title = baseTitle; jumpTop(); }
    else { showOnly('doc'); jumpTop(); setTimeout(() => $('#docTitle').focus({ preventScroll: true }), 40); }
    onScroll();
    return;
  }

  showOnly('home');
  document.title = baseTitle;
  if (hash && hash !== '#top') scrollToAnchor(hash.slice(1));
  else jumpTop();
  onScroll();
}

window.addEventListener('hashchange', route);
route();

/* ------------------------------------------------------------------ *
 * Command palette
 * ------------------------------------------------------------------ */
const cmdk = $('#cmdk');
const cmdkInput = $('#cmdkInput');
const cmdkList = $('#cmdkList');
const cmdkEmpty = $('#cmdkEmpty');
const RECENT_KEY = 'zhiyin-recent';
let recent = [];
try {
  const raw = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  if (Array.isArray(raw)) recent = raw.filter((x) => typeof x === 'string').slice(0, 5);
} catch { recent = []; }

const entries = [];
const sections = [
  ['papers', '论文'],
  ['music', '我喜欢的音乐'],
  ['writing', '最近写的'],
  ['guestbook', '留言板'],
];
for (const [id, label] of sections) {
  entries.push({ group: '本页', label, hint: `#${id}`, run: () => { location.hash = `#${id}`; } });
}
for (const paper of PAPERS) {
  entries.push({
    group: '论文',
    label: paper.title,
    hint: paper.venue,
    keywords: `${paper.authors} ${paper.role}`,
    run: () => {
      if (paper.pdf) window.open(fileHref(paper.pdf), '_blank', 'noopener,noreferrer');
      else location.hash = '#papers';
    },
  });
}
for (const [key, doc] of Object.entries(DOCS)) {
  entries.push({ group: '页面', label: doc.title, hint: doc.group, keywords: key, run: () => { location.hash = `#/doc/${key}`; } });
}
for (const link of LINKS) {
  entries.push({
    group: '链接',
    label: link.name,
    hint: link.meta,
    run: () => {
      const href = link.file ? fileHref(link.href) : link.href;
      if (/^https?:/.test(href)) window.open(href, '_blank', 'noopener,noreferrer');
      else location.href = href;
    },
  });
}
entries.push({ group: '操作', label: '切换深浅色', hint: 'theme', run: () => themeBtn.click() });
entries.push({
  group: '操作',
  label: '复制邮箱 zhiyinyu25@stu.pku.edu.cn',
  hint: 'copy',
  run: async () => {
    try {
      await navigator.clipboard.writeText('zhiyinyu25@stu.pku.edu.cn');
      toast('邮箱已复制');
    } catch {
      toast('zhiyinyu25@stu.pku.edu.cn');
    }
  },
});
entries.push({ group: '操作', label: '回到顶部', hint: 'top', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) });

let filtered = [];
let selected = 0;
let lastFocus = null;

const norm = (s) => s.toLowerCase();

function markLabel(text, query) {
  const frag = document.createDocumentFragment();
  if (!query) { frag.append(text); return frag; }
  const lower = norm(text);
  let at = 0;
  let found = lower.indexOf(query, at);
  while (found !== -1) {
    if (found > at) frag.append(text.slice(at, found));
    frag.append(h('mark', { text: text.slice(found, found + query.length) }));
    at = found + query.length;
    found = lower.indexOf(query, at);
  }
  if (at < text.length) frag.append(text.slice(at));
  return frag;
}

function buildPool(query) {
  if (query) {
    return entries.filter((e) => norm(`${e.label} ${e.hint || ''} ${e.keywords || ''} ${e.group}`).includes(query));
  }
  const seen = new Set();
  const pool = [];
  for (const label of recent) {
    const match = entries.find((e) => e.label === label);
    if (match && !seen.has(match.label)) {
      pool.push({ ...match, group: '最近使用', recent: true });
      seen.add(match.label);
    }
  }
  for (const e of entries) {
    if (seen.has(e.label)) continue;
    pool.push(e);
    seen.add(e.label);
  }
  return pool;
}

function paintCmdk(query = '') {
  const q = query.trim().toLowerCase();
  filtered = buildPool(q).slice(0, 60);
  selected = 0;
  cmdkList.replaceChildren();
  cmdkEmpty.hidden = filtered.length > 0;
  cmdkEmpty.textContent = q ? `没有找到“${query.trim()}”。换个词，或者按 Esc 走。` : '';

  let group = '';
  filtered.forEach((item, i) => {
    if (item.group !== group) {
      group = item.group;
      cmdkList.append(h('p', { class: 'cmdk__group', text: group }));
    }
    const row = h('button', {
      class: 'cmdk__item',
      type: 'button',
      role: 'option',
      id: `cmdk-opt-${i}`,
      'aria-selected': String(i === selected),
      onclick: () => choose(i),
      onmousemove: () => { if (selected !== i) { selected = i; syncSelected(false); } },
    },
      h('span', { class: 'k', 'aria-hidden': 'true', text: item.recent ? '↺' : item.group }),
      h('b', {}, markLabel(item.label, q)),
      h('small', { text: item.hint || '' }),
    );
    cmdkList.append(row);
  });
  syncSelected(false);
}

function syncSelected(scroll = true) {
  const rows = cmdkList.querySelectorAll('.cmdk__item');
  rows.forEach((row, i) => row.setAttribute('aria-selected', String(i === selected)));
  const active = rows[selected];
  if (active) {
    cmdkInput.setAttribute('aria-activedescendant', active.id);
    if (scroll) active.scrollIntoView({ block: 'nearest' });
  } else {
    cmdkInput.removeAttribute('aria-activedescendant');
  }
}

function choose(index) {
  const item = filtered[index];
  if (!item) return;
  recent = [item.label, ...recent.filter((l) => l !== item.label)].slice(0, 5);
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent)); } catch { /* ignore */ }
  cmdk.close();
  window.setTimeout(item.run, 20);
}

function openCmdk() {
  if (cmdk.open) return;
  lastFocus = document.activeElement;
  cmdkInput.value = '';
  paintCmdk('');
  cmdk.showModal();
  cmdkInput.focus();
}

cmdkInput.addEventListener('input', () => paintCmdk(cmdkInput.value));
cmdkInput.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    selected = Math.min(filtered.length - 1, selected + 1);
    syncSelected();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    selected = Math.max(0, selected - 1);
    syncSelected();
  } else if (event.key === 'Enter') {
    event.preventDefault();
    choose(selected);
  }
});
cmdk.addEventListener('close', () => {
  const back = lastFocus && document.contains(lastFocus) ? lastFocus : $('#searchBtn');
  if (back) back.focus({ preventScroll: true });
});
$('#cmdkClose').addEventListener('click', () => cmdk.close());
$('#searchBtn').addEventListener('click', openCmdk);
cmdk.addEventListener('click', (event) => {
  if (event.target === cmdk) cmdk.close();
});

document.addEventListener('keydown', (event) => {
  const t = event.target;
  const typing = t instanceof HTMLElement && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openCmdk();
    return;
  }
  if (event.key === '/' && !typing && !cmdk.open && !$('#lightbox').open) {
    event.preventDefault();
    openCmdk();
  }
});

/* ------------------------------------------------------------------ *
 * Lightbox
 * ------------------------------------------------------------------ */
const lightboxEl = $('#lightbox');
const lightboxImg = $('#lightboxImg');
const lightboxCap = $('#lightboxCap');
let lastShot = null;

const lightbox = {
  open(index) {
    const photo = PHOTOS[index];
    if (!photo) return;
    lastShot = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.alt;
    lightboxCap.textContent = `${photo.label} · ${photo.w} × ${photo.h}`;
    lightboxEl.showModal();
    root.classList.add('is-locked');
    $('#lightboxClose').focus({ preventScroll: true });
  },
  close() {
    if (!lightboxEl.open) return;
    lightboxEl.close();
  },
};

lightboxEl.addEventListener('close', () => {
  lightboxImg.removeAttribute('src');
  root.classList.remove('is-locked');
  if (lastShot && document.contains(lastShot)) lastShot.focus({ preventScroll: true });
  lastShot = null;
});
$('#lightboxClose').addEventListener('click', () => lightbox.close());
lightboxEl.addEventListener('click', (event) => {
  if (event.target === lightboxEl) lightbox.close();
});

/* ------------------------------------------------------------------ *
 * Konami — a shutter instead of confetti
 * ------------------------------------------------------------------ */
const konamiEl = $('#konami');
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiBuffer = [];
document.addEventListener('keydown', (event) => {
  if (['Control', 'Shift', 'Alt', 'Meta'].includes(event.key)) return;
  konamiBuffer.push(event.key.length === 1 ? event.key.toLowerCase() : event.key);
  if (konamiBuffer.length > KONAMI.length) konamiBuffer.shift();
  if (konamiBuffer.join('|') !== KONAMI.join('|')) return;
  konamiBuffer = [];
  konamiEl.classList.remove('is-on');
  void konamiEl.offsetWidth;
  konamiEl.classList.add('is-on');
  window.setTimeout(() => konamiEl.classList.remove('is-on'), 900);
  toast('快门。没有别的奖励。');
});
