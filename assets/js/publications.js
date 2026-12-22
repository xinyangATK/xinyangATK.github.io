(() => {
  const controls = document.querySelector('.publication-switch');
  const byTopic = document.getElementById('by-topic');
  const byYear = document.getElementById('by-year');
  const tabs = Array.from(byTopic.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  // Build both views from one chronology, keeping the original cards and IDs.
  const cards = new Map();
  const lists = new Map();
  const metadata = new Map();
  for (const panel of panels) {
    const list = panel.querySelector('ol');
    lists.set(list, []);
    for (const [key, month] of Object.entries(JSON.parse(panel.dataset.papers))) {
      metadata.set(key, { list, month, position: metadata.size });
    }
  }

  // Jekyll emits years newest first. Use the configured order for month ties.
  const keyOf = paper => paper.querySelector('.row > [id]').id;
  const undated = { month: 0, position: 0 };
  for (const list of byYear.querySelectorAll('ol.bibliography')) {
    const papers = Array.from(list.children).sort((a, b) => {
      const left = metadata.get(keyOf(a)) || undated;
      const right = metadata.get(keyOf(b)) || undated;
      return right.month - left.month || left.position - right.position;
    });
    lists.set(list, papers);
    for (const paper of papers) {
      const key = keyOf(paper);
      cards.set(key, paper);
      const topic = metadata.get(key);
      if (topic) lists.get(topic.list).push(paper);
    }
  }

  function showView(view) {
    for (const list of view.querySelectorAll('ol.bibliography')) {
      list.replaceChildren(...lists.get(list));
    }
    byTopic.hidden = view !== byTopic;
    byYear.hidden = view !== byYear;
    for (const button of controls.children) {
      button.setAttribute('aria-pressed', button.getAttribute('aria-controls') === view.id);
    }
  }

  function selectTopic(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTopic(index));
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      selectTopic(next);
      tabs[next].focus();
    });
  });
  for (const button of controls.children) {
    button.addEventListener('click', () => showView(document.getElementById(button.getAttribute('aria-controls'))));
  }

  // The browser may not resolve :target until the whole document is parsed.
  function openLinkedPaper() {
    const key = window.location.hash.slice(1);
    const paper = cards.get(key) || cards.get(key.replace(/%2B/gi, '+'));
    if (!paper) return;
    const index = panels.findIndex(panel => lists.get(panel.querySelector('ol')).includes(paper));
    if (index >= 0) selectTopic(index);
    const view = index < 0 ? byYear : byTopic;
    if (view.hidden) showView(view);
    paper.scrollIntoView({ block: 'start' });
  }

  const requestedTopic = new URLSearchParams(window.location.search).get('topic');
  // Preserve links shared under the original topic name.
  const topic = requestedTopic === 'trajectories' ? 'post-training' : requestedTopic;
  selectTopic(Math.max(0, tabs.findIndex(tab => tab.id === 'tab-' + topic)));
  showView(byTopic);
  controls.hidden = false;
  window.addEventListener('load', openLinkedPaper);
  window.addEventListener('hashchange', openLinkedPaper);

  // The site normally updates reading progress only when the viewport resizes.
  if ('ResizeObserver' in window && document.getElementById('progress')) {
    new ResizeObserver(() => {
      if (typeof initializeProgressElement === 'function') initializeProgressElement();
    }).observe(byTopic.parentElement);
  }
})();
