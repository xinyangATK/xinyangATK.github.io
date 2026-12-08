(() => {
  'use strict';
  const diagram = document.getElementById('lifetime-diagram');
  if (!diagram) return;
  const curve = diagram.querySelector('.life-survival-curve');
  const clip = diagram.querySelector('.life-reveal-window');
  const marker = diagram.querySelector('.life-curve-marker');
  const tokens = [...diagram.querySelectorAll('.life-tokens > rect')];
  if (!curve || !clip || !marker || tokens.length !== 12) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 3600;
  const length = curve.getTotalLength();
  let elapsed = 0;
  let lastFrame = null;
  let frame = null;
  let visible = false;
  let state = 'ready';
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => { const x = clamp(value); return x * x * (3 - 2 * x); };

  function render(progress) {
    const point = curve.getPointAtLength(progress * length);
    clip.setAttribute('width', String(point.x - 22 + 3));
    marker.setAttribute('transform', `translate(${point.x} ${point.y})`);
    marker.setAttribute('opacity', String(smooth(progress / .04) * smooth((1 - progress) / .08)));
    diagram.style.setProperty('--life-progress', String(progress));
    diagram.style.setProperty('--life-break', String(smooth((point.x - 287) / 46)));
    tokens.forEach((token, index) => {
      const reveal = index === 0 ? 1 : smooth((point.x - (25 + index * 53)) / 30);
      token.style.opacity = String(.12 + .88 * reveal);
      token.style.transform = `translateY(${(1 - reveal) * 3}px)`;
    });
  }

  function setState(next) {
    state = next;
    diagram.dataset.motionState = state;
  }

  function stopFrame() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastFrame = null;
  }

  function tick(now) {
    frame = null;
    if (state !== 'playing' || !visible || document.hidden || reducedMotion.matches) return;
    if (lastFrame !== null) elapsed += now - lastFrame;
    lastFrame = now;
    const progress = clamp(elapsed / duration);
    render(progress);
    if (progress === 1) {
      setState('finished');
      lastFrame = null;
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  function schedule() {
    if (state === 'playing' && visible && !document.hidden && !reducedMotion.matches && frame === null) {
      frame = requestAnimationFrame(tick);
    }
  }

  function play() {
    if (reducedMotion.matches) return;
    stopFrame();
    elapsed = 0;
    lastFrame = null;
    render(clamp(elapsed / duration));
    setState('playing');
    schedule();
  }

  function applyMotionPreference() {
    stopFrame();
    if (reducedMotion.matches) {
      elapsed = duration;
      setState('finished');
      render(1);
    } else {
      elapsed = 0;
      setState('ready');
      render(0);
      if (visible) play();
    }
  }

  // A fixed hypothetical break illustrates latent matching, not an observed
  // stopping event. The smooth marginal weight continues across that position.
  diagram.classList.add('life-enhanced');
  applyMotionPreference();
  reducedMotion.addEventListener('change', applyMotionPreference);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopFrame(); else schedule();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      const entry = entries[0];
      // Separate entry and exit thresholds prevent flicker near the viewport edge.
      if (!entry.isIntersecting || entry.intersectionRatio <= .15) {
        visible = false;
        stopFrame();
      } else if (!visible && entry.intersectionRatio >= .35) {
        visible = true;
        play();
      }
    }, {threshold: [0, .15, .35]}).observe(diagram);
  } else {
    visible = true;
    elapsed = duration;
    setState('finished');
    render(1);
  }
})();
