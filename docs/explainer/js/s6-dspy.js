/* §6 — DSPy-style compilation: search over few-shot demo sets, scored on a dev set.
   The "LM" is a nearest-demo classifier so the whole optimisation runs in the browser;
   what transfers to real DSPy is the loop: program + metric + devset → optimizer picks demos. */
'use strict';

const INTENTS = { book: 'book', cancel: 'cancel', refill: 'refill', symptom: 'symptom', results: 'results' };
const INTENT_DATA = {
  book: ['Book an appointment with a cardiologist', 'Can I see Dr. Orlova next week?', 'I need a slot with the endocrinologist',
    'Schedule a checkup visit please', 'Is there a free slot on Friday?', 'Make an appointment for my son',
    'I want to see a dermatologist about a mole', 'Any available slot with a neurologist?', 'Can I get a GP visit tomorrow morning?',
    'Please book me in for a blood pressure review', "I'd like to schedule a visit with the therapist", 'When can I see a doctor this week?'],
  cancel: ['Please cancel my appointment on Tuesday', "I can't come tomorrow, cancel the visit", 'Cancel my booking with Dr. Kim',
    'Call off my Friday appointment', "I won't make it, please cancel", 'Cancel the dermatology appointment',
    "I can't come to the checkup I booked", "I won't be coming on Monday, cancel it", "Can you cancel my son's visit",
    'Call off the neurologist appointment', "Something came up and I can't come", "I won't make Thursday, please call it off"],
  refill: ["I'm running out of metformin pills", 'Can you renew my warfarin prescription?', 'Repeat prescription for my inhaler please',
    'My lisinopril tablets are almost finished', 'I need more blood pressure tablets', 'Send a new prescription for sertraline to the pharmacy',
    'Refill my atorvastatin please', "Only two insulin pens left, I'm running out", 'Could the doctor renew my prescription',
    'My monthly pills need renewing at the pharmacy', 'I ran out of my tablets yesterday', 'The pharmacy needs a new prescription for my pills'],
  symptom: ["I've had a headache for three days", 'My chest hurts when I climb stairs', 'There is an itchy rash on my arm since Monday',
    'I feel dizzy after standing up', 'My blood sugar feels very high this week', 'I keep coughing at night for days',
    'My ankles are swollen and hurt', "I've been feeling very tired and low", 'Sharp pain in my lower back',
    'I have a fever and my throat hurts', 'My stomach pain started two days ago', 'I feel short of breath since yesterday'],
  results: ['Are my blood test results ready?', 'What did my cholesterol test show?', 'Send me my lab report',
    'Did the x-ray results come back?', 'What was my HbA1c test result', 'I want to see my ECG report',
    'Have my urine test results come back?', 'Is my INR test result ready?', 'When will the biopsy results be ready',
    'Explain my kidney function test report', 'Did the lab send my results?', 'Are the scan results back yet?'],
};

function splitIntents(seed) {
  const r = mulberry32(seed), pool = [], dev = [], test = [];
  for (const [label, xs] of Object.entries(INTENT_DATA)) {
    const s = r.shuffle(xs).map(text => ({ text, label }));
    pool.push(...s.slice(0, 5)); dev.push(...s.slice(5, 9)); test.push(...s.slice(9));
  }
  return { pool, dev, test };
}

function makeProgram(index) {
  const descVec = Object.fromEntries(Object.entries(INTENTS).map(([k, d]) => [k, index.vec(d)]));
  const cache = new Map();
  const v = t => { if (!cache.has(t)) cache.set(t, index.vec(t)); return cache.get(t); };
  // each label is a prototype: its description plus the demos shown for it in the prompt
  return function predict(text, demos) {
    const q = v(text);
    let best = null, bestS = -Infinity;
    for (const label of Object.keys(INTENTS)) {
      const proto = Float64Array.from(descVec[label]);
      for (const d of demos) if (d.label === label) { const dv = v(d.text); for (let i = 0; i < proto.length; i++) proto[i] += dv[i]; }
      const s = dot(q, normalize(proto));
      if (s > bestS) { bestS = s; best = label; }
    }
    return bestS > 1e-9 ? best : '(no idea)'; // nothing in common with any label: a miss, not a lucky default
  };
}
const accuracy = (predict, demos, set) => set.filter(x => predict(x.text, demos) === x.label).length / set.length;

