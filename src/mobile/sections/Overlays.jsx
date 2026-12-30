// Sticky bar, toast, menus and pop-ups
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
import { CALENDLY_URL } from '../../data.js';

// Calendly inline embed. embed_domain lets the page hear when a call is booked.
function calendlySrc() {
  const host = typeof location !== 'undefined' ? location.hostname : '';
  return CALENDLY_URL + (CALENDLY_URL.includes('?') ? '&' : '?') + 'embed_type=Inline&embed_domain=' + encodeURIComponent(host);
}

export default function Overlays({ v }) {
  return (
    <>
      <div className={v.stickyCls}>
        <button className="btn" onClick={v.bookSticky}>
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
      {' '}
      {v.roomsOpen && (
        <>
          <div className="sheetbg">
            <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="m-rooms-t">
              <div className="grab" aria-hidden="true" />
              <button className="x" onClick={v.closeRooms} aria-label="Close rooms">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
              <h2 id="m-rooms-t" style={{ fontSize: "30px" }}>
                Rooms of the house
              </h2>
              <ul className="roomlist">
                {v.roomLinks.map((rl, rlIdx) => (
                    <li key={rlIdx}>
                      <a className={rl.cls} href={rl.href} onClick={v.closeRooms}>
                        <span className="num">
                          <span className="sc-interp">{rl.num}</span>
                        </span>
                        <span>
                          <span className="sc-interp">{rl.name}</span>
                        </span>
                      </a>
                    </li>
                ))}
                <li>
                  <a href="/onboarding/" onClick={v.closeRooms}>
                    <span className="num">→</span>
                    <span>Client onboarding</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
      {' '}
      {v.booking && (
        <>
          <div className="sheetbg">
            <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="m-book-t">
              <div className="grab" aria-hidden="true" />
              <button className="x" onClick={v.closeBooking} aria-label="Close booking">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 5l14 14M19 5L5 19" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
              <p className="eyebrow" style={{ color: "#255DC8" }}>
                Free creative audit
              </p>
              <h2 id="m-book-t" style={{ fontSize: "34px", marginTop: "6px", paddingRight: "40px" }}>
                Book my free audit call
              </h2>
              <p style={{ marginTop: "8px", color: "#666D80", fontSize: "15px" }}>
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
          <div className="player" role="dialog" aria-modal="true" aria-label={`Reel ${v.reelN} player`}>
            <button className="x" onClick={v.closeReel} aria-label="Close player">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
            <div className="scr">
              <video className="rvideo" src={v.reelVideo} controls playsInline preload="none" />
            </div>
            <p style={{ fontWeight: "700" }}>
              {"Reel "}<span className="sc-interp">{v.reelN}</span>{" · "}<span className="sc-interp">{v.reelCat}</span>
            </p>
            {v.reelBrand && (
              <p>
                <span className="sc-interp">{v.reelBrand}</span>{" · "}<span className="sc-interp">{v.reelFormat}</span>
              </p>
            )}
          </div>
        </>
      )}
    </>
  );
}
