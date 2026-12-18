// 7 · The Green Room
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
import { CREATORS } from '../../data';

const ADS_RESULTS = [
  { src: "/images/results/meta-ads-1.webp", cap: "₹5.15L spent · ₹26.2L revenue · 5.09 ROAS", alt: "Meta Ads Manager campaign results: ₹5,15,315 spent, ₹26,20,667 purchase conversion value, 5.09 average purchase ROAS" },
  { src: "/images/results/meta-ads-2.webp", cap: "₹8.42L spent · 4.19 avg ROAS", alt: "Meta Ads Manager campaign results: ₹8,41,925 spent across catalogue and prospecting campaigns, 4.19 average purchase ROAS" },
  { src: "/images/results/meta-ads-3.webp", cap: "₹15.9L spent · ₹67.6L revenue · 4.25 ROAS", alt: "Meta Ads Manager campaign results: ₹15,90,531 spent, ₹67,61,228 purchase conversion value, 4.25 average purchase ROAS" },
  { src: "/images/results/meta-ads-4.webp", cap: "₹5.92L spent · 7.01 avg ROAS", alt: "Meta Ads Manager campaign results: ₹5,92,236 spent across prospecting and retargeting campaigns, 7.01 average purchase ROAS" },
];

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
    <section id="m-green" data-room="green" className={`${v.c.green} green`}>
      <div className="pad">
        <p className="eyebrow rv" style={{ marginBottom: "12px" }}>
          Influencer Marketing & PR
        </p>
        <h2 className="h2 rv">
          {"The faces. "}
          <span className="marker coral">
            Chosen by data
          </span>
          , approved by your customers.
        </h2>
        <p className="sub rv d1">
          Some you'll recognise. The rest your customers already trust, which matters more.
        </p>
      </div>
      <div className="deck" onScroll={v.onDeck} aria-label="Creator cards, swipe sideways">
        {v.creators.map((cr, crIdx) => (
            <button key={crIdx} className={cr.cls} onClick={cr.flip} aria-pressed={cr.pressed} aria-label={`Creator card ${cr.n}: flip for stats`}>
              <span className="inner">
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
                  {' '}
                  <span className="fliphint" aria-hidden="true">
                    Tap ↻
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
      <div className="pager" style={{ paddingTop: "0" }}>
        <span className="dots" aria-hidden="true">
          {v.deckDots.map((d, dIdx) => (
              <span key={dIdx} className={d.cls} />
          ))}
        </span>
        <span className="swipe" style={{ color: "#FF5A36" }}>
          swipe the deck →
        </span>
      </div>
      <div className="pad" style={{ marginTop: "24px" }}>
        <p className="eyebrow" style={{ color: "#FF5A36" }}>
          Collab showcase
        </p>
        <p style={{ fontSize: "16px", marginTop: "8px" }}>
          {"A Wabi Sabi creator post next to the brand's Shopify numbers for October 2026: "}
          <strong>₹3.59 Cr</strong>{" in sales (up 166% on September), "}
          <strong>9,281</strong>{" orders (up 152%) and a "}
          <strong>₹3,768</strong>{" average order value."}
        </p>
        <div className="split">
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
        <label htmlFor="m-split" style={{ display: "block", marginTop: "10px", fontWeight: "700", fontSize: "14px" }}>
          Drag between the creator's post and its results
        </label>
        {' '}
        <input id="m-split" className="split-range" type="range" min="0" max="100" value={v.split} onInput={v.onSplit} onChange={v.onSplit} />
        <div className="ads-res rv">
          <p className="eyebrow" style={{ color: "#FF5A36" }}>
            Meta Ads results
          </p>
          <div className="ads-res-grid">
            {ADS_RESULTS.map((r) => (
              <a key={r.src} className="ads-res-card" href={r.src} target="_blank" rel="noopener noreferrer" aria-label={"Open full size: " + r.cap}>
                <img src={r.src} alt={r.alt} width="1080" height="832" loading="lazy" decoding="async" />
                <p className="ads-res-badge">{r.cap}</p>
              </a>
            ))}
          </div>
        </div>
        <p className="line rv">
          We've never picked a creator because they were "trending". We pick them because the numbers say your buyer will believe them. It's less exciting and much more profitable.
        </p>
        <button className="mini" onClick={v.bookMini}>
          Want a data-picked creator shortlist for your brand? It's free, and annoyingly accurate →
        </button>
      </div>
    </section>
  );
}