figure('dspy', host => {
  const all = Object.values(INTENT_DATA).flat().concat(Object.values(INTENTS));
  const index = new TfIdf(all);
  const predict = makeProgram(index);
  let seed = 11, split = splitIntents(seed), trials = [], running = false;

  const K = slider({ label: 'k demos in the prompt', min: 1, max: 20, value: 5, onInput: () => compile(false) });
  const N = slider({ label: 'candidate programs to try', min: 5, max: 80, step: 5, value: 40 });
  const compileBtn = button('Compile (random search)', () => compile(true), 'primary');
  const reseed = button('New data split', () => { seed++; split = splitIntents(seed); compile(false); });
  const chart = el('div'), bars = el('div'), promptBox = el('pre', { style: 'font-size:12px;max-height:260px' });
  const tryIn = el('input', { type: 'text', class: 'txt', value: 'my pills are nearly gone', style: 'width:100%', 'aria-label': 'Try a message' });
  const tryOut = el('div', { style: 'font-size:14px;margin-top:6px' });
  tryIn.addEventListener('input', drawTry);
  host.append(
    el('div', { class: 'fig-title', text: 'Live: compile a few-shot program on a dev set' }),
    el('div', { class: 'controls' }, K, N, el('div', { class: 'btn-row' }, compileBtn, reseed)),
    el('div', { class: 'cols-3-2' }, chart, bars),
    el('div', { class: 'cols', style: 'margin-top:12px' },
      el('div', {}, el('div', { class: 'kicker', text: 'Compiled prompt (best program)' }), promptBox),
      el('div', { class: 'panel' }, el('h4', { text: 'Try the compiled program' }), tryIn, tryOut)),
  );

  async function compile(animate = true) {
    if (running) return;
    running = true; compileBtn.disabled = true;
    const r = mulberry32(seed * 1000 + K.get());
    trials = [];
    for (let t = 0; t < N.get(); t++) {
      const demos = r.shuffle(split.pool).slice(0, K.get());
      trials.push({ demos, dev: accuracy(predict, demos, split.dev), test: accuracy(predict, demos, split.test) });
      if (animate) { draw(); await sleep(trials.length < 10 ? 120 : 30); }
    }
    running = false; compileBtn.disabled = false;
    draw();
  }
  const bestTrial = () => trials.reduce((a, b) => (b.dev > a.dev ? b : a), trials[0]);

  function draw() {
    const W = 470, H = 240, pl = 40, pb = 28, n = Math.max(N.get(), trials.length);
    const x = lin(0, n - 1, pl + 6, W - 10), y = lin(0, 1, H - pb, 24);
    const svg = svgRoot(W, H, 'Dev accuracy per candidate');
    axisLeft(svg, y, [0, 0.25, 0.5, 0.75, 1], pl, W - 10, v => pct(v));
    svg.append(sv('text', { x: 0, y: 8, class: 't-muted', text: 'dev accuracy per candidate · line = best so far' }));
    svg.append(sv('text', { x: W - 10, y: H - 6, 'text-anchor': 'end', class: 't-muted', text: 'candidate # →' }));
    const zs = accuracy(predict, [], split.dev);
    svg.append(sv('line', { x1: pl, x2: W - 10, y1: y(zs), y2: y(zs), style: 'stroke:var(--s2);stroke-dasharray:4 3' }));
    svg.append(sv('text', { x: W - 10, y: y(zs) - 4, 'text-anchor': 'end', style: 'fill:var(--ink-2)', text: `zero-shot ${pct(zs)}` }));
    let run = -1, d = '';
    trials.forEach((t, i) => {
      run = Math.max(run, t.dev);
      d += `${i ? 'L' : 'M'}${x(i)},${y(run)}`;
      const c = sv('circle', { cx: x(i), cy: y(t.dev), r: 4, style: 'fill:var(--axis);stroke:var(--surface);stroke-width:1.5' });
      Tip.bind(c, () => `candidate ${i + 1}<br>dev <b>${pct(t.dev)}</b> · test ${pct(t.test)}<br><span class="muted">${t.demos.map(d => esc(d.label)).join(', ')}</span>`);
      svg.append(c);
    });
    if (trials.length) svg.append(sv('path', { d, style: 'fill:none;stroke:var(--s1);stroke-width:2' }));
    chart.replaceChildren(svg);

    // test-set comparison
    const best = trials.length ? bestTrial() : null;
    const rows = [['zero-shot (no demos)', accuracy(predict, [], split.test), null],
      ['random demos (mean)', trials.length ? sum(trials.map(t => t.test)) / trials.length : null, null],
      ['compiled: best on dev', best ? best.test : null, best ? best.dev : null]];
    const W2 = 300, H2 = 240;
    const s2 = svgRoot(W2, H2, 'Test accuracy');
    s2.append(sv('text', { x: 0, y: 12, class: 't-muted', text: 'held-out TEST accuracy' }));
    const x2 = lin(0, 1, 0, W2 - 50);
    rows.forEach(([label, v, dev], i) => {
      const yy = 30 + i * 66;
      s2.append(sv('text', { x: 0, y: yy + 12, class: 't-ink', text: label }));
      s2.append(sv('rect', { x: 0, y: yy + 20, width: x2(1), height: 18, rx: 4, style: 'fill:var(--surface-2)' }));
      if (v != null) {
        s2.append(sv('rect', { x: 0, y: yy + 20, width: Math.max(2, x2(v)), height: 18, rx: 4, style: `fill:${i === 2 ? 'var(--s1)' : i === 0 ? 'var(--s2)' : 'var(--axis)'}` }));
        s2.append(sv('text', { x: x2(v) + 6, y: yy + 34, class: 't-mono t-ink', text: pct(v) }));
      }
      if (dev != null) {
        s2.append(sv('line', { x1: x2(dev), x2: x2(dev), y1: yy + 16, y2: yy + 42, style: 'stroke:var(--ink);stroke-width:2' }));
        s2.append(sv('text', { x: x2(dev), y: yy + 54, 'text-anchor': 'middle', class: 't-muted', style: 'font-size:10px', text: `dev ${pct(dev)}` }));
      }
    });
    bars.replaceChildren(s2);

    const demos = best ? best.demos : [];
    promptBox.textContent =
      `Signature: patient_message -> intent\nInstructions: classify the message as one of\n  ${Object.keys(INTENTS).join(' | ')}\n` +
      (demos.length ? '\n' + demos.map(d => `Message: ${d.text}\nIntent: ${d.label}\n`).join('\n') : '\n(no demos yet — press Compile)\n') +
      '\nMessage: {patient_message}\nIntent:';
    drawTry();
  }
  function drawTry() {
    const best = trials.length ? bestTrial() : null;
    const t = tryIn.value;
    const zs = predict(t, []), opt = best ? predict(t, best.demos) : null;
    tryOut.replaceChildren(
      el('div', {}, 'zero-shot → ', el('b', { text: zs })),
      el('div', {}, 'compiled → ', el('b', { text: opt || '(compile first)' })),
      el('div', { style: 'color:var(--muted);font-size:13px;margin-top:6px', text: 'Words outside the training vocabulary are invisible to this toy "LM". A real LM generalises far better — but the optimiser loop is identical.' }));
  }
  compile(false);
});

