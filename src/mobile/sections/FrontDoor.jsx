// 2 · The Front Door
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
import { useEffect, useRef, useState } from 'react';

// The 90-second VSL video (desktop and phone use the same file).
// It starts playing by itself, muted (browsers only allow autoplay without sound),
// loops, and has a "Tap for sound" button. The file is public/videos/reels/Apex_main.mp4.
const VSL_VIDEO = '/videos/reels/Apex_video.mp4';
const videoFill = { position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, objectFit: 'cover', background: '#000' };
const soundBtn = { position: 'absolute', right: 14, bottom: 14, zIndex: 2, border: 0, borderRadius: 999, padding: '9px 16px', background: '#C6FF3D', color: '#0E0E10', fontFamily: "'Manrope', sans-serif", fontWeight: 800, fontSize: 14, cursor: 'pointer', boxShadow: '0 6px 18px rgba(0,0,0,.35)' };

export default function FrontDoor({ v }) {
  const vslRef = useRef(null);
  const [muted, setMuted] = useState(true);
  // Phones (iPhone especially) only autoplay a video that is muted before it starts.
  useEffect(() => {
    const el = vslRef.current;
    if (!el) return;
    el.defaultMuted = true; el.muted = true;
    const p = el.play();
    if (p && p.catch) p.catch(() => {});
  }, []);
  const turnSoundOn = () => {
    const el = vslRef.current;
    if (!el) return;
    el.muted = false; el.currentTime = 0; el.play();
    setMuted(false);
    v.playVsl();
  };

  return (
    <section id="m-frontdoor" data-room="frontdoor" className={`${v.c.frontdoor} dark front`}>
      <div className="pad">
        <div className="timer" role="status">
          <span className="t">
            <span className="sc-interp">{v.timerText}</span>
          </span>
          <span>
            That's how long anyone gives an ad. Let's see if we pass.
          </span>
        </div>
        <div className="stk-wrap">
          <span className="stk stk-trend" aria-hidden="true">
            trend?
          </span>
          <p className="eyebrow rv">
            UGC + Influencer Marketing · Powered by ₹45 Cr+ of Apex ad data
          </p>
        </div>
        <div className="stk-wrap">
          <span className="stk stk-pop" aria-hidden="true">
            make it pop
          </span>
          {' '}
          {v.vA && (
            <>
              <h1 className="hero-h">
                <span className="slam s1">
                  We're not saying
                </span>
                {' '}
                <span className="slam s2">
                  we make the best
                </span>
                {' '}
                <span className="slam s3">
                  <span className="hookword">
                    ads
                  </span>
                  .
                </span>
                {' '}
                <span className="slam s4">
                  <span className="marker">
                    The data is.
                  </span>
                </span>
              </h1>
            </>
          )}
          {' '}
          {v.vB && (
            <>
              <h1 className="hero-h">
                <span className="slam s1">
                  Other studios
                </span>
                {' '}
                <span className="slam s2">
                  guess what works.
                </span>
                {' '}
                <span className="slam s3">
                  We have
                </span>
                {' '}
                <span className="slam s4">
                  <span className="marker">
                    {"₹45 crore of "}
                    <span className="hookword">
                      receipts
                    </span>
                    .
                  </span>
                </span>
              </h1>
            </>
          )}
          {' '}
          {v.vC && (
            <>
              <h1 className="hero-h">
                <span className="slam s1">
                  Humbly,
                </span>
                {' '}
                <span className="slam s2">
                  {"we're "}
                  <span className="marker">
                    better at this
                  </span>
                </span>
                {' '}
                <span className="slam s3">
                  than you'd
                </span>
                {' '}
                <span className="slam s4">
                  <span className="hookword">
                    like
                  </span>
                  .
                </span>
              </h1>
            </>
          )}
        </div>
        <p className="sub rv d2">
          Apex has spent ₹45 Cr+ on ads in the last 7 years, across 8+ brands. So we don't brainstorm what might work. We look up what already worked, and then put a better face on it.
        </p>
        <p className="vsl-label rv d3">
          90 seconds. We'd call it the best VSL you'll watch today, but we're humble. ▶
        </p>
        <div id="m-vsl" className="vsl-frame">
          <div className="vsl-inner">
            <video
              ref={vslRef}
              src={VSL_VIDEO}
              poster="/images/vsl-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              controls={!muted}
              style={videoFill}
            />
            {muted && (
              <button type="button" style={soundBtn} onClick={turnSoundOn} aria-label="Play the video with sound">
                🔊 Tap for sound
              </button>
            )}
          </div>
          <div className="door-half l" aria-hidden="true">
            <span className="panel" />
            <span className="knob" />
          </div>
          <div className="door-half r" aria-hidden="true">
            <span className="panel" />
            <span className="knob" />
          </div>
        </div>
        <div className="cta-under">
          <button className="btn full nudge" onClick={v.bookVsl}>
            {"Book my free audit call "}
            <span className="arr">
              →
            </span>
          </button>
          <p className="under">
            Pick a slot. 30 minutes. Worst case, you leave with ₹45 crore's worth of free opinions.
          </p>
          <a className="linkbtn" href="#m-screening">
            Not ready? See the reels first (skeptic mode) ↓
          </a>
        </div>
      </div>
    </section>
  );
}
