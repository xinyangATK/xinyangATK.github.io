(() => {
  'use strict';
  const data = window.COX_DATA;
  const NS = 'http://www.w3.org/2000/svg';
  const figure = document.querySelector('.live-explorer');
  const chart = document.getElementById('survival-chart');
  const error = figure.querySelector('.explorer-error');
  function node(tag, attrs = {}, text) {
    const element = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
    if (text !== undefined) element.textContent = text;
    return element;
  }
  function plot(svg, xs, series, {compact = false, ymax = 1} = {}) {
    const width = Math.max(220, Math.round(svg.getBoundingClientRect().width));
    const height = compact ? (width < 400 ? 150 : 165) : (width < 430 ? 250 : 315);
    const margin = {left: compact ? 43 : 37, right: 16, top: 14, bottom: 54};
    const iw = width - margin.left - margin.right, ih = height - margin.top - margin.bottom;
    const x = u => margin.left + u * iw, y = v => margin.top + ih * (1 - v / ymax);
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.replaceChildren();
    const ticks = compact ? [0, ymax / 2, ymax] : [0, .25, .5, .75, 1];
    for (const value of ticks) {
      svg.append(node('line', {x1:x(0), x2:x(1), y1:y(value), y2:y(value), stroke:'#e1e7db', 'stroke-width':1}));
      svg.append(node('text', {x:x(0)-9, y:y(value)+4, 'text-anchor':'end', class:'chart-text'}, compact ? value.toFixed(2) : String(value)));
    }
    for (const value of [0, .25, .5, .75, 1]) svg.append(node('text', {x:x(value), y:y(0)+21, 'text-anchor':'middle', class:'chart-text'}, String(value)));
    svg.append(node('text', {x:x(.5), y:height-5, 'text-anchor':'middle', class:'chart-axis-title'}, 'Normalized prefix progress'));
    for (const item of series) {
      const path = xs.map((u, i) => `${i ? 'L' : 'M'}${x(u).toFixed(3)} ${y(item.values[i]).toFixed(3)}`).join(' ');
      if (item.fill) svg.append(node('path', {d:`${path} L${x(xs.at(-1))} ${y(0)} L${x(xs[0])} ${y(0)} Z`, fill:item.fill, opacity:'.45'}));
      const line = node('path', {d:path, fill:'none', stroke:item.color, 'stroke-width':item.width || 2.1, 'stroke-dasharray':item.dash || '', 'stroke-linejoin':'round', 'stroke-linecap':'round', 'data-series':item.key});
      line.append(node('title', {}, item.label)); svg.append(line);
    }
  }
  function legend(series) {
    document.getElementById('survival-legend').replaceChildren(...series.map(item => {
      const label = document.createElement('span'); label.className = 'legend-item';
      const sample = document.createElement('span'); sample.className = `legend-swatch${item.dash ? ' dashed' : ''}`;
      sample.style.setProperty('--line', item.color); sample.setAttribute('aria-hidden', 'true');
      label.append(sample, document.createTextNode(item.label)); return label;
    }));
  }
  const controls = {
    beta: {range:document.getElementById('beta-slider'), number:document.getElementById('beta-value'), min:0, max:8},
    p: {range:document.getElementById('p-slider'), number:document.getElementById('p-value'), min:1, max:8}
  };
  let engine, current, scheduled = false, needsCalculation = false;
  const params = {beta:3, p:2};
  const short = value => Number(value.toFixed(3)).toString();
  function draw() {
    const prior = {key:'prior', values:current.baseline, label:`Depth prior · p = ${short(params.p)}`, color:'#7b8d73', dash:'9 5'};
    const selected = {key:'current', values:current.weights, label:`Current · β = ${short(params.beta)}, p = ${short(params.p)}`, color:'#245b43', width:3.1};
    plot(chart, data.metadata.grid, [prior, selected]);
    legend([selected, prior]);
    chart.setAttribute('aria-label', `Mean survival weights at beta ${params.beta} and p ${params.p}. The depth prior is shown for comparison.`);
    chart.dataset.beta = String(params.beta); chart.dataset.p = String(params.p);
  }
  function schedule(calculate = true) {
    needsCalculation ||= calculate;
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      if (needsCalculation) { current = engine.evaluate(params.beta, params.p); }
      draw(); scheduled = false; needsCalculation = false;
    });
  }
  function synchronize(key, value) {
    const control = controls[key];
    params[key] = value;
    control.range.value = String(value); control.number.value = String(value);
    control.number.removeAttribute('aria-invalid');
    control.range.setAttribute('aria-valuetext', String(value));
    control.range.style.setProperty('--range-progress', `${100 * (value-control.min)/(control.max-control.min)}%`);
  }
  function validateInputs() {
    const invalid = Object.entries(controls).find(([, c]) => !Number.isFinite(c.number.valueAsNumber) || c.number.valueAsNumber < c.min || c.number.valueAsNumber > c.max);
    error.hidden = !invalid;
    if (invalid) {
      const [key, c] = invalid;
      c.number.setAttribute('aria-invalid', 'true');
      error.textContent = `Choose ${key === 'beta' ? 'β' : 'p'} between ${c.min} and ${c.max}`;
    }
    return !invalid;
  }
  try {
    engine = window.CoxSurvival.create(window.COX_ROLLOUTS, data.metadata.grid);
    current = engine.evaluate(params.beta, params.p);
    Object.entries(controls).forEach(([key, c]) => {
      synchronize(key, params[key]);
      c.range.addEventListener('input', () => {
        // Slider gestures display three decimals. The number field accepts any finite value in range.
        synchronize(key, Number(Number(c.range.value).toFixed(3)));
        if (validateInputs()) {
          Object.entries(controls).forEach(([name, control]) => synchronize(name, control.number.valueAsNumber)); schedule();
        }
      });
      c.number.addEventListener('input', () => {
        if (!validateInputs()) return;
        Object.entries(controls).forEach(([name, control]) => synchronize(name, control.number.valueAsNumber)); schedule();
      });
    });
    draw();
    let lastWidth = chart.getBoundingClientRect().width;
    new ResizeObserver(() => {
      const width = chart.getBoundingClientRect().width;
      if (Math.abs(width-lastWidth) > 1) { lastWidth = width; schedule(false); }
    }).observe(chart.parentElement);
  } catch (cause) {
    error.hidden = false;
    error.textContent = 'The interactive data could not be loaded. Reload the page to try again.';
    figure.querySelectorAll('input').forEach(control => { control.disabled = true; });
    console.error(cause);
  }
})();

(() => {
  'use strict';
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function activateTab(tab) {
    tabs.forEach(t=>{
      const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;
      document.getElementById(t.getAttribute('aria-controls')).hidden=!active;
    });
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>activateTab(tab));
    tab.addEventListener('keydown',event=>{
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      activateTab(tabs[index]);tabs[index].focus();
    });
  });
  document.querySelectorAll('.benchmark-mobile').forEach(group => {
    const buttons = [...group.querySelectorAll('[data-benchmark-view]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      group.querySelectorAll('.benchmark-view').forEach(panel => {
        panel.hidden = panel.dataset.view !== button.dataset.benchmarkView;
      });
    }));
  });
  const connection=document.querySelector('.connection-tag');
  const details=document.getElementById('speculative-decoding');
  connection.addEventListener('click',()=>{details.open=true;});
  if(location.hash==='#speculative-decoding')details.open=true;
  let scheduled=false;
  function updatePosition() {
    const total=document.documentElement.scrollHeight-innerHeight;
    document.querySelector('.reading-progress span').style.width=`${total>0?100*scrollY/total:0}%`;
    scheduled=false;
  }
  addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updatePosition);}},{passive:true});
  addEventListener('resize',updatePosition);updatePosition();
})();
