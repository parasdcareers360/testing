const $ = s => document.querySelector(s);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

/* view builders used by lesson traces */
const A = (v, o = {}) => ({k: 'A', v, ...o});
const G = (v, o = {}) => ({k: 'G', v, ...o});
const N = (nodes, edges, o = {}) => ({k: 'N', nodes, edges, ...o});
const S = (label, v) => ({k: 'S', label, v});
const I = (v, o = {}) => ({k: 'I', v, ...o});

const DRAW = {
  A(d) {
    const box = el('div', 'cells');
    d.v.forEach((v, i) => {
      const names = Object.entries(d.p || {}).filter(e => e[1] === i).map(e => e[0]);
      const cls = ['cell', names.length && (names[0] === 'R' || names[0] === 'fast' ? 'R' : 'L'), d.hit?.includes(i) && 'hit', d.dim?.includes(i) && 'out'].filter(Boolean).join(' ');
      const c = el('div', cls);
      c.append(el('em', '', names.join(' ')), el('b', '', v), el('small', '', i));
      box.append(c);
    });
    return box;
  },
  G(d) {
    const t = el('table', 'grid'), has = (list, r, c) => list?.some(x => x[0] === r && x[1] === c);
    if (d.cols) { const tr = el('tr'); if (d.rows) tr.append(el('th')); d.cols.forEach(x => tr.append(el('th', '', x))); t.append(tr); }
    d.v.forEach((row, r) => {
      const tr = el('tr'); if (d.rows) tr.append(el('th', '', d.rows[r]));
      row.forEach((v, c) => tr.append(el('td', [has(d.hit, r, c) && 'win', has(d.cur ? [d.cur] : [], r, c) && 'now', has(d.dim, r, c) && 'gone'].filter(Boolean).join(' '), v)));
      t.append(tr);
    });
    const w = el('div', 'scroll'); w.append(t); return w;
  },
  N(d) {
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (tag, at, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; return e; };
    const ys = Object.values(d.nodes).map(n => n[1]), H = Math.max(...ys) + 40;
    const svg = mk('svg', {viewBox: `0 0 420 ${H}`, class: 'graph', role: 'img', 'aria-label': 'Diagram of the current step'});
    const id = 'a' + Math.random().toString(36).slice(2);
    if (d.directed) { const m = mk('marker', {id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerUnits: 'userSpaceOnUse', markerWidth: 11, markerHeight: 11, orient: 'auto-start-reverse'}); m.append(mk('path', {d: 'M0 0L10 5L0 10z', class: 'arrow'})); svg.append(m); }
    d.edges.forEach(([a, b, w]) => {
      const [x1, y1] = d.nodes[a], [x2, y2] = d.nodes[b], len = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / len, uy = (y2 - y1) / len;
      const on = d.eh?.includes(a + '-' + b) || (!d.directed && d.eh?.includes(b + '-' + a));
      const line = mk('line', {x1: x1 + ux * 18, y1: y1 + uy * 18, x2: x2 - ux * 18, y2: y2 - uy * 18, class: on ? 'edge on' : 'edge'});
      if (d.directed) line.setAttribute('marker-end', `url(#${id})`);
      svg.append(line);
      if (w != null) svg.append(mk('text', {x: (x1 + x2) / 2 - uy * 11, y: (y1 + y2) / 2 + ux * 11 + 4, class: 'weight'}, w));
    });
    for (const [k, [x, y, label]] of Object.entries(d.nodes)) {
      const cls = d.cur?.includes(k) ? 'node cur' : d.hit?.includes(k) ? 'node hit' : d.done?.includes(k) ? 'node done' : 'node';
      const g = mk('g', {class: cls});
      g.append(mk('circle', {cx: x, cy: y, r: 17}), mk('text', {x, y: y + 5}, label ?? k));
      if (d.sub?.[k] != null) g.append(mk('text', {x, y: y + 31, class: 'weight'}, d.sub[k]));
      svg.append(g);
    }
    return svg;
  },
  S(d) {
    const box = el('div', 'vars'); box.append(el('strong', '', d.label + ':'));
    (d.v.length ? d.v : ['empty']).forEach(x => box.append(el('span', '', x)));
    return box;
  },
  I(d) {
    const box = el('div'), max = d.max || Math.max(...d.v.map(x => x[1]), 1);
    if (d.label) box.append(el('strong', '', d.label));
    d.v.forEach(([s, e, name], i) => {
      const track = el('div', 'track'), bar = el('div', 'iv' + (d.cur === i ? ' cur' : '') + (d.hit?.includes(i) ? ' hit' : '') + (d.dim?.includes(i) ? ' out' : ''), `${name ? name + ' ' : ''}[${s},${e}]`);
      bar.style.marginLeft = s / max * 80 + '%'; bar.style.width = Math.max((e - s) / max * 80, 1) + '%';
      track.append(bar); box.append(track);
    });
    return box;
  }
};

