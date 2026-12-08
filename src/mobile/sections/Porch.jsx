// 1 · The Porch
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
export default function Porch({ v }) {
  return (
    <header id="m-porch" data-room="porch" className={v.porchCls}>
      <div className="bar">
        <a className="lockup" href="#m-frontdoor" aria-label="Hook House by Apex, back to top">
          <span className="hhw">
            Hook House
          </span>
          <span className="by">
            by Apex
          </span>
        </a>
        {' '}
        <button className="roompill" onClick={v.openRooms} aria-label={`You are in ${v.roomName}. Open the rooms of the house`}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "0 0 auto" }}>
            <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="none" stroke="#C6FF3D" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          {' '}
          <span className="nm">
            <span className="sc-interp">{v.roomName}</span>
          </span>
          {' '}
          <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "0 0 auto" }}>
            <path d="M6 9l6 6 6-6" fill="none" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {' '}
        <button className="btn" onClick={v.bookTop}>
          Book a call
        </button>
      </div>
      <div className="ticker" aria-label="Live ticker">
        <div className="track">
          <span className="item">
            <span className="dot" />
            <span className="live">
              Live:
            </span>
            {" ₹45 Cr+ of ad data quietly judging your creative"}
          </span>
          {' '}
          <span className="item">
            ·
          </span>
          <span className="item">
            Now shooting for a skincare brand (NDA, sorry)
          </span>
          {' '}
          <span className="item">
            ·
          </span>
          <span className="item">
            a snack brand that crunches on camera
          </span>
          {' '}
          <span className="item">
            ·
          </span>
          <span className="item">
            a founder who still wants to be in the ad
          </span>
          {' '}
          <span className="item">
            ·
          </span>
          <span className="item">
            One slot open for someone brave
          </span>
          {' '}
          <span className="item">
            ·
          </span>
          {' '}
          <span className="item" aria-hidden="true">
            <span className="dot" />
            <span className="live">
              Live:
            </span>
            {" ₹45 Cr+ of ad data quietly judging your creative"}
          </span>
          {' '}
          <span className="item" aria-hidden="true">
            ·
          </span>
          <span className="item" aria-hidden="true">
            Now shooting for a skincare brand (NDA, sorry)
          </span>
          {' '}
          <span className="item" aria-hidden="true">
            ·
          </span>
          <span className="item" aria-hidden="true">
            a snack brand that crunches on camera
          </span>
          {' '}
          <span className="item" aria-hidden="true">
            ·
          </span>
          <span className="item" aria-hidden="true">
            a founder who still wants to be in the ad
          </span>
          {' '}
          <span className="item" aria-hidden="true">
            ·
          </span>
          <span className="item" aria-hidden="true">
            One slot open for someone brave
          </span>
          {' '}
          <span className="item" aria-hidden="true">
            ·
          </span>
        </div>
      </div>
      <div className="housebar" aria-hidden="true">
        {v.wins.map((w, wIdx) => (
            <span key={wIdx} className={w.cls} />
        ))}
      </div>
    </header>
  );
}
