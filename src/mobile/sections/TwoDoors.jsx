// 5 · Two Doors
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
export default function TwoDoors({ v }) {
  return (
    <section id="m-doors" data-room="doors" className={`${v.c.doors} mist`}>
      <div className="pad">
        <h2 className="h2 rv">
          {"Two services. "}
          <span className="marker">
            One unfair advantage.
          </span>
        </h2>
        <p className="sub rv d1">
          Every script, hook and creator pick starts with Apex's ad data. Basically, we've already seen the answers to the test.
        </p>
        <div className="doorstack">
          <article className={`${v.doorUgcCls} ugc`}>
            <div className="reveal" id="m-door-ugc">
              <div className="reveal-in">
                <div className="inside">
                  <div className="peek" aria-hidden="true">
                    <video className="peekv" src="/videos/reels/06-video-44569.mp4" poster="/images/reels/06-video-44569.jpg" muted loop playsInline autoPlay preload="metadata" />
                  </div>
                  <div className="body">
                    <span className="kicker">
                      Card A · UGC
                    </span>
                    <h3>
                      UGC Content Creation
                    </h3>
                    <p className="lead">
                      Content that already knows how it'll perform.
                    </p>
                    <p className="txt">
                      Hooks taken from what actually won across ₹45 Cr+ of spend. Creators who look like your buyers. Edits built for the first 3 seconds, which decide everything.
                    </p>
                    <ul>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          Hooks chosen from what's actually won across 8+ brands, not from a Pinterest board
                        </span>
                      </li>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          3–5 hook variations per video. We usually know which one will win, but we test anyway, to be polite
                        </span>
                      </li>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          Unboxings, testimonials, problem/solution, "POV" and founder-style formats
                        </span>
                      </li>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          Raw files included. We're confident enough to hand you everything
                        </span>
                      </li>
                    </ul>
                    <a className="btn full" href="#m-screening">
                      Show me the UGC ↓
                    </a>
                    {' '}
                    <button className="shut" onClick={v.toggleUgc} aria-controls="m-door-ugc">
                      Close the door ↺
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <button className="doorface" onClick={v.toggleUgc} aria-expanded={v.ugcExp} aria-controls="m-door-ugc">
              <span className="panel p1" aria-hidden="true" />
              <span className="panel p2" aria-hidden="true" />
              {' '}
              <span className="kicker">
                Card A · UGC
              </span>
              {' '}
              <span className="dt">
                UGC Content Creation
              </span>
              {' '}
              <span className="dl">
                Content that already knows how it'll perform.
              </span>
              {' '}
              <span className="tapcue">
                <span className="pulse" aria-hidden="true" />
                Tap to open the door
              </span>
              {' '}
              <span className="kn" aria-hidden="true" />
            </button>
          </article>
          <article className={`${v.doorInfCls} inf`}>
            <div className="reveal" id="m-door-inf">
              <div className="reveal-in">
                <div className="inside">
                  <div className="peek" aria-hidden="true">
                    <video className="peekv" src="/videos/reels/09-video-93978.mp4" poster="/images/reels/09-video-93978.jpg" muted loop playsInline autoPlay preload="metadata" />
                  </div>
                  <div className="body">
                    <span className="kicker" style={{ color: "#FF5A36" }}>
                      Card B · Influencer
                    </span>
                    <h3>
                      Influencer Marketing & PR
                    </h3>
                    <p className="lead">
                      We pick creators like media buyers, not fans.
                    </p>
                    <p className="txt">
                      Follower count is a vanity metric, and we're far too humble for vanity. We pick creators by the numbers that turn into sales, then handle everything from the first DM to the final post.
                    </p>
                    <ul>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#FF5A36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          Vetting based on real engagement and past conversion data, not bought followers
                        </span>
                      </li>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#FF5A36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          Barter, paid and affiliate deals, negotiated for you (politely, and very well)
                        </span>
                      </li>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#FF5A36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          Briefs, shoots, approvals and posting handled end to end
                        </span>
                      </li>
                      <li>
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12l5 5L20 6" fill="none" stroke="#FF5A36" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>
                          Whitelisted content that goes straight into Apex-run ads
                        </span>
                      </li>
                    </ul>
                    <a className="btn full" href="#m-green">
                      Meet the faces ↓
                    </a>
                    {' '}
                    <button className="shut" onClick={v.toggleInf} aria-controls="m-door-inf">
                      Close the door ↺
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <button className="doorface" onClick={v.toggleInf} aria-expanded={v.infExp} aria-controls="m-door-inf">
              <span className="panel p1" aria-hidden="true" />
              <span className="panel p2" aria-hidden="true" />
              {' '}
              <span className="kicker" style={{ color: "#FF5A36" }}>
                Card B · Influencer
              </span>
              {' '}
              <span className="dt">
                Influencer Marketing & PR
              </span>
              {' '}
              <span className="dl">
                We pick creators like media buyers, not fans.
              </span>
              {' '}
              <span className="tapcue">
                <span className="pulse" aria-hidden="true" />
                Tap to open the door
              </span>
              {' '}
              <span className="kn" aria-hidden="true" />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
