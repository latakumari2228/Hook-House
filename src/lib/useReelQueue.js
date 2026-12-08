// Plays the Screening Room reels one by one, muted, inside their cards.
// When a reel ends, the next one starts (it loops back to the first after the last).
// Only plays while the reels are on screen and the full-screen player is closed.
// On a sideways-scrolling row (phones), it scrolls to the playing reel, and if the
// visitor swipes to another reel, that one plays next.
import { useEffect, useRef, useState } from 'react';

export default function useReelQueue(reels, paused) {
  const listRef = useRef(null);   // the element that holds the reel cards
  const vids = useRef([]);        // one <video> per card
  const bars = useRef([]);        // one progress bar per card
  const [cur, setCur] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const auto = useRef(false);     // true while we scroll the row ourselves
  const key = reels.map((r) => r.n).join(',');

  // a new filter means a new list: start again from the first reel
  useEffect(() => { setCur(0); }, [key]);

  // only play while the reels are visible
  useEffect(() => {
    const el = listRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setOnScreen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // play the current reel, pause the others
  useEffect(() => {
    const calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === cur && onScreen && !paused && !calm) {
        v.muted = true;
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        v.pause();
        if (i !== cur) {
          try { v.currentTime = 0; } catch (e) { /* not loaded yet */ }
          if (bars.current[i]) bars.current[i].style.width = '';
        }
      }
    });
  }, [cur, onScreen, paused, key]);

  // on a sideways row, bring the playing reel into view (without moving the page up or down)
  useEffect(() => {
    const row = listRef.current;
    const card = vids.current[cur] && vids.current[cur].closest('.reel');
    if (!row || !card || !onScreen || row.scrollWidth <= row.clientWidth + 4) return;
    const left = card.offsetLeft - row.offsetLeft - (parseFloat(getComputedStyle(row).paddingLeft) || 0);
    if (Math.abs(row.scrollLeft - left) < 8) return;
    auto.current = true;
    row.scrollTo({ left, behavior: 'smooth' });
    const t = setTimeout(() => { auto.current = false; }, 700);
    return () => clearTimeout(t);
  }, [cur, onScreen]);

  // if the visitor swipes the row, play the reel they stopped on
  useEffect(() => {
    const row = listRef.current;
    if (!row) return undefined;
    let t;
    const onScroll = () => {
      if (auto.current) return;
      clearTimeout(t);
      t = setTimeout(() => {
        if (row.scrollWidth <= row.clientWidth + 4) return;
        const mid = row.getBoundingClientRect().left + row.clientWidth / 2;
        let best = -1; let dist = Infinity;
        vids.current.forEach((v, i) => {
          const c = v && v.closest('.reel');
          if (!c) return;
          const r = c.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - mid);
          if (d < dist) { dist = d; best = i; }
        });
        if (best >= 0) setCur(best);
      }, 160);
    };
    row.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); row.removeEventListener('scroll', onScroll); };
  }, [key]);

  const count = reels.length;
  // props for the <video> inside card i
  const videoProps = (i) => ({
    ref: (el) => { vids.current[i] = el; },
    muted: true,
    playsInline: true,
    loop: count === 1,
    preload: i === cur ? 'auto' : 'none',
    onEnded: () => setCur((c) => (count ? (c + 1) % count : 0)),
    onTimeUpdate: (e) => {
      const v = e.currentTarget; const bar = bars.current[i];
      if (bar && v.duration) bar.style.width = (v.currentTime / v.duration) * 100 + '%';
    },
  });
  const barRef = (i) => (el) => { bars.current[i] = el; };
  return { listRef, cur, videoProps, barRef };
}
