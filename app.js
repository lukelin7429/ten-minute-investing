(function(){
  const DAYS = window.DAYS.slice().sort((a,b)=>a.day-b.day);
  const KEY = 'tmi-progress-v1';
  const view = document.getElementById('view');
  const back = document.getElementById('back');
  const title = document.getElementById('title');

  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {done:{},scores:{}}; }catch(e){ return {done:{},scores:{}}; } }
  function save(s){ localStorage.setItem(KEY, JSON.stringify(s)); }
  let state = load();

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const doneCount = () => DAYS.filter(d => state.done[d.day]).length;
  const nextDay = () => (DAYS.find(d => !state.done[d.day]) || DAYS[DAYS.length-1]).day;

  // Stable shuffle so answer positions are mixed but never change between visits.
  function order(day, qi, n){
    let seed = day*131 + qi*17 + 7;
    const idx = [...Array(n).keys()];
    for(let i=n-1;i>0;i--){ seed = (seed*1103515245 + 12345) & 0x7fffffff; const j = seed % (i+1); [idx[i],idx[j]]=[idx[j],idx[i]]; }
    return idx;
  }

  function home(){
    back.hidden = true; title.textContent = 'Ten-Minute Investing';
    const n = doneCount(), nd = nextDay(), finished = n === DAYS.length;
    const next = DAYS.find(d => d.day === nd);
    view.innerHTML = `
      <section class="card hero">
        <div class="kicker" style="color:#f3c98f">20 days &middot; 10 minutes a day</div>
        <h1>${finished ? 'Course complete. Well done.' : 'Day ' + nd + ': ' + esc(next.title)}</h1>
        <div class="bar" aria-hidden="true"><i style="width:${n/DAYS.length*100}%"></i></div>
        <div class="muted small">${n} of ${DAYS.length} days completed</div>
        <div style="margin-top:14px"><a class="btn primary" href="#/day/${nd}">${finished ? 'Review Day 20' : (n ? 'Continue' : 'Start Day 1')}</a></div>
      </section>
      <h2>All lessons</h2>
      <ul class="list">${DAYS.map(d => `
        <li><a class="row ${state.done[d.day]?'done':''} ${d.day===nd && !finished?'next':''}" href="#/day/${d.day}">
          <span class="n">${state.done[d.day] ? '&#10003;' : d.day}</span>
          <span class="t">${esc(d.title)}<small>Day ${d.day}${state.scores[d.day]!=null ? ' &middot; quiz ' + state.scores[d.day] + '/5' : ''}</small></span>
        </a></li>`).join('')}
      </ul>
      <p class="note">This course is general education about how investing works. It is not personal financial, tax, or legal advice. Rules and figures were checked in November 2026 and can change. For big decisions, speak with a licensed professional.<br><br>Your progress is saved only on this device.</p>
      ${n ? '<p class="note"><a href="#/reset" style="color:inherit">Reset my progress</a></p>' : ''}
    `;
    window.scrollTo(0,0);
  }

  function lesson(dn){
    const d = DAYS.find(x => x.day === dn); if(!d) return home();
    back.hidden = false; title.textContent = 'Day ' + d.day + ' of ' + DAYS.length;
    const answers = {};
    view.innerHTML = `
      <div class="kicker">Day ${d.day} &middot; about 10 minutes</div>
      <h1>${esc(d.title)}</h1>
      <article class="lesson">${d.body}</article>
      <h2>Key terms</h2>
      <dl class="card terms">${d.terms.map(t => `<dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd>`).join('')}</dl>
      <h2>Try this</h2>
      <div class="card try">${esc(d.tryThis)}</div>
      <h2>Quick check</h2>
      <div id="quiz">${d.quiz.map((q,qi) => {
        const ord = order(d.day, qi, q.o.length);
        return `<div class="q card" data-q="${qi}">
          <p class="qt">${qi+1}. ${esc(q.q)}</p>
          ${ord.map(oi => `<button class="opt" data-o="${oi}">${esc(q.o[oi])}</button>`).join('')}
          <p class="why" hidden></p>
        </div>`; }).join('')}
      </div>
      <div class="stack" style="margin-top:18px">
        <div id="result" class="muted small">Answer all five questions to finish the day.</div>
        <button id="finish" class="btn primary" disabled>Mark Day ${d.day} complete</button>
        ${d.day < DAYS.length ? `<a class="btn ghost" href="#/day/${d.day+1}">Preview Day ${d.day+1}</a>` : ''}
        <a class="btn ghost" href="#/">All lessons</a>
      </div>
    `;
    view.querySelectorAll('.q').forEach(box => {
      const qi = +box.dataset.q, q = d.quiz[qi];
      box.querySelectorAll('.opt').forEach(btn => btn.addEventListener('click', () => {
        if(answers[qi] != null) return;
        const oi = +btn.dataset.o; answers[qi] = oi === q.a;
        box.querySelectorAll('.opt').forEach(b => { b.disabled = true; if(+b.dataset.o === q.a) b.classList.add('right'); });
        if(oi !== q.a) btn.classList.add('wrong');
        const why = box.querySelector('.why'); why.textContent = (oi === q.a ? 'Correct. ' : 'Not quite. ') + q.why; why.hidden = false;
        const n = Object.keys(answers).length;
        if(n === d.quiz.length){
          const score = Object.values(answers).filter(Boolean).length;
          document.getElementById('result').innerHTML = `<span class="score">You got ${score} of ${d.quiz.length}.</span> ${score >= 4 ? 'Nice work.' : 'Worth rereading the lesson tomorrow before moving on.'}`;
          const f = document.getElementById('finish'); f.disabled = false;
          f.onclick = () => { state.done[d.day] = new Date().toISOString().slice(0,10); state.scores[d.day] = score; save(state); location.hash = '#/'; };
        }
      }));
    });
    window.scrollTo(0,0);
  }

  function route(){
    const h = location.hash;
    let m = h.match(/^#\/day\/(\d+)/);
    if(m) return lesson(+m[1]);
    if(h === '#/reset'){ if(confirm('Clear all progress on this device?')){ state = {done:{},scores:{}}; save(state); } location.hash = '#/'; return; }
    home();
  }
  back.addEventListener('click', () => { location.hash = '#/'; });
  window.addEventListener('hashchange', route);
  route();

  if('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
