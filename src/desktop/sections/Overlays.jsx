// global chrome
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
import { CALENDLY_URL } from '../../data.js';

// Calendly inline embed. embed_domain lets the page hear when a call is booked.
function calendlySrc() {
  const host = typeof location !== 'undefined' ? location.hostname : '';
  return CALENDLY_URL + (CALENDLY_URL.includes('?') ? '&' : '?') + 'embed_type=Inline&embed_domain=' + encodeURIComponent(host);
}

export default function Overlays({ v }) {
  return (
    <>
      <nav className="nav-house" aria-label="Rooms of the house">
        <svg className="rf" viewBox="0 0 150 30" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 29 L75 2 L148 29" fill="none" stroke="#F5F3EE" strokeWidth="2" />
        </svg>
        <div className="wins">
          {v.wins.map((w, wIdx) => (
              <a key={wIdx} className={w.cls} href={w.href} aria-label={w.label} title={w.name} />
          ))}
        </div>
        <p className="nm">
          <span className="sc-interp">{v.roomName}</span>
        </p>
      </nav>
      <div className={v.stickyCls}>
        <button className="btn" data-cur="Book?" onClick={v.bookSticky}>
          Book my free audit call →
        </button>
      </div>
      {v.toast && (
        <>
          <div className="toast" role="status">
            Your audience would've scrolled 7 seconds ago. Just saying.
          </div>
        </>
      )}
      <div id="hookcur" className="hookcur" aria-hidden="true" style={{ left: "274px", top: "29px", position: "fixed" }}>
        <svg className="hc" width="26" height="34" viewBox="0 0 26 34">
          <path d="M13 2v18a6 6 0 1 1-11-3.2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M2 16.8l-1 5 4.5-2.2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="13" cy="2.5" r="2" fill="#C6FF3D" />
        </svg>
        {' '}
        {v.curLabel && (
          <>
            <span className="hcl">
              <span className="sc-interp">{v.curLabel}</span>
            </span>
          </>
        )}
      </div>
      {v.booking && (
        <>
          <div className="modal">
            <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="hh-book-t">
              <button className="x" onClick={v.closeBooking} aria-label="Close booking">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
              <p className="eyebrow" style={{ color: "#255DC8" }}>
                Free creative audit
              </p>
              <h2 id="hh-book-t" style={{ fontSize: "44px", marginTop: "8px" }}>
                Book my free audit call
              </h2>
              <p style={{ marginTop: "10px", color: "#666D80" }}>
                Pick a slot. 30 minutes. Worst case, you leave with ₹45 crore's worth of free opinions.
              </p>
              <div className="cal-live">
                <iframe title="Book a strategy call with Apex Consulting" src={calendlySrc()} loading="lazy" />
              </div>
              <p className="cal-alt">
                {"Calendar not loading? "}
                <a href={CALENDLY_URL} target="_blank" rel="noopener">Open it in a new tab</a>
              </p>
            </div>
          </div>
        </>
      )}
      {' '}
      {v.reelOpen && (
        <>
          <div className="modal">
            <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="hh-reel-t" style={{ maxWidth: "520px" }}>
              <button className="x" onClick={v.closeReel} aria-label="Close player">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
              <h2 id="hh-reel-t" style={{ fontSize: "34px" }}>
                {"Reel "}<span className="sc-interp">{v.reelN}</span>{" · "}<span className="sc-interp">{v.reelCat}</span>
              </h2>
              <div className="player">
                <video className="rvideo" src={v.reelVideo} controls playsInline preload="none" />
                {v.reelBrand && (
                  <span>
                    <span className="sc-interp">{v.reelBrand}</span>{" · "}<span className="sc-interp">{v.reelFormat}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
