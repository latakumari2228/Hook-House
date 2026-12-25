// 4 · The Vibes Room
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
import { VIBE_BRANDS, ADS_ROAS } from '../../data';

// The client brand shown on each "What brands say" card (set in data.js).
function VibeBrand({ i }) {
  const b = VIBE_BRANDS[i];
  if (!b) return null;
  return (
    <span className="vbrand">
      {b.logo ? <img src={b.logo} alt={b.name} loading="lazy" decoding="async" /> : <span className="vbrand-name">{b.name}</span>}
    </span>
  );
}

// Meta Ads screenshots shown on the "What the data says" side, one per card.
const ADS_IMGS = [1, 2, 3, 4].map((n) => "/images/results/meta-ads-" + n + ".webp");
const ADS_DIMS = [[864, 550], [848, 549], [859, 559], [849, 571]];
function AdsImg({ i }) {
  return <img className="bimg" src={ADS_IMGS[i]} alt="Meta Ads Manager campaign results" width={ADS_DIMS[i][0]} height={ADS_DIMS[i][1]} loading="lazy" decoding="async" />;
}

// The ROAS for that card's screenshot, big in lime, with spend/revenue under it.
function Roas({ i }) {
  const r = ADS_ROAS[i];
  if (!r) return null;
  return (
    <div className="roas">
      <div className="roas-top">
        <span className="roas-v">{r.value}</span>
        <span className="roas-l">{r.label}</span>
      </div>
      <span className="roas-s">{r.sub}</span>
    </div>
  );
}

export default function VibesRoom({ v }) {
  return (
    <section id="room-vibes" data-room="vibes" className={`${v.c.vibes} vibes ${v.vibesCls}`}>
      <div className="bg collage" aria-hidden="true">
        <span className="chip-c" style={{ left: "4%", top: "8%", background: "#ffd6cc", transform: "rotate(-8deg)" }}>
          trend?
        </span>
        {' '}
        <span className="chip-c" style={{ right: "6%", top: "14%", background: "#e6f5c2", transform: "rotate(6deg)" }}>
          make it pop
        </span>
        {' '}
        <span className="chip-c" style={{ left: "46%", top: "5%", background: "#dbe5ff", transform: "rotate(-3deg)" }}>
          viral pls
        </span>
        {' '}
        <span className="chip-c" style={{ left: "8%", bottom: "3%", background: "#fff1b0", transform: "rotate(5deg)" }}>
          founder cameo
        </span>
        {' '}
        <span className="chip-c" style={{ right: "10%", bottom: "3%", background: "#ffd6cc", transform: "rotate(-6deg)" }}>
          2M followers!!
        </span>
      </div>
      <div className="bg grid" aria-hidden="true" />
      <div className="wrap" style={{ position: "relative" }}>
        <div className="vtop">
          <h2 className="h2 rv" style={{ maxWidth: "820px" }}>
            {"Your content is being made on "}
            <span className="marker">
              vibes
            </span>
            . Respectfully.
          </h2>
          <button className={v.switchCls} onClick={v.toggleVibes} aria-pressed={v.vibesPressed} aria-label="Switch between vibes and data">
            <span className={v.vibesLabCls}>
              VIBES
            </span>
            <span className="knobt" aria-hidden="true" />
            <span className={v.dataLabCls}>
              DATA
            </span>
          </button>
        </div>
        <div className="cards4">
          <div className={`${v.flipCls} rv`}>
            <div className="inner">
              <div className="f">
                <span className="tag">
                  What brands say
                </span>
                <VibeBrand i={0} />
                <p className="q">
                  "Let's jump on the trend."
                </p>
              </div>
              <div className="b">
                <span className="tag">
                  What the data says
                </span>
                <AdsImg i={0} />
                <Roas i={0} />
              </div>
            </div>
          </div>
          <div className={`${v.flipCls} rv d1`}>
            <div className="inner">
              <div className="f">
                <span className="tag">
                  What brands say
                </span>
                <VibeBrand i={1} />
                <p className="q">
                  "Our founder should be in the ad."
                </p>
              </div>
              <div className="b">
                <span className="tag">
                  What the data says
                </span>
                <AdsImg i={1} />
                <Roas i={1} />
              </div>
            </div>
          </div>
          <div className={`${v.flipCls} rv d2`}>
            <div className="inner">
              <div className="f">
                <span className="tag">
                  What brands say
                </span>
                <VibeBrand i={2} />
                <p className="q">
                  An influencer with 2M followers.
                </p>
              </div>
              <div className="b">
                <span className="tag">
                  What the data says
                </span>
                <AdsImg i={2} />
                <Roas i={2} />
              </div>
            </div>
          </div>
          <div className={`${v.flipCls} rv d3`}>
            <div className="inner">
              <div className="f">
                <span className="tag">
                  What brands say
                </span>
                <VibeBrand i={3} />
                <p className="q">
                  "Just make it go viral."
                </p>
              </div>
              <div className="b">
                <span className="tag">
                  What the data says
                </span>
                <AdsImg i={3} />
                <Roas i={3} />
              </div>
            </div>
          </div>
        </div>
        <p className="bridge rv">
          {"Most content studios make what looks good. We make what ₹45 Cr+ of ad data says sells, and then we make it look good. The order matters. "}
          <span className="note">
            (We've been told it's annoying how often we're right.)
          </span>
        </p>
      </div>
    </section>
  );
}
