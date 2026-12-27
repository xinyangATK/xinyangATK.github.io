(() => {
  const viewer = document.querySelector('.paper-viewer');
  if (!viewer || !viewer.showModal) return; // The links still open the original images.

  const title = viewer.querySelector('#paper-viewer-title');
  const viewport = viewer.querySelector('.paper-viewport');
  const image = viewport.querySelector('img');
  const zoom = viewer.querySelector('.paper-zoom');
  let drag = null;
  let didPan = false;

  for (const link of document.querySelectorAll('.publications a.preview')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.querySelector('img').alt;
      image.src = link.href;
      viewer.showModal();
    });
  }

  function fit() {
    drag = null;
    didPan = false;
    viewer.classList.remove('is-zoomed');
    image.style.width = '';
    zoom.setAttribute('aria-label', 'Zoom in');
  }

  function toggleZoom(x, y) {
    if (viewer.classList.contains('is-zoomed')) return fit();
    if (!image.naturalWidth) return;
    const width = image.clientWidth;
    viewer.classList.add('is-zoomed');
    image.style.width = Math.max(width * 2, image.naturalWidth) + 'px';
    zoom.setAttribute('aria-label', 'Zoom out');

    // Center the tapped detail, including on wide figures in portrait mode.
    viewport.scrollLeft = image.clientWidth * x - viewport.clientWidth / 2;
    viewport.scrollTop = image.clientHeight * y - viewport.clientHeight / 2;
  }

  // Leave touch scrolling to the browser. Capture mouse drags past the image edge.
  image.addEventListener('pointerdown', event => {
    didPan = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || !viewer.classList.contains('is-zoomed')) return;
    image.setPointerCapture(event.pointerId);
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: viewport.scrollLeft, top: viewport.scrollTop
    };
  });
  image.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!didPan && Math.hypot(dx, dy) < 4) return;
    didPan = true;
    viewport.scrollLeft = drag.left - dx;
    viewport.scrollTop = drag.top - dy;
  });
  image.addEventListener('lostpointercapture', () => { drag = null; });

  zoom.addEventListener('click', () => toggleZoom(.5, .5));
  image.addEventListener('click', event => {
    // A completed drag also generates a click. Keep the magnification in that case.
    if (didPan) return;
    toggleZoom(event.offsetX / image.clientWidth, event.offsetY / image.clientHeight);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', fit);
})();
