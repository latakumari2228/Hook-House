// 1 · The Porch
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
export default function Porch({ v }) {
  return (
    <header id="room-porch" data-room="porch" className={v.porchCls}>
      <div className="bar">
        <a className="lockup" href="#room-frontdoor" aria-label="Hook House by Apex, back to top">
          <span className="hhw">
            Hook House
          </span>
          {' '}
          <span className="by">
            by Apex
          </span>
        </a>
        <nav className="navlinks" aria-label="Main">
          <a href="#room-screening">
            Work
          </a>
          {' '}
          <a href="#room-green">
            Creators
          </a>
          {' '}
          <a href="#room-blueprint">
            How it works
          </a>
          {' '}
          <button className="btn" data-cur="Book?" onClick={v.bookTop}>
            Book a call
          </button>
        </nav>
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
    </header>
  );
}
