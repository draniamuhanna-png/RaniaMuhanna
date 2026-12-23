/* موقع البايو — منطق الموقع. كل النصوص والصور والألوان في config.js */
(() => {
'use strict';
const S = window.SITE || {};
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tx = (id, v) => { const e = $(id); if (e) e.textContent = v == null ? '' : v };
const num = (v, d) => { const n = parseFloat(v); return isFinite(n) ? n : d };
const H = S.hero || {}, PK = S.pick || {}, HW = S.how || {}, EN = S.end || {}, FT = S.foot || {};
const shops = (S.shops || []).filter(s => s && s.scr);
const frame = $('frame');

/* الألوان والصور */
{ const r = document.documentElement.style, C = S.colors || {}; for (const k in C) if (C[k]) r.setProperty('--' + k, C[k]);
  const u = v => v ? `url("${String(v).replace(/"/g, '%22')}")` : 'none';
  frame.style.setProperty('--heroimg', u(H.bg)); frame.style.setProperty('--linenimg', u(PK.bg)); frame.style.setProperty('--stepsimg', u(HW.bg)); frame.style.setProperty('--endimg', u(EN.img));
  const hp = H.phone || {}; frame.style.setProperty('--hx', num(hp.x, 3) + '%'); frame.style.setProperty('--hy', num(hp.y, 92) + 'px'); frame.style.setProperty('--hw', num(hp.w, 47) + '%');
  const ep = EN.phone || {}; frame.style.setProperty('--ex', num(ep.x, 7) + '%'); frame.style.setProperty('--ey', num(ep.y, 6) + '%'); frame.style.setProperty('--ew', num(ep.w, 56) + '%');
  $('slotHero').dataset.rz = num(hp.rz, -9);
  if (S.title) document.title = S.title;
  const SB = S.scroll || {}; if (SB.thumb) r.setProperty('--sbt', SB.thumb); if (SB.track) r.setProperty('--sbk', SB.track); }
if (!HW.lines) $('wTitleBox').classList.add('noln');

/* النصوص */
tx('hPill', H.pill); tx('hL1', H.l1); tx('hMark', H.mark); tx('hL2', H.l2); tx('hSub', H.sub); tx('hBtn', H.btn);
tx('pTitle', PK.title); tx('pLead', PK.lead); tx('pPill', PK.pill); tx('pBtn', PK.btn);
tx('wTitle', HW.title); tx('wLead', HW.lead);
tx('ePill', EN.pill); tx('eTitle', EN.title); tx('eSub', EN.sub); tx('eBtn', EN.btn); $('eImg').src = EN.img || ''; $('eImg').hidden = !EN.img;
tx('f1', FT.l1); tx('f2', FT.l2); $('f2').hidden = !FT.l2;
['hPill', 'pPill', 'ePill', 'hSub', 'eSub', 'pLead', 'wLead'].forEach(id => { const e = $(id); if (e) e.hidden = !e.textContent });
const WA = 'https://wa.me/' + String(S.wa || '').replace(/[^\d]/g, '') + '?text=' + encodeURIComponent(S.waText || '');
for (const a of document.querySelectorAll('a.wa')) { a.href = WA; a.target = '_blank'; a.rel = 'noopener' }

/* شاشات الجوال */
function scrHTML(c) {
  c = c || {}; const im = (s, cl) => s ? `<img class="${cl || ''}" src="${esc(s)}" alt="">` : '';
  if (c.shot) { const z = num(c.shotZoom, 100), y = num(c.shotY, 0); return `<div class="shotw" style="background:${esc(c.shotBg || 'transparent')}"><img class="ms-shot" src="${esc(c.shot)}" alt="" style="width:${z}%;top:${y}%">${c.btn ? `<div class="ms-b">${esc(c.btn)}</div>` : ''}</div>` }
  if (c.kind === 'chat') return `<div class="chat"><div class="chat-h"><i${c.avatar ? ` style="background-image:url('${esc(c.avatar)}')"` : ''}></i><div><b>${esc(c.name)}</b><small>${esc(c.status)}</small></div></div><div class="chat-b">${c.me ? `<div class="bub me">${esc(c.me)}</div>` : ''}${c.her ? `<div class="bub her">${esc(c.her)}</div>` : ''}</div></div>`;
  const head = `<div class="ms-h"><b class="rq">${esc(c.title)}</b>${c.tag ? `<span>${esc(c.tag)}</span>` : ''}</div>${im(c.img, 'ms-hero')}`, btn = c.btn ? `<div class="ms-b">${esc(c.btn)}</div>` : '';
  if (c.kind === 'menu') return `<div class="ms">${head}${(c.rows || []).map(r => `<div class="ms-row"><span>${esc(r.n)}</span><span class="num">${esc(r.p)}</span></div>`).join('')}${btn}</div>`;
  if (c.kind === 'sizes') { const sz = String(c.sizes || '').split(/[,،]\s*/).filter(Boolean); return `<div class="ms">${head}${c.text ? `<p>${esc(c.text)}</p>` : ''}${sz.length ? `<div class="ms-ch">${sz.map(z => `<span class="${z === c.sizeOn ? 'k' : ''}">${esc(z)}</span>`).join('')}</div>` : ''}${(c.swatches || []).length ? `<div class="ms-c">${c.swatches.map(w => `<i style="background:${esc(w)}"></i>`).join('')}</div>` : ''}${btn}</div>` }
  return `<div class="ms">${head}${c.text ? `<p>${esc(c.text)}</p>` : ''}${(c.imgs || []).filter(Boolean).length ? `<div class="ms-g">${c.imgs.filter(Boolean).map(s => im(s)).join('')}</div>` : ''}${btn}</div>`;
}
const SCR = {}; shops.forEach((s, i) => SCR['s' + i] = s.scr); SCR.end = EN.scr || { kind: 'chat' };
const ownScr = o => ({ shot: o.shot, shotZoom: o.shotZoom, shotY: o.shotY, shotBg: o.shotBg, btn: o.shotBtn });
if (H.screen === 'own' && H.shot) SCR.hero = ownScr(H); if (HW.screen === 'own' && HW.shot) SCR.how = ownScr(HW);
const shopIdx = k => { const i = shops.findIndex(s => s.k === k); return i < 0 ? 0 : i };
$('screens').innerHTML = Object.keys(SCR).map(k => `<div class="scr" data-k="${k}">${scrHTML(SCR[k])}</div>`).join('');
const sideHTML = i => `<span class="dev"><span class="glassy">${scrHTML(shops[i].scr)}</span></span>`;

/* الخطوات: مكان كل مربع وعرضه وحجم خطه من اللوحة */
const LY = HW.lay || {};
frame.style.setProperty('--col', num(LY.col, 44) + '%'); frame.style.setProperty('--tw', num(LY.w, 100) + '%'); frame.style.setProperty('--hfs', num(LY.hfs, 26) + 'px'); frame.style.setProperty('--pfs', num(LY.pfs, 14) + 'px'); frame.style.setProperty('--sgap', num(LY.gap, 22) + 'px');
if (+LY.lines > 0) { $('steps').classList.add('clamp'); frame.style.setProperty('--lines', +LY.lines) }
$('steps').innerHTML = (HW.steps || []).map((s, i) => { const st = [`left:${num(s.dx, 0)}px`, `top:${num(s.dy, 0)}px`]; const tw = +s.w > 0 ? `--tw:${num(s.w, 100)}%;` : ''; const pf = +s.fs > 0 ? `--pfs:${num(s.fs, 14)}px;--hfs:${Math.round(num(s.fs, 14) * num(LY.hfs, 26) / num(LY.pfs, 14))}px;` : '';
  return `<li data-mv="how.steps.${i}" style="${st.join(';')};${tw}${pf}"><b class="n num">${i + 1}</b><div class="tx"><h3 class="rq">${esc(s.h)}</h3>${s.p ? `<p>${esc(s.p)}</p>` : ''}</div></li>` }).join('');
{ const N = HW.note || {}, n = $('note'); tx('nLine', N.line); tx('nBig', N.big); n.style.left = num(N.dx, 0) + 'px'; n.style.top = num(N.dy, 0) + 'px'; n.style.setProperty('--nw', num(N.w, 100) + '%'); n.hidden = !(N.line || N.big) }

/* إعدادات النصوص من اللوحة: المكان، عرض المربع، حجم الخط ونوعه، الاتجاه، اللون */
const FONTS = { ruqaa: "'Aref Ruqaa',serif", plex: "'IBM Plex Sans Arabic',sans-serif", tajawal: "'Tajawal',sans-serif", cairo: "'Cairo',sans-serif", amiri: "'Amiri',serif", messiri: "'El Messiri',sans-serif", reem: "'Reem Kufi',sans-serif", changa: "'Changa',sans-serif" };
const TX = S.tx || {};
const isTxPath = p => /^tx\./.test(p);
function applyMv(el) { const p = el.dataset.mv; if (!isTxPath(p)) return; const t = TX[p.slice(3)] || {}; const dx = num(t.dx, 0), dy = num(t.dy, 0); el.style.translate = dx || dy ? `${dx}px ${dy}px` : '' }
document.querySelectorAll('[data-mv]').forEach(applyMv);
document.querySelectorAll('[data-tx]').forEach(el => { const t = TX[el.dataset.tx] || {};
  if (+t.w > 0) { el.style.width = t.w + '%'; el.style.maxWidth = 'none' }
  if (+t.fs > 0) el.style.fontSize = t.fs + 'px';
  if (FONTS[t.ff]) { el.style.fontFamily = FONTS[t.ff]; el.style.fontFeatureSettings = 'normal' }
  if (t.al) { el.style.textAlign = t.al; if (el.parentElement && getComputedStyle(el.parentElement).display === 'flex' && getComputedStyle(el.parentElement).flexDirection === 'column') el.style.alignSelf = t.al === 'center' ? 'center' : (t.al === 'right') === (getComputedStyle(el).direction === 'rtl') ? 'flex-start' : 'flex-end' }
  if (t.col) el.style.color = t.col; });

/* المحلات */
let idx = 0;
const sideR = $('sideR'), sideL = $('sideL');
function renderShop() {
  const n = shops.length; if (!n) return; const pi = (idx + n - 1) % n, ni = (idx + 1) % n, prev = shops[pi], next = shops[ni];
  sideR.innerHTML = sideHTML(pi); sideL.innerHTML = sideHTML(ni); sideR.hidden = sideL.hidden = n < 2;
  sideR.setAttribute('aria-label', prev.name || ''); sideL.setAttribute('aria-label', next.name || '');
  tx('shopName', shops[idx].name); tx('shopLine', shops[idx].line);
  $('dots').innerHTML = n < 2 ? '' : `<button aria-label="${esc(prev.name)}" data-i="${pi}"></button><button aria-label="${esc(shops[idx].name)}" aria-current="true" data-i="${idx}"></button><button aria-label="${esc(next.name)}" data-i="${ni}"></button>`;
  cur = ''; tick();
}
sideR.onclick = sideL.onclick = e => { const n = shops.length; idx = (idx + (+e.currentTarget.dataset.off) + n) % n; renderShop() };
$('dots').onclick = e => { const b = e.target.closest('button'); if (b) { idx = +b.dataset.i; renderShop() } };

/* زر "افتح المثال": رابط المحل، أو رسالة أن الموقع لم يجهز بعد */
const pop = $('pop');
function notReady() { tx('popTx', S.notReady || 'الموقع لم يجهز بعد'); tx('popOk', S.notReadyBtn || 'حسناً'); pop.classList.add('on'); $('popOk').focus() }
pop.onclick = e => { if (e.target === pop || e.target.id === 'popOk') pop.classList.remove('on') };
addEventListener('keydown', e => { if (e.key === 'Escape') pop.classList.remove('on') });
/* صفحة داخلية تعرض موقع المثال دون الخروج من الموقع، وأيقونة لفتح الموقع الأصلي */
const vw = $('vw'), vwF = $('vwF'), vwO = $('vwO');
const fixU = u => { u = String(u || '').trim(); return !u ? '' : /^https?:\/\//i.test(u) ? u : 'https://' + u.replace(/^\/+/, '') };
function openShop(i) { const s = shops[i] || {}, u = fixU(s.link); try { if (window.__own) { const id = 'shop:' + (s.key || i); window.__own('view', id, s.name || '') } } catch (e) { } if (!u) { notReady(); return }
  tx('vwT', s.name); tx('vwBack', S.viewBack || 'رجوع'); tx('vwTip', S.openOrig || 'افتح الموقع الأصلي'); vwO.href = u; vwO.setAttribute('aria-label', S.openOrig || 'افتح الموقع الأصلي');
  vwF.src = u; vw.hidden = false; document.body.style.overflow = 'hidden'; vwO.classList.add('tipon'); setTimeout(() => vwO.classList.remove('tipon'), 2200) }
function closeShop() { vw.hidden = true; vwF.src = 'about:blank'; document.body.style.overflow = '' }
$('vwX').onclick = closeShop;
addEventListener('keydown', e => { if (e.key === 'Escape' && !vw.hidden) closeShop() });
$('openDemo').onclick = e => { e.preventDefault(); if (document.body.classList.contains('rs-edit') && mvJust()) return; openShop(idx) };
/* زر «عاين الموقع» أو صورة الشاشة داخل الجوال */
$('screens').addEventListener('click', e => { const b = e.target.closest('.ms-b,.ms-shot'); if (!b) return; const k = b.closest('.scr').dataset.k, m = /^s(\d+)$/.exec(k); if (m) openShop(+m[1]); else if (k === 'hero' || k === 'how') openShop(idx) });

/* الجوال المتنقل بين السكاشن */
const phone = $('phone'), s2 = $('s2');
const slotsEl = [...document.querySelectorAll('[data-slot]')];
const stepsEl = [...$('steps').children];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let slots = [], stepVec = [], cur = '', raf = 0, target = null, P = null;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => x * x * (3 - 2 * x);
function draw() { phone.style.transform = `translate(${P.cx - 100}px,${P.cy - 205}px) perspective(1100px) rotateX(${P.rx}deg) rotateY(${P.ry}deg) rotateZ(${P.rz}deg) scale(${P.s})` }
function spring() { P = { ...target }; draw() }
const lerp = (a, b, x) => a + (b - a) * x;
function measure() {
  const fr = frame.getBoundingClientRect();
  slots = slotsEl.map(el => { const r = el.getBoundingClientRect(); return { cx: r.left - fr.left + r.width / 2, cy: r.top - fr.top + r.height / 2, s: (+el.dataset.s || 1) * r.width / 200, rz: +el.dataset.rz || 0, rx: +el.dataset.rx || 0, ry: +el.dataset.ry || 0, scr: el.dataset.scr } });
  const p = slots[2];
  stepVec = stepsEl.concat($('note')).map(el => { el.style.transform = 'none'; const r = el.getBoundingClientRect(); return { dx: p.cx - (r.left - fr.left + r.width / 2), dy: p.cy - (r.top - fr.top + r.height / 2) } });
  tick();
}
function scrKey(s) {
  if (s === 'end') return 'end';
  if (s === 'hero') return SCR.hero ? 'hero' : 's' + shopIdx(H.screen);
  if (s === 'how') return SCR.how ? 'how' : 's' + (HW.screen && HW.screen !== 'own' ? shopIdx(HW.screen) : idx);
  return 's' + idx;
}
function tick() {
  if (!slots.length) return;
  const fr = frame.getBoundingClientRect();
  const vc = innerHeight * 0.5 - fr.top;
  const maxVc = frame.offsetHeight - innerHeight * 0.5 - 2;
  const trig = slots.map(s => Math.min(s.cy, maxVc));
  let i = 0, x = 0;
  if (vc <= trig[0]) { i = 0; x = 0 }
  else if (vc >= trig[trig.length - 1]) { i = slots.length - 2; x = 1 }
  else { while (i < slots.length - 2 && vc > trig[i + 1]) i++; x = clamp((vc - trig[i]) / (trig[i + 1] - trig[i])) }
  let e = reduce.matches ? (x < .5 ? 0 : 1) : ease(clamp((x - .18) / .64));
  const A = slots[i], B = slots[i + 1];
  target = { cx: lerp(A.cx, B.cx, e), cy: lerp(A.cy, B.cy, e), s: lerp(A.s, B.s, e), rz: lerp(A.rz, B.rz, e), rx: lerp(A.rx, B.rx, e), ry: lerp(A.ry, B.ry, e) };
  spring();
  const near = e < .5 ? i : i + 1;
  const k = scrKey(slots[near].scr);
  if (k !== cur) { cur = k; for (const d of phone.querySelectorAll('.scr')) d.classList.toggle('on', d.dataset.k === k) }
  const at = n => i === n - 1 ? e : i === n ? 1 - e : 0;
  const a1 = at(1), a2 = at(2);
  const off = Math.min(118, frame.clientWidth / 2 - 82);
  sideR.style.transform = `translateX(${off + (1 - a1) * -off * .8}px) rotate(${6 * a1}deg) scale(.74)`;
  sideL.style.transform = `translateX(${-off + (1 - a1) * off * .8}px) rotate(${-6 * a1}deg) scale(.74)`;
  sideR.style.opacity = sideL.style.opacity = a1;
  s2.classList.toggle('ready', a1 > .6);
  const pastSteps = i >= 2;
  stepVec.forEach((v, j) => { const el = j < stepsEl.length ? stepsEl[j] : $('note'); const k = pastSteps ? 1 : clamp((a2 - .3 - j * .08) / .38); const q = ease(k); el.style.opacity = q; el.style.transform = `translate(${v.dx * (1 - q)}px,${v.dy * (1 - q)}px) scale(${.3 + .7 * q})`; el.style.setProperty('--q', q) });
  const sh = $('shadow'); sh.style.opacity = a2; sh.style.transform = `scale(${.55 + .45 * a2},${.6 + .4 * a2})`;
}
function onScroll() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; tick() }) }
addEventListener('scroll', onScroll, { passive: true });
new ResizeObserver(measure).observe(frame);
addEventListener('load', measure);
document.fonts && document.fonts.ready.then(measure);
renderShop(); measure();