function build(trace) {
  const frames = [];
  trace((t, say, views = [], vars = {}, ask) => {
    if (frames.length > 600) throw new Error('That input makes too many steps. Try a smaller one.');
    frames.push(structuredClone({t, say, views, vars, ask}));
  });
  return frames;
}

function player(root, frames, code) {
  let k = 0, right = 0, asked = 0; const solved = new Set(), tags = [];
  const view = el('div'), vars = el('div', 'vars'), say = el('div', 'say'), q = el('div', 'row'), fb = el('div', 'fb'), bar = el('div', 'row'), pre = el('pre');
  say.setAttribute('aria-live', 'polite'); fb.setAttribute('aria-live', 'polite');
  code.split('\n').forEach(line => { const m = line.match(/\s*#@(\w+)\s*$/); tags.push(m?.[1]); pre.append(el('span', '', m ? line.slice(0, m.index) : line)); });
  const back = el('button', '', '← Back'), fwd = el('button', 'primary', 'Next step →'), again = el('button', '', 'Restart'), count = el('span'), score = el('span');
  bar.append(back, fwd, again, count, score);
  root.className = 'player card';
  root.replaceChildren(view, vars, say, q, fb, bar, pre);
  function show() {
    const f = frames[k], nx = frames[k + 1];
    view.replaceChildren(...f.views.map(d => DRAW[d.k](d)));
    vars.replaceChildren(...Object.entries(f.vars).map(([n, v]) => el('span', '', `${n} = ${typeof v === 'string' ? v : JSON.stringify(v)}`)));
    say.textContent = f.say;
    [...pre.children].forEach((s, i) => s.classList.toggle('on', tags[i] === f.t));
    const pending = nx?.ask && !solved.has(k + 1);
    q.replaceChildren();
    if (pending) {
      const [question, opts, ans] = nx.ask; let missed = false;
      q.append(el('strong', '', question));
      opts.map((label, i) => [Math.random(), label, i]).sort((x, y) => x[0] - y[0]).forEach(([, label, i]) => {
        const b = el('button', '', label);
        b.onclick = () => {
          if (i === ans) { solved.add(k + 1); asked++; if (!missed) right++; k++; show(); fb.className = 'fb ok'; fb.textContent = '✓ Correct.'; }
          else { missed = true; b.disabled = true; fb.className = 'fb no'; fb.textContent = 'Not yet. Look at the picture and the highlighted code, then try again.'; }
        };
        q.append(b);
      });
    }
    back.disabled = k === 0; fwd.disabled = !nx || !!pending;
    count.textContent = `Step ${k + 1} / ${frames.length}`;
    score.textContent = asked ? `· first-try guesses ${right}/${asked}` : '';
  }
  back.onclick = () => { k--; fb.textContent = ''; show(); };
  fwd.onclick = () => { k++; fb.textContent = ''; show(); };
  again.onclick = () => { k = right = asked = 0; solved.clear(); fb.textContent = ''; show(); };
  show();
}

/* read the learner's text using the type of the default value */
function readInput(def, text) {
  const t = text.trim();
  if (Array.isArray(def)) {
    const parts = t.split(',').map(x => x.trim()), v = parts.map(Number);
    if (parts.some(x => !x) || !v.every(x => Number.isInteger(x) && Math.abs(x) <= 10000) || v.length > 12) throw new Error('Use 1 to 12 whole numbers (up to 10000), separated by commas.');
    return v;
  }
  if (typeof def === 'number') {
    const v = Number(t);
    if (!t || !Number.isInteger(v) || Math.abs(v) > 10000) throw new Error('Use a whole number up to 10000.');
    return v;
  }
  if (!t || t.length > 40) throw new Error('Type 1 to 40 characters.');
  return t;
}

function walkthrough(sec, w) {
  const root = el('div'), defs = w.inputs || {}, run = v => player(root, build(s => w.trace(s, structuredClone(v))), w.code);
  if (Object.keys(defs).length) {
    const row = el('div', 'row'), err = el('div', 'fb no'), boxes = {}; err.setAttribute('role', 'alert');
    for (const [name, def] of Object.entries(defs)) {
      const label = el('label', '', name + ' '), box = el('input'); box.value = String(Array.isArray(def) ? def.join(', ') : def); box.size = Math.max(5, box.value.length + 2);
      label.append(box); row.append(label); boxes[name] = box;
    }
    const go = el('button', '', 'Use my input');
    go.onclick = () => {
      try {
        const v = {}; for (const n in defs) v[n] = readInput(defs[n], boxes[n].value);
        const problem = w.check?.(v); if (problem) throw new Error(problem);
        run(v); err.textContent = '';
      } catch (e) { err.textContent = e.message; }
    };
    row.append(go); sec.append(row, err);
  }
  sec.append(root); run(defs);
}

/* learner picks every move; the lesson says which one is right */
function driver(sec, d) {
  const card = el('div', 'card'), view = el('div'), q = el('strong'), row = el('div', 'row'), fb = el('div', 'fb'), say = el('div', 'say');
  fb.setAttribute('aria-live', 'polite'); say.setAttribute('aria-live', 'polite');
  const again = el('button', '', 'Start again');
  let st;
  function show() {
    view.replaceChildren(...d.view(st).map(x => DRAW[x.k](x)));
    const end = d.done(st); row.replaceChildren();
    q.textContent = end ? '' : d.ask(st); say.textContent = end || '';
    if (end) return;
    d.actions(st).forEach((label, i) => {
      const b = el('button', '', label);
      b.onclick = () => {
        if (i !== d.right(st)) { fb.className = 'fb no'; fb.textContent = 'Not that one. ' + d.hint; return; }
        fb.className = 'fb ok'; fb.textContent = '✓ ' + d.go(st); show();
      };
      row.append(b);
    });
  }
  again.onclick = () => { st = d.init(); fb.textContent = ''; show(); };
  card.append(view, q, row, fb, say, again); sec.append(card);
  st = d.init(); show();
}

function mount(L, problems, key, M = {}) {
  const main = $('main'), pager = $('.pager');
  const chapter = (title, html) => { const s = el('section'); s.dataset.title = title; s.innerHTML = html; main.insertBefore(s, pager); return s; };
  const list = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
  chapter('The story', `<h2>Why this pattern exists</h2><div class="card tutor">${L.story}</div><h3>The key idea</h3><p>${L.idea}</p><h3>Clue words in a problem</h3>${list(L.clues)}`);
  if (M.brute) {
    const [slow, f, fast, g] = M.brute, story = main.querySelector('section');
    const box = el('div', 'card'); box.innerHTML = '<h3>Feel the difference</h3><label>Input size <strong></strong><input type="range" min="10" max="10000" step="10" value="100" style="width:100%"></label><div></div><div></div>';
    const [range, a, b] = [box.querySelector('input'), ...box.querySelectorAll(':scope > div')];
    const fmt = x => x >= 1e15 ? x.toExponential(1) : Math.ceil(x).toLocaleString();
    range.oninput = () => { const n = +range.value; box.querySelector('strong').textContent = n.toLocaleString(); a.textContent = `${slow}: about ${fmt(f(n))} steps`; b.textContent = `${fast}: about ${fmt(g(n))} steps`; };
    range.oninput(); story.append(box);
  }
  if (M.drive) driver(chapter('You drive', `<h2>You drive</h2><div class="card tutor">${M.drive.intro}</div>`), M.drive);
  [{title: 'Watch and predict', intro: L.demo, code: L.code, trace: L.trace, ...M.first}, ...(M.walks || [])].forEach(w =>
    walkthrough(chapter(w.title, `<h2>${w.title}</h2><p>${w.intro}</p><p>Say what happens next before you see it. A wrong guess is fine.</p>`), w));
  chapter('The code', `<h2>The code to carry in your head</h2><p>Type it from memory once, then compare.</p><pre></pre><p><strong>Cost:</strong> ${L.cost}</p><h3>Common traps</h3>${list(L.traps)}`)
    .querySelector('pre').append(...L.code.split('\n').map(x => el('span', '', x.replace(/\s*#@\w+\s*$/, ''))));
  const quiz = chapter('Spot the pattern', '<h2>Would you use this pattern?</h2>');
  L.quiz.forEach(([text, yes, why]) => {
    const card = el('div', 'card'), row = el('div', 'row'), fb = el('div', 'fb'); fb.setAttribute('aria-live', 'polite');
    [['Yes, use it', true], ['No, something else', false]].forEach(([label, val]) => {
      const b = el('button', '', label);
      b.onclick = () => { fb.className = 'fb ' + (val === yes ? 'ok' : 'no'); fb.textContent = (val === yes ? '✓ ' : '✗ ') + why; };
      row.append(b);
    });
    card.append(el('div', '', text), row, fb); quiz.append(card);
  });
  const fold = (name, html) => html ? `<details><summary>${name}</summary>${html}</details>` : '';
  problems.forEach(p => chapter(`${p.level}: ${p.title}`, `<h2>${p.level}: ${p.title}</h2><div class="card">${p.statement}${p.examples}${p.constraints}</div><p>Try it yourself first. Open one box at a time, only when stuck.</p>` +
    fold('Hint 1: the intuition', p.intuition) + fold('Hint 2: the approach', p.approach) + fold('Solution', p.solution) + fold('Dry run', p.dry) + fold('Complexity and takeaways', p.complexity + p.takeaways)));
  chapter('Remember it', '<h2>Answer before you open</h2>' + L.recall.map(([q, a]) => fold(q, `<p>${a}</p>`)).join('') +
    (L.more ? `<h3>Practice next</h3>${list(L.more)}` : '') + '<p>Come back tomorrow and replay the walkthrough without a wrong guess.</p>');

  const sections = [...document.querySelectorAll('section')];
  let done = new Set(), cur = 0;
  try { done = new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch {}
  sections.forEach((s, i) => { const li = el('li'), a = el('a', '', `${i + 1}. ${s.dataset.title}`); a.href = '#c' + (i + 1); li.append(a); $('#toc').append(li); });
  const marks = () => {
    [...$('#toc').querySelectorAll('a')].forEach((a, i) => { a.classList.toggle('done', done.has(i)); i === cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    $('#prog').max = sections.length; $('#prog').value = done.size;
  };
  const stop = () => { window.speechSynthesis?.cancel(); $('#voice').textContent = '🔊 Read this chapter'; };
  const go = () => {
    cur = Math.min(sections.length - 1, Math.max(0, (parseInt(location.hash.slice(2)) || 1) - 1));
    sections.forEach((s, i) => s.hidden = i !== cur);
    $('#prev').disabled = cur === 0;
    $('#next').textContent = cur === sections.length - 1 ? 'Finish ✓' : 'Done, next chapter →';
    stop(); marks(); window.scrollTo(0, 0);
  };
  $('#prev').onclick = () => location.hash = 'c' + cur;
  $('#next').onclick = () => {
    done.add(cur); try { localStorage.setItem(key, JSON.stringify([...done])); } catch {}
    cur < sections.length - 1 ? location.hash = 'c' + (cur + 2) : marks();
  };
  $('#voice').onclick = () => {
    if (!window.speechSynthesis) return;
    if (speechSynthesis.speaking) return stop();
    const u = new SpeechSynthesisUtterance([...sections[cur].querySelectorAll('h2, .tutor, section > p, .say')].map(e => e.innerText).join('. '));
    u.rate = .95; u.onend = stop; $('#voice').textContent = '⏹ Stop reading'; speechSynthesis.speak(u);
  };
  addEventListener('hashchange', go); go();
}

/* "1-3, 2-6" -> [[1,3],[2,6]], or null when unreadable */
function parseIv(text) {
  const out = text.split(',').map(x => x.trim().match(/^(\d{1,2})\s*-\s*(\d{1,2})$/));
  return out.length <= 8 && out.every(m => m && +m[1] <= +m[2]) ? out.map(m => [+m[1], +m[2]]) : null;
}

/* level-order tree "3,9,20,null,null,15,7": slot i has children 2i+1 and 2i+2 */
function parseTree(text) {
  const v = text.split(',').map(x => x.trim() === 'null' || x.trim() === '' ? null : Number(x));
  return v.length <= 15 && v[0] !== null && v.every((x, i) => x === null || (Number.isInteger(x) && Math.abs(x) < 1000 && (!i || v[(i - 1) >> 1] !== null))) ? v : null;
}
function TREE(vals, o = {}) {
  const nodes = {}, edges = [];
  vals.forEach((x, i) => {
    if (x === null) return;
    const d = Math.floor(Math.log2(i + 1)), pos = i + 1 - 2 ** d;
    nodes[i] = [(pos + .5) / 2 ** d * 420, 25 + d * 70, x];
    if (i) edges.push([String((i - 1) >> 1), String(i)]);
  });
  return N(nodes, edges, o);
}
