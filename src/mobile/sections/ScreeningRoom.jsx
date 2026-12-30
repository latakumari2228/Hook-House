// 6 · The Screening Room
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
import useReelQueue from '../../lib/useReelQueue.js';

export default function ScreeningRoom({ v }) {
  // reels play muted, one after another; clicking a reel still opens the full player
  const q = useReelQueue(v.reels, v.reelOpen);
  return (
    <section id="m-screening" data-room="screening" className={`${v.c.screening} dark`}>
      <div className="pad">
        <h2 className="h2 rv">
          {"Exhibit A: "}
          <span className="marker">
            the reels.
          </span>
        </h2>
        <p className="sub rv d1">
          They play one after another. Tap any reel to watch it with sound. Each one comes with a number, because we don't post anything we can't defend.
        </p>
      </div>
      <div className="chips" role="group" aria-label="Filter reels by category">
        {v.chips.map((ch, chIdx) => (
            <button key={chIdx} className={ch.cls} aria-pressed={ch.pressed} onClick={ch.pick}>
              <span className="sc-interp">{ch.label}</span>
            </button>
        ))}
      </div>
      <div className="rail" id="m-rail" ref={q.listRef} onScroll={v.onRail} aria-label="Reels, swipe sideways">
        {v.reels.map((r, rIdx) => (
            <button key={rIdx} className={`${r.cls}${q.cur === rIdx ? " playing" : ""}`} onClick={r.open} aria-label={`Play reel ${r.n}, full screen`}>
              <span className="poster">
                <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 4.5v15l13-7.5z" fill="#F5F3EE" opacity=".8" />
                </svg>
                <img className="rposter" src={r.poster} alt="" loading="lazy" decoding="async" />
                {r.video && <video className="rvid" src={r.video} poster={r.poster} aria-hidden="true" {...q.videoProps(rIdx)} />}
              </span>
              {' '}
              <span className="meter" aria-hidden="true">
                <span ref={q.barRef(rIdx)} />
              </span>
              {' '}
              <span className="cat">
                <span className="sc-interp">{r.cat}</span>
              </span>
              {' '}
              <span className="hooked" aria-hidden="true">
                Hooked ✓
              </span>
              {' '}
              <span className="ov">
                {r.brand && (
                  <span>
                    <span className="sc-interp">{r.brand}</span>{" · "}<span className="sc-interp">{r.format}</span>
                  </span>
                )}
                {r.hasMetric && (
                  <>
                    <span>
                      <span className="sc-interp">{r.metric}</span>
                    </span>
                  </>
                )}
              </span>
            </button>
        ))}
      </div>
      <div className="pager">
        <span className="dots" aria-hidden="true">
          {v.reelDots.map((d, dIdx) => (
              <span key={dIdx} className={d.cls} />
          ))}
        </span>
        {' '}
        <span className="count">
          <span className="sc-interp">{v.reelCount}</span>
        </span>
      </div>
      <div className="pad">
        <p className="under-wall rv">
          {"We'd call these our "}
          <button className={v.strikeReel} onClick={v.toggleStrikeReel} aria-label="best (tap to un-humble)">
            <span className="orig">
              best
            </span>
            <span className="humbler" aria-hidden="true">
              decent
            </span>
          </button>
          {" work, but the next batch keeps beating them. It's a problem we've learned to live with."}
        </p>
      </div>
    </section>
  );
}
