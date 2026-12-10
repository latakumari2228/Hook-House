// Plays the muted looping peek videos (the two doors) and the reel in the pop-up player.
// Browsers only autoplay muted videos, so the muted flag is set here before play().
export default function startVideos() {
  document.querySelectorAll('video.peekv').forEach((v) => {
    if (!v.muted) v.muted = true;
    if (v.paused && !v.dataset.tried && v.dataset.onscreen !== '0') {
      v.dataset.tried = '1';
      v.play().catch(() => {});
    }
  });
  document.querySelectorAll('video.rvideo').forEach((v) => {
    if (v.getAttribute('src') && !v.dataset.tried) {
      v.dataset.tried = '1';
      v.play().catch(() => {});
    }
  });
}
