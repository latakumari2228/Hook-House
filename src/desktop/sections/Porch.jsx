// 1 · The Porch
import { Fragment } from 'react';
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
const TICKER = [
  'Now shooting for a skincare brand (NDA, sorry)',
  'a snack brand that crunches on camera',
  'a founder who still wants to be in the ad',
  'One slot open for someone brave',
];

function TickerItems({ hidden }) {
  const h = hidden ? { 'aria-hidden': 'true' } : {};
  return (
    <>
      <span className="item" {...h}><span className="dot" /><span className="live">Live:</span>{' ₹45 Cr+ of ad data quietly judging your creative'}</span>{' '}
      <span className="item" {...h}>·</span>
      {TICKER.map((t) => (
        <Fragment key={t}><span className="item" {...h}>{t}</span>{' '}<span className="item" {...h}>·</span></Fragment>
      ))}
      {' '}
    </>
  );
}

export default function Porch({ v }) {
  return (
    <header id="room-porch" data-room="porch" className={v.porchCls}>
      <div className="bar">
        <a className="lockup" href="#room-frontdoor" aria-label="Hook House by Apex, back to top">
          <span className="hhw">Hook House</span>{' '}<span className="by">by Apex</span>
        </a>
        <nav className="navlinks" aria-label="Main">
          <a href="#room-screening">Work</a>{' '}
          <a href="#room-green">Creators</a>{' '}
          <a href="#room-blueprint">How it works</a>{' '}
          <a href="/onboarding/">Onboarding</a>{' '}
          <button className="btn" data-cur="Book?" onClick={v.bookTop}>Book a call</button>
        </nav>
      </div>
      <div className="ticker" aria-label="Live ticker">
        <div className="track">
          <TickerItems />
          <TickerItems hidden />
        </div>
      </div>
    </header>
  );
}