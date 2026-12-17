const atlasMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const atlasActiveAnimations = new Map();


function playAtlasMotion(element, frames, options) {
  atlasActiveAnimations.get(element)?.cancel();
  if (atlasMotionPreference.matches || typeof element.animate !== 'function') return;

  const animation = element.animate(frames, {
    fill: 'backwards',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    ...options
  });
  atlasActiveAnimations.set(element, animation);

  const clear = () => {
    if (atlasActiveAnimations.get(element) === animation) atlasActiveAnimations.delete(element);
  };
  animation.addEventListener('finish', clear, { once: true });
  animation.addEventListener('cancel', clear, { once: true });
}

function revealAtlasElement(element, { delay = 0, duration = 560, offset = 19, opacity = .25 } = {}) {
  playAtlasMotion(element, [
    { opacity, transform: `translateY(${offset}px)` },
    { opacity: 1, transform: 'translateY(0)' }
  ], { duration, delay });
}

// Keep the outgoing photo on top until the incoming file has decoded.
// Each change owns one temporary layer, even during rapid keyboard navigation.
function changePhoto(photo, update) {
  const parent = photo.parentElement;
  const previous = parent.querySelector('.dissolve');
  const bounds = photo.getBoundingClientRect();
  const visible = bounds.height && bounds.bottom > 0 && bounds.top < innerHeight;
  const canDissolve = visible && !atlasMotionPreference.matches && photo.animate;
  let layer;
  if (canDissolve && photo.complete && photo.naturalWidth) {
    layer = new Image();
    layer.src = photo.currentSrc;
    layer.alt = '';
    layer.className = 'dissolve';
    layer.style.objectPosition = getComputedStyle(photo).objectPosition;
    layer.style.transform = getComputedStyle(photo).transform;
    photo.after(layer);
  }
  previous?.remove();
  update();
  if (!layer) return;
  const remove = () => layer.remove();
  photo.decode().then(() => {
    if (!layer.isConnected || atlasMotionPreference.matches) return remove();
    const animation = layer.animate([{opacity:1},{opacity:0}], {
      duration: 720, easing: 'cubic-bezier(.33,0,.2,1)', fill:'forwards'
    });
    animation.finished.then(remove,remove);
  },remove);
}

atlasMotionPreference.addEventListener('change', () => {
  if (atlasMotionPreference.matches) {
    atlasActiveAnimations.forEach(animation => animation.cancel());
    document.querySelectorAll('.dissolve').forEach(layer => layer.remove());
  }
});

for (const element of document.querySelectorAll('[data-motion-intro]')) {
  revealAtlasElement(element, { delay: Number(element.dataset.motionIntro), duration: 660, offset: 16 });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (entry.boundingClientRect.top < 55) continue;
      const target = entry.target;
      if (target.matches('.section-heading, .story-copy')) {
        const parts = target.querySelectorAll('p, h2, h3');
        parts.forEach((part, i) => revealAtlasElement(part, {
          delay: i*85, duration: 840, offset: 25, opacity:.15
        }));
      } else {
        revealAtlasElement(target, { delay: Number(target.dataset.motionEnter) });
      }
    }
  }, { threshold: .12 });
  for (const element of document.querySelectorAll('[data-motion-enter]')) observer.observe(element);
}

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
function setMenu(open) {
  mobileMenu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
}
menuButton.onclick = () => setMenu(mobileMenu.hidden);
// Close the compact menu when the desktop navigation takes over.
window.matchMedia('(max-width: 800px)').addEventListener('change', event => {
  if (!event.matches && !mobileMenu.hidden) setMenu(false);
});
document.addEventListener('click', event => {
  if (!mobileMenu.hidden && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileMenu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
