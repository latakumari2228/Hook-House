// Smoother scrolling: background videos only load and play while they are on screen.
// Covers the two door peek videos, the creator reel, and the muted hero video.
// Videos the visitor turned the sound on for are left alone.
const SELECTOR = 'video.peekv, video.cs-reel, .vsl-inner video';

export default function smoothVideos() {
  if (!('IntersectionObserver' in window)) return;
  const seen = new WeakSet();

  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      v.dataset.onscreen = isIntersecting ? '1' : '0';
      if (isIntersecting) {
        if (v.preload === 'none') v.preload = 'auto';
        if (v.paused && v.muted) v.play().catch(() => {});
      } else if (!v.paused && v.muted) {
        v.pause();
      }
    });
  }, { rootMargin: '250px 0px' });

  const scan = () => {
    document.querySelectorAll(SELECTOR).forEach((v) => {
      if (seen.has(v)) return;
      seen.add(v);
      v.muted = true;
      io.observe(v);
    });
  };

  scan();
  let t;
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 150); })
    .observe(document.body, { childList: true, subtree: true });
}
