/* VeyRa: 3-minute scripted simulation (theatre mode).
 *
 * Presentation only, for the Round 1 video (rule 5.3). This file plays a
 * pre-written timeline: it shows and hides elements, moves a fake cursor and
 * switches the mockup's phone screens. It reads no image, matches no medicine
 * and computes nothing. Every name, percentage and schedule is hard-coded.
 * Timings follow docs/video-script.md (rule 3.3 time plan).
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const sim = $('#sim'), stage = $('#stage'), cur = $('#cur'), subs = $('#subs');
  const ctrl = $('#ctrl'), start = $('#simStart');
  const TOTAL = 178;                      // 2:58, safely under the 3:00 limit
  const CH = [
    { t: 0,   id: 'intro',  n: 'Introduction',        s: 'Intro' },
    { t: 30,  id: 'demo',   n: 'How it works',        s: 'Patient app' },
    { t: 95,  id: 'pharm',  n: 'For pharmacies',      s: 'Pharmacy' },
    { t: 108, id: 'arch',   n: 'Architecture & tech', s: 'Tech' },
    { t: 145, id: 'sdg',    n: 'SDG target 3.8',      s: 'SDG' },
    { t: 165, id: 'future', n: 'Future plan',         s: 'Future' },
  ];

  let S = 1, instant = false, timers = [];
  let t = 0, next = 0, playing = false, last = 0, raf = 0;
  let audio = null;

  /* ---------- small helpers ---------- */
  const later = (ms, fn) => { if (instant) fn(); else timers.push(setTimeout(fn, ms)); };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const k = (scene, key) => $(`#sc-${scene} [data-k="${key}"]`).classList.add('in');
  const app = () => window.veyra;
  const phone = () => $('.phone');
  const ph = s => $(s, phone());

  function fit() {
    S = Math.min(innerWidth / 1600, innerHeight / 900);
    stage.style.setProperty('--s', S);
  }

  function cap(text) { subs.innerHTML = text ? `<span>${text}</span>` : ''; }

  function pointTo(el, fx = .5, fy = .5) {
    if (!el) return;
    const r = el.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    cur.classList.add('show');
    cur.style.left = (r.left + r.width * fx - sr.left) / S + 'px';
    cur.style.top = (r.top + r.height * fy - sr.top) / S + 'px';
  }
  function click(el, fn, fx, fy) {
    pointTo(el, fx, fy);
    later(800, () => {
      if (!instant) { cur.classList.remove('click'); void cur.offsetWidth; cur.classList.add('click'); }
      fn && fn();
    });
  }
  function hl(el, kind = '') {
    $$('.sim-hl').forEach(x => x.classList.remove('sim-hl', 'warn', 'amb'));
    if (el) el.classList.add('sim-hl', ...(kind ? [kind] : []));
  }
  function scrollPhone(el, pad = 70) {
    const sc = el.closest('.scr');
    const top = sc.scrollTop + (el.getBoundingClientRect().top - sc.getBoundingClientRect().top) / S - pad;
    sc.scrollTo({ top: Math.max(0, top), behavior: instant ? 'instant' : 'smooth' });
  }
  function screen(id) {
    app().go(id);
    if (id === 'scan' && instant) app().finishScan();
  }
  function ins(name) { $$('#sc-demo .ins').forEach(x => x.classList.toggle('on', x.dataset.i === name)); }
  function rail(i) { $$('#rail span').forEach((x, j) => { x.classList.toggle('on', j === i); x.classList.toggle('done', j < i); }); }
  function node(n) {
    $$('#nodes .node').forEach((x, j) => { x.classList.toggle('on', j + 1 === n); x.classList.toggle('done', j + 1 < n); });
    $$('#sc-arch .dp').forEach(x => x.classList.toggle('on', +x.dataset.d === n));
    const bars = $$(`#sc-arch .dp[data-d="${n}"] [data-w]`);
    later(60, () => bars.forEach(b => b.style.width = b.dataset.w + '%'));
  }
  function countTo(el, to, ms) {
    const steps = 24;
    for (let i = 1; i <= steps; i++) later(ms / steps * i, () => el.textContent = Math.round(to * i / steps));
  }
  function voice() {
    const v = ph('#voice');
    v.classList.add('playing');
    later(4500, () => v.classList.remove('playing'));
    if (instant) return;
    // Optional: drop a recorded clip at assets/reminder-bn.mp3 and it plays here.
    try { audio = new Audio('assets/reminder-bn.mp3'); audio.play().catch(() => {}); } catch (e) { /* no clip: animation only */ }
  }

  /* ---------- scene setup ---------- */
  function showScene(id) {
    $$('.sc').forEach(s => s.classList.toggle('on', s.id === 'sc-' + id));
    stage.dataset.scene = id;
    const i = CH.findIndex(c => c.id === id);
    $('#chapNum').textContent = String(i + 1).padStart(2, '0');
    $('#chapName').textContent = CH[i].n;
    reset(id);
  }

  function reset(id) {
    hl(null);
    cur.classList.remove('show', 'click');
    $$(`#sc-${id} [data-k]`).forEach(x => x.classList.remove('in'));
    if (id === 'intro') {
      $('#sc-intro').classList.remove('prob');
      $$('#sc-intro [data-w]').forEach(x => x.classList.remove('in'));
      $('#cnt48').textContent = '0';
      $$('#dots i').forEach(x => x.classList.remove('r'));
    }
    if (id === 'demo') {
      screen('home');
      ins(null); rail(-1);
      $$('.phone .scr').forEach(s => s.scrollTo({ top: 0, behavior: 'instant' }));
      $$('.phone .opt').forEach(o => o.classList.remove('sel'));
      ph('#voice').classList.remove('playing');
      cur.style.left = '1250px'; cur.style.top = '640px';
    }
    if (id === 'pharm') {
      $$('#phRows tr.newrow').forEach(r => r.remove());
      $('#phToday').textContent = '312'; $('#phDup').textContent = '14';
    }
    if (id === 'arch') {
      node(0);
      $$('#sc-arch [data-w]').forEach(b => b.style.width = '0');
    }
  }

  /* ---------- the timeline (seconds) ---------- */
  const B = [
    // 01 · Introduction (0:00–0:30)
    { t: 0, scene: 'intro', cap: "We're team Methamorphosis, and this is VeyRa: AI that reads Bangladesh's handwritten prescriptions and keeps patients safe." },
    { t: 9, cap: 'The average doctor visit here lasts 48 seconds.', run() {
        $('#sc-intro').classList.add('prob');
        later(300, () => { k('intro', 'rx'); $$('#sc-intro [data-w]').forEach((w, i) => later(500 + i * 650, () => w.classList.add('in'))); });
        later(700, () => { k('intro', 's1'); countTo($('#cnt48'), 48, 1400); });
      } },
    { t: 14, cap: 'The patient leaves with a handwritten slip, and in one study of 900 prescriptions, 46% were illegible.', run() {
        k('intro', 's2');
        $$('#dots i').slice(0, 46).forEach((d, i) => later(400 + i * 22, () => d.classList.add('r')));
      } },
    { t: 21, cap: 'So the patient or the pharmacy guesses.', run() { k('intro', 'q'); } },
    { t: 24, cap: "A wrong guess means the wrong medicine, or the same medicine bought twice, paid for from the family's own pocket.", run() { k('intro', 's3'); } },

    // 02 · How it works: patient app (0:30–1:35)
    { t: 30, scene: 'demo', cap: 'Meet Rahima, 62, in Rajshahi. Her grandson photographs her prescription on the family phone.', run() {
        ins('meet'); rail(0);
        later(2200, () => click(ph('#s-home .cta'), () => screen('scan'), .3, .5));
      } },
    { t: 37, cap: 'VeyRa reads each line and matches it only against medicines registered in Bangladesh. Every match gets a confidence score.', run() {
        rail(1);
        click(ph('#toReview'), () => { screen('review'); ins('match'); later(900, () => pointTo(ph('#s-review .med .conf'), .2, .6)); });
        later(4200, () => pointTo($$('#s-review .med .conf', phone())[1], .2, .6));
      } },
    { t: 45, cap: "When it isn't sure, like this line at 61%, it doesn't guess. It asks.", run() {
        ins('ask');
        const low = ph('#s-review .med.low');
        scrollPhone(low, 150);
        later(500, () => { hl(low, 'amb'); click($('.opt', low), () => $('.opt', low).classList.add('sel'), .5, .55); });
      } },
    { t: 51, cap: "When the doctor didn't write how many days, VeyRa flags it and sends her to the pharmacist instead of inventing an answer.", run() {
        ins('missing');
        const meds = $$('#s-review .med', phone()), fexo = meds[meds.length - 1];
        scrollPhone(fexo, 120);
        later(600, () => { hl(fexo, 'amb'); pointTo($('.tag.missing', fexo), .6, .6); });
      } },
    { t: 60, cap: 'Rahima already takes Ace 500. The new Napa 500 is the same drug, paracetamol. VeyRa catches the duplicate before she doubles her dose.', run() {
        ins('dup'); rail(2);
        const al = ph('#s-review .alert');
        scrollPhone(al, 70);
        later(600, () => { hl(al, 'warn'); pointTo(al, .75, .7); });
      } },
    { t: 70, cap: 'It turns 1+0+1, <i>khabar pore</i>, into a morning and night plan, and reminds her in Bangla by app and SMS.', run() {
        ins('sched'); rail(3); hl(null);
        const btn = ph('#s-review .primary');
        scrollPhone(btn, 300);
        later(700, () => click(btn, () => screen('schedule')));
        later(3300, () => pointTo(ph('#s-schedule .slot'), .7, .5));
      } },
    { t: 79, cap: '🔊 “রহিমা আপা, এখন সার্জেল খাওয়ার সময়। নাস্তার আগে একটা।”', run() {
        ins('voice');
        const v = ph('#voice');
        scrollPhone(v, 260);
        later(500, () => click(ph('#play'), voice));
      } },
    { t: 84, cap: 'Her son Rafiq in Dubai pays 149 taka a month to see whether Amma took her medicine, and gets an alert when she misses a dose.', run() {
        ins('family'); rail(4);
        click(ph('.bnav button[data-go="family"]'), () => screen('family'));
        later(4000, () => { const a = $('.dose', $$('#s-family .card', phone())[1]); hl(a, 'warn'); pointTo(a, .6, .5); });
      } },

    // 03 · For pharmacies (1:35–1:48)
    { t: 95, scene: 'pharm', cap: 'Our first paying customers are e-pharmacies. Today their staff type up every prescription.', run() {
        k('pharm', 'lap');
        later(1500, () => {
          const tr = document.createElement('tr');
          tr.className = 'newrow';
          tr.innerHTML = '<td><b>#A-20418</b></td><td>Rajshahi</td><td>4</td><td><span class="spin"></span>Reading…</td><td><span class="chip" style="background:#EEE9DD">New</span></td>';
          $('#phRows').prepend(tr);
          $('#phToday').textContent = '313';
          later(1800, () => {
            tr.cells[3].innerHTML = '<span class="bar"><i class="l" style="width:61%"></i></span>61%';
            tr.cells[4].innerHTML = '<span class="chip due">Review</span>';
          });
        });
      } },
    { t: 100, cap: 'Our API pre-reads each one for three taka, so they only check the amber lines.', run() {
        k('pharm', 'phpanel');
        later(500, () => { $('#phA1').style.background = '#FFF3DC'; $('#phA2').style.background = '#FFF3DC'; });
        later(1400, () => k('pharm', 'price'));
        later(3000, () => { k('pharm', 'phsum'); $('#phDup').textContent = '15'; });
      } },

    // 04 · Architecture & tech (1:48–2:25)
    { t: 108, scene: 'arch', cap: 'Now the architecture. The photo is cleaned up with OpenCV.', run() { node(1); } },
    { t: 112, cap: 'A line detector finds each medicine,', run() { node(2); } },
    { t: 116, cap: 'and a handwriting model, which we fine-tune in the build round on public Bangladeshi datasets, reads it.', run() { node(3); } },
    { t: 122, cap: "Then come the parts we build ourselves, and why this isn't a ChatGPT wrapper: a brand-to-generic database, a matcher with confidence scores,", run() { node(4); } },
    { t: 127, cap: 'a Bangla dose parser,', run() { node(5); } },
    { t: 130, cap: 'and the safety checks.', run() { node(6); } },
    { t: 134, cap: 'It runs on React, FastAPI, PyTorch and Postgres, on our own servers, so real prescriptions never reach outside AI services.', run() { node(7); later(600, () => k('arch', 'stack')); } },
    { t: 140, cap: "We'll publish our accuracy, including how often it's confidently wrong.", run() { node(8); } },

    // 05 · SDG (2:25–2:45)
    { t: 145, scene: 'sdg', cap: 'VeyRa supports SDG target 3.8: safe, affordable medicines.', run() { k('sdg', 'tile'); later(500, () => k('sdg', 'h')); } },
    { t: 149, cap: "Medicines are three-quarters of families' out-of-pocket health spending, which indicator 3.8.2 tracks.", run() { k('sdg', 'd'); } },
    { t: 155, cap: "We'll measure prescriptions read correctly,", run() { k('sdg', 'm1'); } },
    { t: 158, cap: 'taka saved by catching duplicates,', run() { k('sdg', 'm2'); } },
    { t: 161, cap: 'and doses taken on time.', run() { k('sdg', 'm3'); } },

    // 06 · Future plan (2:45–2:58)
    { t: 165, scene: 'future', cap: 'We launch with one e-pharmacy and ten pharmacies in Dhaka,', run() { k('future', 'h'); later(300, () => k('future', 'c1')); } },
    { t: 168, cap: 'grow through e-pharmacy contracts and families abroad,', run() { k('future', 'c2'); } },
    { t: 170.5, cap: 'then reach pharmacy chains nationwide.', run() { k('future', 'c3'); later(900, () => { k('future', 'rev'); k('future', 'rev2'); }); } },
    { t: 173, cap: 'VeyRa: every prescription, understood. Thank you.', run() { k('future', 'end'); } },
  ];

  function fire(b) {
    if (b.scene) showScene(b.scene);
    cap(b.cap);
    b.run && b.run();
  }

  /* ---------- clock, seeking ---------- */
  function seek(to) {
    to = Math.max(0, Math.min(TOTAL, to));
    clearTimers();
    if (audio) { audio.pause(); audio = null; }
    let ci = 0;
    CH.forEach((c, i) => { if (c.t <= to) ci = i; });
    const first = B.findIndex(b => b.t === CH[ci].t);
    instant = true; sim.classList.add('instant');
    let i = first;
    for (; i < B.length && B[i].t < to; i++) fire(B[i]);
    void stage.offsetWidth;            // commit the end state without transitions
    instant = false; sim.classList.remove('instant');
    for (; i < B.length && B[i].t <= to; i++) fire(B[i]);
    next = i; t = to;
    ui();
  }

  function frame(now) {
    if (playing) {
      t += (now - last) / 1000;
      while (next < B.length && B[next].t <= t) fire(B[next++]);
      if (t >= TOTAL) { t = TOTAL; pause(); }
      ui();
    }
    last = now;
    raf = requestAnimationFrame(frame);
  }

  function play() {
    if (t >= TOTAL) seek(0);
    start.hidden = true;
    playing = true;
    sim.classList.remove('reveal');
    $('#cPlay').textContent = '❚❚';
    poke();
  }
  function pause() {
    playing = false;
    $('#cPlay').textContent = '▶';
    ctrl.classList.remove('fade'); sim.classList.remove('nocur');
  }
  const toggle = () => (playing ? pause() : play());

  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function ui() {
    $('#cTime').textContent = `${fmt(t)} / ${fmt(TOTAL)}`;
    $('#tfill').style.width = (t / TOTAL * 100) + '%';
  }

  function step(dir) {
    const ci = next - 1;
    if (dir > 0) { if (next < B.length) seek(B[next].t); return; }
    const i = ci >= 0 && t - B[ci].t > 1.5 ? ci : Math.max(0, ci - 1);
    seek(B[i].t);
  }

  let toastT = 0;
  function toast(html) {
    const el = $('#simToast');
    el.innerHTML = html; el.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3500);
  }
  function setClean(on, quiet) {
    sim.classList.toggle('clean', on);
    sim.classList.remove('reveal');
    $('#cHide').textContent = on ? 'Show controls' : 'Clean';
    if (on && !quiet) toast('Controls hidden. Press <kbd>H</kbd>, pause, or move the mouse to the bottom edge to bring them back.');
  }

  let idle = 0;
  function poke() {
    ctrl.classList.remove('fade'); sim.classList.remove('nocur');
    clearTimeout(idle);
    idle = setTimeout(() => { if (playing) { ctrl.classList.add('fade'); sim.classList.add('nocur'); } }, 2200);
  }

  /* ---------- open / close ---------- */
  let placeholder = null, wasEn = false;
  function open() {
    if (!sim.hidden) return;
    wasEn = document.body.classList.contains('en');
    document.body.classList.add('en');
    const p = $('#v-patient .phone');
    placeholder = document.createComment('phone');
    p.before(placeholder);
    $('#phoneSlot').append(p);
    sim.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    fit();
    // #simulation opens the start screen; #simulation=75 jumps straight to 1:15 (paused).
    const at = parseFloat((location.hash.match(/^#simulation=([\d.]+)/) || [])[1]);
    start.hidden = !isNaN(at);
    // #simulation=0&clean opens ready to record: no controls, no captions.
    setClean(/clean/.test(location.hash), true);
    if (/clean/.test(location.hash)) sim.classList.add('nocaps');
    seek(isNaN(at) ? 0 : at);
    if (/play/.test(location.hash)) play();
    if (!location.hash.startsWith('#simulation')) history.replaceState(null, '', '#simulation');
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function close() {
    pause(); clearTimers(); cancelAnimationFrame(raf);
    if (audio) { audio.pause(); audio = null; }
    hl(null);
    placeholder.replaceWith($('#phoneSlot .phone'));
    sim.hidden = true;
    document.documentElement.style.overflow = '';
    if (!wasEn) document.body.classList.remove('en');
    app().go('home');
    $$('.phone .scr').forEach(s => s.scrollTo({ top: 0, behavior: 'instant' }));
    const first = $('.phone .opt'); if (first) first.classList.add('sel');
    history.replaceState(null, '', location.pathname + location.search);
  }

  /* ---------- wiring ---------- */
  const dots = $('#dots');
  for (let i = 0; i < 100; i++) dots.append(document.createElement('i'));

  CH.forEach(c => {
    const tk = document.createElement('span');
    tk.className = 'tick'; tk.style.left = (c.t / TOTAL * 100) + '%'; tk.textContent = c.s;
    $('#tbar').append(tk);
  });

  $$('[data-open-sim]').forEach(b => b.addEventListener('click', open));
  $('#simGo').addEventListener('click', play);
  $('#cPlay').addEventListener('click', toggle);
  $('#cPrev').addEventListener('click', () => step(-1));
  $('#cNext').addEventListener('click', () => step(1));
  $('#cCap').addEventListener('click', () => $('#cCap').classList.toggle('off', sim.classList.toggle('nocaps')));
  $('#cHide').addEventListener('click', () => setClean(!sim.classList.contains('clean')));
  $('#cExit').addEventListener('click', close);
  $('#tbar').addEventListener('click', e => {
    const r = e.currentTarget.getBoundingClientRect();
    seek((e.clientX - r.left) / r.width * TOTAL);
  });
  sim.addEventListener('mousemove', e => {
    poke();
    // Clean mode: the bar comes back while paused, or when the mouse is at the bottom edge.
    if (sim.classList.contains('clean')) sim.classList.toggle('reveal', !playing || e.clientY > innerHeight - 90);
  });
  addEventListener('resize', () => { if (!sim.hidden) fit(); });

  addEventListener('keydown', e => {
    if (sim.hidden) return;
    const key = e.key.toLowerCase();
    if (key === ' ' || key === 'k') { e.preventDefault(); start.hidden ? toggle() : play(); }
    else if (key === 'arrowright') { e.preventDefault(); step(1); }
    else if (key === 'arrowleft') { e.preventDefault(); step(-1); }
    else if (key >= '1' && key <= '6') { start.hidden = true; seek(CH[+key - 1].t); }
    else if (key === 'c') $('#cCap').click();
    else if (key === 'h') setClean(!sim.classList.contains('clean'));
    else if (key === 'r') { seek(0); play(); }
    else if (key === 'escape') close();
  });

  if (location.hash.startsWith('#simulation')) open();
})();