/* للاستوديو: إبقاء مكان المعاينة، والذهاب للسكشن الذي يُعدَّل */
window.__pvState = () => ({ y: scrollY, idx });
window.__pvRestore = (st, hint) => { st = st || {}; hint = hint || {};
  if (hint.shop != null && shops[hint.shop]) idx = +hint.shop; else if (st.idx != null && shops[st.idx]) idx = st.idx; renderShop();
  const go = () => { if (hint.sec) { const el = $(hint.sec); if (el) { const r = el.getBoundingClientRect(); scrollTo(0, Math.max(0, hint.sec === 's1' ? 0 : scrollY + r.top + r.height / 2 - innerHeight / 2 + (hint.off || 0))) } } else if (st.y) scrollTo(0, st.y); measure() };
  go(); setTimeout(go, 120); if (hint.pop) notReady() };

/* ===== أداة التحريك: تظهر في معاينة الاستوديو فقط، ولا يراها الزبون ===== */
let mvLast = 0; function mvJust() { return Date.now() - mvLast < 400 }
if (window.__RS_EDIT) {
  document.body.classList.add('rs-edit');
  const h = document.createElement('div'); h.className = 'mvh'; h.title = 'اسحبي للتحريك';
  h.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#1f9d4c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3"/></svg>';
  document.body.appendChild(h);
  let cur = null, hideT = 0, drag = null;
  const place = () => { if (!cur) return; const r = cur.getBoundingClientRect(); h.style.left = Math.max(4, Math.min(innerWidth - 36, r.left - 6)) + 'px'; h.style.top = Math.max(4, Math.min(innerHeight - 36, r.top - 6)) + 'px' };
  const pick = el => { if (cur && cur !== el) cur.classList.remove('mv-on'); cur = el; el.classList.add('mv-on'); h.classList.add('on'); place() };
  const unpick = () => { if (drag) return; if (cur) cur.classList.remove('mv-on'); cur = null; h.classList.remove('on') };
  const target = t => { const el = t && t.closest && t.closest('[data-mv]'); if (!el) return null; if (el.id === 'slotHero' || el.id === 'slotEnd' || el.classList.contains('pslot')) return el; return el };
  document.addEventListener('pointerover', e => { if (drag) return; if (e.target === h || h.contains(e.target)) { clearTimeout(hideT); return } const el = target(e.target); if (el) { clearTimeout(hideT); pick(el) } else { clearTimeout(hideT); hideT = setTimeout(unpick, 500) } });
  addEventListener('scroll', place, { passive: true });
  /* قيم البداية لكل نوع */
  const state = el => { const p = el.dataset.mv;
    if (p === 'hero.phone') { const hp = H.phone = H.phone || {}; return { p, x: num(hp.x, 3), y: num(hp.y, 92), base: el.parentElement.getBoundingClientRect() } }
    if (p === 'end.phone') { const ep = EN.phone = EN.phone || {}; return { p, x: num(ep.x, 7), y: num(ep.y, 6), base: el.parentElement.getBoundingClientRect() } }
    if (p === 'how.note') { const N = HW.note = HW.note || {}; return { p, dx: num(N.dx, 0), dy: num(N.dy, 0) } }
    { const m = /^how\.steps\.(\d+)$/.exec(p); if (m) { const s = HW.steps[+m[1]] || {}; return { p, dx: num(s.dx, 0), dy: num(s.dy, 0) } } }
    const k = p.slice(3), t = TX[k] = TX[k] || {}; return { p, dx: num(t.dx, 0), dy: num(t.dy, 0) } };
  const apply = (el, st, ddx, ddy) => { const p = st.p;
    if (p === 'hero.phone') { const x = Math.round((st.x + ddx / st.base.width * 100) * 10) / 10, y = Math.round(st.y + ddy); frame.style.setProperty('--hx', x + '%'); frame.style.setProperty('--hy', y + 'px'); return { x, y } }
    if (p === 'end.phone') { const x = Math.round((st.x + ddx / st.base.width * 100) * 10) / 10, y = Math.round((st.y + ddy / st.base.height * 100) * 10) / 10; frame.style.setProperty('--ex', x + '%'); frame.style.setProperty('--ey', y + '%'); return { x, y } }
    const dx = Math.round(st.dx + ddx), dy = Math.round(st.dy + ddy);
    if (p === 'how.note' || /^how\.steps\./.test(p)) { el.style.left = dx + 'px'; el.style.top = dy + 'px' } else el.style.translate = dx || dy ? `${dx}px ${dy}px` : '';
    return { dx, dy } };
  const start = (e, el) => { e.preventDefault(); e.stopPropagation(); pick(el); drag = { el, st: state(el), x0: e.clientX, y0: e.clientY, moved: false, out: null }; h.classList.add('drag'); try { h.setPointerCapture(e.pointerId) } catch (x) {} };
  h.addEventListener('pointerdown', e => { if (cur) start(e, cur) });
  /* الضغط المطوّل على العنصر نفسه يبدأ التحريك أيضاً */
  let hold = 0; document.addEventListener('pointerdown', e => { if (e.target === h) return; const el = target(e.target); if (!el) return; const ev = e; clearTimeout(hold); hold = setTimeout(() => start(ev, el), 350) }, true);
  document.addEventListener('pointerup', () => clearTimeout(hold), true);
  addEventListener('pointermove', e => { if (!drag) { if (hold && (Math.abs(e.movementX) + Math.abs(e.movementY) > 4)) clearTimeout(hold); return } const ddx = e.clientX - drag.x0, ddy = e.clientY - drag.y0; if (Math.abs(ddx) + Math.abs(ddy) > 2) drag.moved = true; drag.out = apply(drag.el, drag.st, ddx, ddy); if (/phone$|^how\./.test(drag.st.p)) measure(); place() });
  const end = () => { if (!drag) return; const d = drag; drag = null; h.classList.remove('drag'); if (!d.moved || !d.out) return; mvLast = Date.now();
    const p = d.st.p; if (p === 'hero.phone') Object.assign(H.phone, d.out); else if (p === 'end.phone') Object.assign(EN.phone, d.out); else if (p === 'how.note') Object.assign(HW.note, d.out); else if (/^how\.steps\./.test(p)) Object.assign(HW.steps[+p.split('.')[2]], d.out); else Object.assign(TX[p.slice(3)], d.out);
    measure(); place(); try { parent.postMessage({ rsBio: 1, path: p, val: d.out }, '*') } catch (x) {} };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  /* بعد التحريك لا يُعتبر الإفلات ضغطة على الرابط */
  document.addEventListener('click', e => { if (mvJust() && e.target.closest('[data-mv]')) { e.preventDefault(); e.stopPropagation() } }, true);
}
})();