/* §6.4 — DSPy for multi-step RAG: one end-to-end metric, three prompts, two models.
   Per-step success rates are illustrative, hand-set numbers; the pipeline score is their product,
   because the chain answers correctly only if every step does. The optimizer sees only that product. */
const RAG_MODELS = [['cloud', 'Cloud LLM (GPT-4o / Claude 3.5 class)'], ['local', 'Local 8B (Qwen / Llama / Gemma)']];
const RAG_METRICS = [['faith', 'Faithfulness to the context'], ['em', 'Exact match with the reference']];
const RAG_STEPS = [
  { name: 'Query rewriting', attr: 'rewrite', code: 'dspy.Predict("question -> sub_queries: list[str]")', variants: [
    { label: 'Long, detailed instruction', q: { cloud: 0.93, local: 0.62 } },
    { label: 'Short instruction + 2 demos', q: { cloud: 0.9, local: 0.86 } },
    { label: 'Short instruction, no demos', q: { cloud: 0.88, local: 0.74 } }] },
  { name: 'Reranking', attr: 'rerank', code: 'dspy.Predict("question, passage -> is_relevant: bool")', variants: [
    { label: 'Detailed relevance rubric', q: { cloud: 0.94, local: 0.7 } },
    { label: 'One-line criterion + 3 demos', q: { cloud: 0.89, local: 0.87 } },
    { label: 'One-line criterion, no demos', q: { cloud: 0.85, local: 0.76 } }] },
  { name: 'Synthesis', attr: 'answer', code: 'dspy.ChainOfThought("context, question -> reasoning, citations, answer")', variants: [
    { label: 'Answer as briefly as possible', q: { cloud: { faith: 0.8, em: 0.92 }, local: { faith: 0.62, em: 0.8 } } },
    { label: 'Cite a chunk for every claim', q: { cloud: { faith: 0.95, em: 0.86 }, local: { faith: 0.74, em: 0.7 } } },
    { label: 'Cite every claim, refuse if not in context + demos', q: { cloud: { faith: 0.93, em: 0.84 }, local: { faith: 0.88, em: 0.78 } } }] },
];
const HAND_WRITTEN = [0, 0, 1]; // what a person ends up with after tuning by hand on the cloud model
const RAG_COMBOS = RAG_STEPS.reduce((acc, s) => acc.flatMap(c => s.variants.map((_, i) => [...c, i])), [[]]);

