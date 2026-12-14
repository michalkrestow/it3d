// Interactive screenshot slideshows
for (const show of document.querySelectorAll('.show')) {
  const figures = [...show.querySelectorAll('figure')];
  const tabs = [...show.querySelectorAll('.steps button')];
  const counter = show.querySelector('.counter');
  let at = 0;

  const go = (n) => {
    at = (n + figures.length) % figures.length;
    figures.forEach((f, i) => { f.hidden = i !== at; });
    tabs.forEach((t, i) => {
      if (i === at) t.setAttribute('aria-current', 'step');
      else t.removeAttribute('aria-current');
    });
    if (counter) counter.textContent = `${at + 1} / ${figures.length}`;
  };

  tabs.forEach((t, i) => { t.onclick = () => go(i); });
  for (const b of show.querySelectorAll('[data-d]')) {
    b.onclick = () => go(at + Number(b.dataset.d));
  }
  go(0);
}

// Click-to-zoom lightbox for all screenshots
(() => {
  const frames = document.querySelectorAll('.shot-frame');
  if (!frames.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close preview">Close (Esc)</button>
    <img alt="">
    <div class="lightbox-caption"></div>
  `;
  document.body.appendChild(box);

  const lbImg = box.querySelector('img');
  const lbCap = box.querySelector('.lightbox-caption');
  const closeBtn = box.querySelector('.lightbox-close');

  const close = () => {
    box.hidden = true;
    document.body.style.overflow = '';
  };

  closeBtn.onclick = close;
  box.onclick = (e) => { if (e.target === box) close(); };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !box.hidden) close();
  });

  for (const frame of frames) {
    frame.addEventListener('click', (e) => {
      e.preventDefault();
      const img = frame.querySelector('img');
      if (!img) return;
      const fig = frame.closest('figure');
      const cap = fig ? fig.querySelector('figcaption') : null;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent.trim() : img.alt;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  }
})();

// Active Table of Contents highlight on documentation pages
(() => {
  const tocLinks = [...document.querySelectorAll('.toc a[href^="#"]')];
  if (!tocLinks.length) return;

  const targets = tocLinks
    .map((a) => ({ link: a, el: document.querySelector(a.getAttribute('href')) }))
    .filter((x) => x.el);

  const update = () => {
    let active = targets[0];
    for (const item of targets) {
      if (item.el.getBoundingClientRect().top <= 120) active = item;
    }
    for (const item of targets) {
      item.link.classList.toggle('active', item === active);
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
})();
