// 7 · The Green Room
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
import { CREATORS } from '../../data';

// Card details come from CREATORS in data.js. An empty value shows its [placeholder].
const cr0 = (i) => CREATORS[i] || {};
// Brands a creator worked with; the "Worked with" line only shows when there is at least one.
const brandsOf = (i) => (cr0(i).brands || []).filter(Boolean);
function T({ v, ph, cls = 'ph', style, bold }) {
  return v ? <span style={bold ? { ...style, fontWeight: 800, color: '#0E0E10' } : style}>{v}</span> : <span className={cls} style={style}>{ph}</span>;
}
const photoFill = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 35%', display: 'block' };

export default function GreenRoom({ v }) {
  return (
    <section id="room-green" data-room="green" className={`${v.c.green} green`}>
      <div className="wrap">
        <p className="eyebrow rv" style={{ marginBottom: "16px" }}>
          Influencer Marketing & PR
        </p>
        <h2 className="h2 rv">
          {"The faces. "}
          <span className="marker coral">
            Chosen by data
          </span>
          , approved by your customers.
        </h2>
        <p className="sub rv d1" style={{ marginTop: "18px" }}>
          Some you'll recognise. The rest your customers already trust, which matters more.
        </p>
        <div className="hand">
          {v.creators.map((cr, crIdx) => (
              <button key={crIdx} className={cr.cls} onClick={cr.flip} aria-pressed={cr.pressed} aria-label={`Creator card ${cr.n}: show stats`}>
                <span className="inner" style={{ display: "block" }}>
                  <span className="f">
                    <span className="photo" style={cr0(crIdx).photo ? { position: "relative", overflow: "hidden" } : undefined}>
                      {cr0(crIdx).photo ? <img src={cr0(crIdx).photo} alt={cr0(crIdx).name || `Creator ${crIdx + 1}`} loading="lazy" decoding="async" style={photoFill} /> : <span className="ph">[Photo]</span>}
                    </span>
                    {' '}
                    <span className="meta">
                      <T bold v={cr0(crIdx).name} ph="[Name / @handle]" />
                      <span>
                        <T v={cr0(crIdx).niche} ph="[Niche]" />
                        <br />
                        <T v={cr0(crIdx).followers} ph="[Followers]" />
                      </span>
                      {brandsOf(crIdx).length > 0 && (
                        <span>{"\"Worked with: " + brandsOf(crIdx).join(", ") + "\""}</span>
                      )}
                    </span>
                  </span>
                  {' '}
                  <span className="b">
                    <T bold v={cr0(crIdx).name} ph="[Name / @handle]" style={{ alignSelf: "flex-start" }} />
                    {' '}
                    <span className="stat">
                      <span className="row">
                        <span>
                          Trust
                        </span>
                        <T v={cr0(crIdx).trust} ph="[X]" />
                      </span>
                      <span className="track" />
                    </span>
                    {' '}
                    <span className="stat">
                      <span className="row">
                        <span>
                          Hook
                        </span>
                        <T v={cr0(crIdx).hook} ph="[X]" />
                      </span>
                      <span className="track" />
                    </span>
                    {' '}
                    <span className="stat">
                      <span className="row">
                        <span>
                          Conversion
                        </span>
                        <T v={cr0(crIdx).conversion} ph="[X]" />
                      </span>
                      <span className="track" />
                    </span>
                    {' '}
                    {brandsOf(crIdx).length > 0 && (
                      <span>{"Worked with: " + brandsOf(crIdx).join(", ")}</span>
                    )}
                  </span>
                </span>
              </button>
          ))}
        </div>
        <div className="collab rv">
          <div>
            <div className="split" data-cur="Drag">
              <div className="res cs-res">
                <img className="cs-dash" src="/images/results/wabi-sabi-oct-2026.webp" alt="Wabi Sabi Shopify dashboard for October 2026: total sales ₹3,59,00,038, up 166% on September" loading="lazy" decoding="async" />
                <p className="cs-badge">
                  <span>Wabi Sabi · Oct 2026</span>
                  <strong>₹3.59 Cr sales</strong>
                  <em>↑ 166% vs Sep</em>
                </p>
              </div>
              <div className="post cs-post" style={{ width: v.splitPct }}>
                <div className="cs-stage">
                  <img className="cs-blur" src="/images/reels/05-video-2889.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                  <video className="cs-reel" src="/videos/reels/05-video-2889.mp4" poster="/images/reels/05-video-2889.webp" muted loop playsInline preload="none" aria-label="Wabi Sabi creator reel" />
                  <span className="cs-tag">Creator's post</span>
                </div>
              </div>
            </div>
            <label htmlFor="hh-split">
              Drag between the creator's post and its results
            </label>
            {' '}
            <input id="hh-split" className="split-range" type="range" min="0" max="100" value={v.split} onInput={v.onSplit} onChange={v.onSplit} />
          </div>
          <div>
            <p className="eyebrow" style={{ color: "#FF5A36" }}>
              Collab showcase
            </p>
            <p style={{ fontSize: "20px", marginTop: "12px" }}>
              {"A Wabi Sabi creator post next to the brand's Shopify numbers for October 2026: "}
              <strong>₹3.59 Cr</strong>{" in sales (up 166% on September), "}
              <strong>9,281</strong>{" orders (up 152%) and a "}
              <strong>₹3,768</strong>{" average order value."}
            </p>
          </div>
        </div>
        <p className="line rv">
          We've never picked a creator because they were "trending". We pick them because the numbers say your buyer will believe them. It's less exciting and much more profitable.
        </p>
        <button className="mini" data-cur="Book?" onClick={v.bookMini}>
          Want a data-picked creator shortlist for your brand? It's free, and annoyingly accurate →
        </button>
      </div>
    </section>
  );
}