figure('dspy-rag', host => {
  let pick = HAND_WRITTEN.slice(), trials = [], compiledFor = null, running = false;
  const stepQ = (s, v, model, metric) => { const q = RAG_STEPS[s].variants[v].q[model]; return typeof q === 'number' ? q : q[metric]; };
  const score = (combo, model = M.get(), metric = X.get()) => combo.reduce((p, v, s) => p * stepQ(s, v, model, metric), 1);

  const M = select({ label: 'Model', options: RAG_MODELS, value: 'cloud', onChange: changed });
  const X = select({ label: 'Metric', options: RAG_METRICS, value: 'faith', onChange: changed });
  const compileBtn = button('optimizer.compile()', compile, 'primary');
  const resetBtn = button('Back to hand-written prompts', () => { pick = HAND_WRITTEN.slice(); compiledFor = null; trials = []; draw(); });

  const cards = RAG_STEPS.map((s, si) => {
    const sel = el('select', { class: 'txt', style: 'width:100%', 'aria-label': s.name });
    s.variants.forEach((v, vi) => sel.append(el('option', { value: vi, text: v.label })));
    sel.addEventListener('change', () => { pick[si] = +sel.value; compiledFor = null; draw(); });
    const badge = el('span');
    const card = el('div', { class: 'panel' }, el('h4', { text: `${si + 1} · ${s.name}` }), sel, el('div', { style: 'margin-top:6px' }, badge));
    return { card, sel, badge };
  });
  const sNow = stat('End-to-end score, current prompts'), sBest = stat('Best found by the optimizer');
  const msg = el('div', { style: 'font-size:14px;color:var(--ink-2);margin-top:8px' });
  const chart = el('div'), code = el('pre', { style: 'font-size:12px;margin:0;overflow-x:auto' });

  host.append(
    el('div', { class: 'fig-title', text: 'Live: compile a 3-step RAG pipeline against one final metric' }),
    el('div', { class: 'controls' }, M, X, el('div', { class: 'btn-row' }, compileBtn, resetBtn)),
    el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px' }, cards.map(c => c.card)),
    el('div', { class: 'stats' }, sNow, sBest),
    msg,
    el('div', { class: 'cols', style: 'margin-top:12px' }, chart,
      el('div', {}, el('div', { class: 'kicker', text: 'The program: fixed. Only instructions and demos are compiled' }), code)),
  );

  function changed() {
    if (compiledFor) compiledFor = 'stale';
    trials = [];
    draw();
  }

  async function compile() {
    if (running) return;
    running = true; compileBtn.disabled = resetBtn.disabled = true;
    trials = [];
    for (const combo of mulberry32(7).shuffle(RAG_COMBOS)) {
      trials.push({ combo, dev: score(combo) });
      draw(); await sleep(55);
    }
    pick = trials.reduce((a, b) => (b.dev > a.dev ? b : a)).combo.slice();
    compiledFor = M.get() + '/' + X.get();
    running = false; compileBtn.disabled = resetBtn.disabled = false;
    draw();
  }

  function draw() {
    const fresh = compiledFor === M.get() + '/' + X.get();
    cards.forEach((c, si) => {
      c.sel.value = pick[si];
      c.sel.disabled = running;
      c.badge.className = 'badge ' + (fresh ? 'info' : compiledFor === 'stale' ? 'warn' : 'muted');
      c.badge.textContent = fresh ? 'chosen by the optimizer' : compiledFor === 'stale' ? 'compiled for another setup' : 'written by hand';
    });
    const now = score(pick), best = Math.max(...RAG_COMBOS.map(c => score(c)));
    sNow.set(pct(now));
    sBest.set(trials.length && !running ? pct(best) : '—');
    msg.textContent = running ? 'Running every combination on the dev set: only the final score is measured.'
      : fresh ? 'The optimizer kept the combination with the best final score for this model and metric. Switch the model or the metric and compile again.'
      : compiledFor === 'stale' ? 'The model or the metric changed, so these prompts are now just text tuned for something else. Compile again.'
      : 'Only the final score is visible. Which of the three prompts is the weak link? Change one at a time, or let the optimizer search.';

    const W = 470, H = 210, pl = 40, pb = 24, n = RAG_COMBOS.length;
    const x = lin(0, n - 1, pl + 6, W - 10), y = lin(0, 1, H - pb, 22);
    const svg = svgRoot(W, H, 'End-to-end dev score per candidate pipeline');
    axisLeft(svg, y, [0, 0.25, 0.5, 0.75, 1], pl, W - 10, v => pct(v));
    svg.append(sv('text', { x: 0, y: 8, class: 't-muted', text: 'end-to-end dev score per candidate · line = best so far' }));
    svg.append(sv('text', { x: W - 10, y: H - 4, 'text-anchor': 'end', class: 't-muted', text: `candidate (of ${n}) →` }));
    const hw = score(HAND_WRITTEN);
    svg.append(sv('line', { x1: pl, x2: W - 10, y1: y(hw), y2: y(hw), style: 'stroke:var(--s2);stroke-dasharray:4 3' }));
    svg.append(sv('text', { x: pl + 4, y: y(hw) - 4, style: 'fill:var(--ink-2)', text: `hand-written ${pct(hw)}` }));
    let run = -1, d = '';
    trials.forEach((t, i) => {
      run = Math.max(run, t.dev);
      d += `${i ? 'L' : 'M'}${x(i)},${y(run)}`;
      const c = sv('circle', { cx: x(i), cy: y(t.dev), r: 4, style: 'fill:var(--axis);stroke:var(--surface);stroke-width:1.5' });
      Tip.bind(c, () => `candidate ${i + 1}<br>dev ${pct(t.dev)}<br>` + t.combo.map((v, s) => esc(RAG_STEPS[s].variants[v].label)).join('<br>'));
      svg.append(c);
    });
    if (trials.length) svg.append(sv('path', { d, style: 'fill:none;stroke:var(--s1);stroke-width:2' }));
    if (!trials.length) svg.append(sv('text', { x: (pl + W) / 2, y: H / 2, 'text-anchor': 'middle', class: 't-muted', text: 'press optimizer.compile()' }));
    chart.replaceChildren(svg);

    const metricFn = X.get() === 'faith' ? 'faithfulness)  # claims backed by citations' : 'exact_match)  # answer == reference';
    code.textContent =
      'class RAG(dspy.Module):\n' +
      RAG_STEPS.map(s => `    ${s.attr.padEnd(7)} = ${s.code}`).join('\n') +
      `\n\ndspy.configure(lm=${M.get() === 'cloud' ? '"openai/gpt-4o"' : '"ollama/qwen2.5:7b"'})` +
      `\noptimizer = dspy.MIPROv2(metric=${metricFn}` +
      '\nrag = optimizer.compile(RAG(), trainset=dev)';
  }
  draw();
});
