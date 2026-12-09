const atlasMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const atlasActiveAnimations = new Map();
const atlasPhotoRequests = new WeakMap();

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

function revealAtlasPhoto(photo) {
  atlasActiveAnimations.get(photo)?.cancel();
  if (atlasMotionPreference.matches) return;

  const request = {};
  const source = photo.src;
  atlasPhotoRequests.set(photo, request);
  const reveal = () => {
    if (atlasPhotoRequests.get(photo) !== request || photo.src !== source) return;
    playAtlasMotion(photo, [
      { opacity: .46, clipPath: 'inset(0 0 7% 0)' },
      { opacity: 1, clipPath: 'inset(0)' }
    ], { duration: 540 });
  };
  if (typeof photo.decode === 'function') photo.decode().then(reveal, () => {});
  else reveal();
}

atlasMotionPreference.addEventListener('change', () => {
  if (atlasMotionPreference.matches) atlasActiveAnimations.forEach(animation => animation.cancel());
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
      revealAtlasElement(entry.target, { delay: Number(entry.target.dataset.motionEnter) });
    }
  }, { threshold: .12 });
  for (const element of document.querySelectorAll('[data-motion-enter]')) observer.observe(element);
}
