/* New Vibrant PU College — shared behaviour */
{
const WA = '917411417028';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== Scholarship exam details: edit these when the college confirms them ===== */
const SCHOLARSHIP = {
  facts: [
    ['Who can write', 'Class 10 students (State, CBSE, ICSE)'],
    ['Admission year', 'I PUC, 2027-28'],
    ['Subjects', 'Science, Mathematics and mental ability', true],
    ['Pattern & duration', 'Objective MCQ, to be announced', true],
    ['Exam fee', 'To be announced', true],
    ['What you can win', 'Scholarships and fee concessions based on your score']
  ],
  centres: [
    ['New Vibrant PU College', 'Kallabettu, Moodubidire'],
    ['Mangaluru', 'Venue to be announced', true],
    ['Udupi', 'Venue to be announced', true],
    ['Shivamogga', 'Venue to be announced', true]
  ],
  dates: [
    ['Registration', 'Open now'],
    ['Last date to register', 'To be announced', true],
    ['Exam date', 'To be announced', true],
    ['Results', 'To be announced', true],
    ['Admission counselling', 'To be announced', true]
  ]
};
/* ============================================================================ */

/* measure header so the hero frame fits the screen */
const setTop = () => { const h = document.querySelector('.hdr'); if (h) document.documentElement.style.setProperty('--top', Math.round(h.getBoundingClientRect().bottom + scrollY) + 'px'); };
setTop(); addEventListener('resize', setTop);

/* header: dropdowns + mobile menu */
const hdr = $('.hdr');
if (hdr) {
  $$('.dd', hdr).forEach(dd => {
    const btn = $('button', dd);
    let t;
    const open = o => { dd.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); };
    btn.addEventListener('click', e => { e.stopPropagation(); const o = !dd.classList.contains('open'); $$('.dd.open', hdr).forEach(x => x !== dd && x.classList.remove('open')); open(o); });
    if (matchMedia('(hover:hover) and (min-width:981px)').matches) {
      dd.addEventListener('mouseenter', () => { clearTimeout(t); open(true); });
      dd.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 160); });
    }
  });
  document.addEventListener('click', () => $$('.dd.open', hdr).forEach(d => d.classList.remove('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $$('.dd.open', hdr).forEach(d => d.classList.remove('open')); hdr.classList.remove('mopen'); } });
  const burger = $('.burger', hdr);
  burger?.addEventListener('click', () => { const o = !hdr.classList.contains('mopen'); hdr.classList.toggle('mopen', o); burger.setAttribute('aria-expanded', o); });
  $$('.nav a', hdr).forEach(a => a.addEventListener('click', () => hdr.classList.remove('mopen')));
}

/* scroll reveal */
const rvs = $$('.rv');
if (!reduced && 'IntersectionObserver' in window) {
  const ro = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  rvs.forEach(el => ro.observe(el));
} else rvs.forEach(el => el.classList.add('in'));

/* number counters */
const counters = $$('[data-count]');
const runCount = el => {
  const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, suf = el.dataset.suffix || '';
  if (reduced) { el.textContent = end.toFixed(dec) + suf; return; }
  const t0 = performance.now(), dur = 1400;
  const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = (end * e).toFixed(dec) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
if ('IntersectionObserver' in window) {
  const co = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { runCount(en.target); co.unobserve(en.target); } }), { threshold: .4 });
  counters.forEach(c => co.observe(c));
} else counters.forEach(runCount);

/* accessible tabs */
const tabs = list => {
  const btns = $$('[role=tab]', list);
  const select = b => btns.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
  btns.forEach((b, i) => {
    b.addEventListener('click', () => select(b));
    b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = btns[(i + d + btns.length) % btns.length]; select(n); n.focus(); } });
  });
  return { select, btns };
};
$$('.tabs-pill').forEach(tabs);

/* faq: one answer open at a time; list height follows the help card */
$$('.faq').forEach(list => {
  const ds = $$('details', list);
  ds.forEach(d => d.addEventListener('toggle', () => { if (d.open) ds.forEach(o => { if (o !== d) o.open = false; }); }));
  const card = list.parentElement.querySelector('.helpcard');
  if (card) {
    const fit = () => list.style.setProperty('--faqH', innerWidth > 980 ? card.offsetHeight + 'px' : 'auto');
    fit(); addEventListener('resize', fit); addEventListener('load', fit);
  }
});

