// 4 · The Vibes Room
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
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

// Meta Ads screenshots shown on the "Data says" side, one per card.
const ADS_IMGS = [1, 2, 3, 4].map((n) => "/images/results/meta-ads-" + n + ".webp");
const ADS_DIMS = [[864, 550], [848, 549], [859, 559], [849, 571]];

export default function VibesRoom({ v }) {
  return (
    <section id="m-vibes" data-room="vibes" className={`${v.c.vibes} vibes ${v.vibesCls}`} style={{ position: "relative" }}>
      <div className="bg collage" aria-hidden="true">
        <span className="chip-c" style={{ left: "4%", top: "12px", background: "#ffd6cc", transform: "rotate(-8deg)" }}>
          moodboard v7
        </span>
        {' '}
        <span className="chip-c" style={{ right: "4%", top: "16px", background: "#e6f5c2", transform: "rotate(6deg)" }}>
          2M followers!!
        </span>
      </div>
      <div className="bg grid" aria-hidden="true" />
      <div className="pad" style={{ position: "relative" }}>
        <h2 className="h2 rv" style={{ marginTop: "30px" }}>
          {"Your content is being made on "}
          <span className="marker">
            vibes
          </span>
          . Respectfully.
        </h2>
        <div className="switchwrap">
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
        <div className="cards">
          {v.cards.map((cd, cdIdx) => (
              <button key={cdIdx} className={cd.cls} onClick={cd.flip} aria-pressed={cd.pressed}>
                <span className="inner">
                  <span className="f">
                    <span className="tag">
                      <span>
                        Brands say
                      </span>
                      <VibeBrand i={cdIdx} />
                    </span>
                    <span className="q">
                      <span className="sc-interp">{cd.front}</span>
                    </span>
                    <span className="tapcue">
                      <span className="pulse" aria-hidden="true" />
                      Tap to see the data
                    </span>
                  </span>
                  {' '}
                  <span className="b">
                    <span className="tag">
                      <span>
                        Data says
                      </span>
                      <span className="back" aria-hidden="true">
                        ↻ Tap
                      </span>
                    </span>
                    <img className="bimg" src={ADS_IMGS[cdIdx]} alt="Meta Ads Manager campaign results" width={ADS_DIMS[cdIdx][0]} height={ADS_DIMS[cdIdx][1]} loading="lazy" decoding="async" />
                    {ADS_ROAS[cdIdx] && (
                      <span className="roas">
                        <span className="roas-top">
                          <span className="roas-v">{ADS_ROAS[cdIdx].value}</span>
                          <span className="roas-l">{ADS_ROAS[cdIdx].label}</span>
                        </span>
                        <span className="roas-s">{ADS_ROAS[cdIdx].sub}</span>
                      </span>
                    )}
                  </span>
                </span>
              </button>
          ))}
        </div>
        <p className="bridge rv">
          {"Most content studios make what looks good. We make what ₹45 Cr+ of ad data says sells, and then we make it look good. The order matters. "}
          <span className="note">
            (We've been told it's annoying how often we're right.)
          </span>
        </p>
        <div className="stkrow" aria-hidden="true">
          <span className="chip-r" style={{ background: "#fff1b0", transform: "rotate(-4deg)" }}>
            founder cameo
          </span>
          <span className="chip-r" style={{ background: "#dbe5ff", transform: "rotate(3deg)" }}>
            viral pls
          </span>
        </div>
      </div>
    </section>
  );
}