/* scholarship ticket */
const fl = $('#factList');
if (fl) {
  fl.innerHTML = SCHOLARSHIP.facts.map(([k, v, t]) => `<div><dt>${esc(k)}</dt><dd class="${t ? 'tbc' : ''}">${esc(v)}</dd></div>`).join('');
  $('#centreList').innerHTML = SCHOLARSHIP.centres.map(([k, v, t]) => `<li><b>${esc(k)}</b><span class="${t ? 'tbc' : ''}">${esc(v)}</span></li>`).join('');
  $('#dateList').innerHTML = SCHOLARSHIP.dates.map(([k, v, t]) => `<li><b>${esc(k)}</b><span class="${t ? 'tbc' : ''}">${esc(v)}</span></li>`).join('');
  $('#centreSelect').innerHTML = '<option value="">Choose a centre</option>' + SCHOLARSHIP.centres.map(([k]) => `<option>${esc(k)}</option>`).join('');
  tabs($('.t-tabs'));
}

/* clean forms: per-field checks, then a confirmation with a WhatsApp hand-off */
const digits = el => { el.addEventListener('input', () => { const v = el.value.replace(/\D/g, '').slice(0, 10); if (v !== el.value) el.value = v; }); };
$$('input[data-phone]').forEach(digits);
const rules = {
  name: v => v.trim().length >= 2 ? '' : 'Enter the full name.',
  phone: v => /^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit Indian mobile number.',
  select: v => v ? '' : 'Choose one option.'
};
const fieldErr = (el, msg) => {
  el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  const e = el.closest('.field')?.querySelector('.ferr'); if (e) e.textContent = msg;
};
const check = el => { const r = rules[el.dataset.rule]; if (!r) return ''; const m = r(el.value); fieldErr(el, m); return m; };
$$('form[data-wa]').forEach(form => {
  const els = $$('[data-rule]', form);
  els.forEach(el => {
    el.addEventListener('blur', () => { if (el.value) check(el); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
    el.addEventListener('change', () => { if (el.tagName === 'SELECT') check(el); });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = els.filter(el => check(el));
    if (bad.length) { bad[0].focus(); return; }
    const rows = $$('[data-label]', form).map(el => [el.dataset.label, (el.dataset.phone !== undefined ? '+91 ' : '') + (el.value.trim() || '-')]);
    const text = form.dataset.wa + '\n' + rows.map(([k, v]) => `${k}: ${v}`).join('\n');
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
    const box = form.parentElement, old = form;
    const done = document.createElement('div'); done.className = 'done'; done.setAttribute('role', 'status'); done.tabIndex = -1;
    done.innerHTML = `<div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg></div><h3>${esc(form.dataset.doneTitle || 'Details ready')}</h3><p>Tap the button to send these details to our admissions team on WhatsApp.</p><dl>${rows.filter(r => r[1] !== '-').map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><div class="row"><a class="btn btn-sun" href="${url}" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn btn-line" type="button">Edit details</button></div>`;
    old.hidden = true; box.appendChild(done); done.focus();
    $('button', done).addEventListener('click', () => { done.remove(); old.hidden = false; $('[data-rule]', old)?.focus(); });
  });
});
$$('[data-goto-reg]').forEach(a => a.addEventListener('click', () => setTimeout(() => $('#register input')?.focus({ preventScroll: true }), 600)));

/* map popup for any element marked data-map */
const MAPQ = 'New Vibrant PU College Kallabettu Moodbidri';
let dlg;
const openMap = () => {
  if (!dlg) {
    dlg = document.createElement('dialog'); dlg.className = 'mapdlg'; dlg.setAttribute('aria-label', 'Map to the campus');
    dlg.innerHTML = `<button class="x" type="button" aria-label="Close map"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="mapcard"><div class="fallback"></div><div class="pin"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></div><iframe title="Map to New Vibrant PU College" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div class="map-over"><div><b>New Vibrant PU College</b><span>Vidyapeetha Campus, Kallabettu, Moodubidire 574197</span></div><a class="btn btn-sun" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPQ)}">Get directions</a></div></div>`;
    document.body.appendChild(dlg);
    $('.x', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
  const f = $('iframe', dlg); if (!f.src) f.src = `https://www.google.com/maps?q=${encodeURIComponent(MAPQ)}&output=embed`;
  dlg.showModal();
};
$$('[data-map]').forEach(el => {
  el.setAttribute('role', 'button'); el.tabIndex = 0; el.title = 'Open map';
  el.addEventListener('click', e => { e.preventDefault(); openMap(); });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMap(); } });
});

/* hero video: pause control, and stay still for reduced motion */
const vid = $('.hero video'), vt = $('.vid-toggle');
if (vid && vt) {
  const icon = p => vt.innerHTML = p ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const set = play => { play ? vid.play().catch(() => {}) : vid.pause(); icon(play); vt.setAttribute('aria-label', play ? 'Pause background video' : 'Play background video'); };
  if (reduced) { vid.removeAttribute('autoplay'); set(false); } else icon(true);
  vt.addEventListener('click', () => set(vid.paused));
}

/* marquees: duplicate content once for a seamless loop */
$$('.mq-track').forEach(t => { const c = t.innerHTML; t.insertAdjacentHTML('beforeend', c.replace(/<(article|figure|blockquote|a)\b/g, '<$1 aria-hidden="true" tabindex="-1"')); });

/* bottom dock, built from sections marked data-dock */
const dsecs = $$('[data-dock]');
if (dsecs.length > 1) {
  const dock = document.createElement('nav');
  dock.className = 'dock boot'; dock.setAttribute('aria-label', 'On this page');
  dock.innerHTML = `<div class="dock-in"><div class="dock-track"><span class="dock-blob" aria-hidden="true"></span>${dsecs.map(s => `<a href="#${s.id}" data-k="${s.id}">${esc(s.dataset.dock)}</a>`).join('')}</div></div><span class="dock-progress" aria-hidden="true"></span>`;
  document.body.appendChild(dock);
  const track = $('.dock-track', dock), blob = $('.dock-blob', dock), prog = $('.dock-progress', dock), links = $$('a', track);
  let active = links[0];
  const moveTo = a => { blob.style.width = a.offsetWidth + 'px'; blob.style.transform = `translateX(${a.offsetLeft}px)`; };
  const under = a => links.forEach(x => x.classList.toggle('under', x === a));
  const setActive = a => {
    if (!a || a === active) return;
    active.classList.remove('on'); active = a; a.classList.add('on');
    if (!track.classList.contains('hovering')) moveTo(a);
    const l = a.offsetLeft;
    if (l < track.scrollLeft || l + a.offsetWidth > track.scrollLeft + track.clientWidth) track.scrollTo({ left: l - track.clientWidth / 2 + a.offsetWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
  };
  active.classList.add('on');
  requestAnimationFrame(() => { blob.style.transition = 'none'; moveTo(active); blob.offsetWidth; blob.style.transition = ''; });
  const hover = a => { track.classList.add('hovering'); under(a); moveTo(a); };
  const unhover = () => { track.classList.remove('hovering'); under(null); moveTo(active); };
  links.forEach(a => {
    a.addEventListener('mouseenter', () => hover(a));
    a.addEventListener('focus', () => hover(a));
    a.addEventListener('click', () => { unhover(); setActive(a); });
  });
  track.addEventListener('mouseleave', unhover);
  track.addEventListener('focusout', e => { if (!track.contains(e.relatedTarget)) unhover(); });
  addEventListener('resize', () => moveTo(active));
  let lastY = scrollY, tick = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    let cur = dsecs[0];
    for (const s of dsecs) if (s.getBoundingClientRect().top < innerHeight * .4) cur = s;
    setActive(links.find(a => a.dataset.k === cur.id));
    if (y < 240 || (y > lastY + 8 && y > 600)) dock.classList.add('hide');
    else if (y < lastY - 4 || y < 600) dock.classList.remove('hide');
    lastY = y; tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  dock.classList.add('hide'); setTimeout(() => { dock.classList.remove('boot'); onScroll(); }, 500);
}
}
