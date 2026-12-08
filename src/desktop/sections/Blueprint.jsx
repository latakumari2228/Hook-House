// 8 · The Blueprint
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
export default function Blueprint({ v }) {
  return (
    <section id="room-blueprint" data-room="blueprint" className={`${v.c.blueprint} blue`}>
      <div className="wrap">
        <h2 className="h2 rv">
          {"4 steps. Step 1 is us "}
          <button className={v.redactCls} onClick={v.openRedact} aria-label="Reveal hidden words: being right">
            <span>
              being right
            </span>
            <span className="rbar" aria-hidden="true" />
          </button>
          {" about your ads, politely."}
        </h2>
        <div className="bpgrid">
          <div className="bpsticky">
            <div className={v.houseCls} aria-hidden="true">
              <svg className={`${v.floor4} roof`} viewBox="0 0 440 150" preserveAspectRatio="none" style={{ border: "0" }}>
                <path d="M10 148 L220 6 L430 148" fill="none" stroke="#F5F3EE" strokeWidth="3" />
                <text x="220" y="118" textAnchor="middle" fill="#F5F3EE" fontFamily="Manrope" fontSize="12" fontWeight="700" letterSpacing="3">
                  ROOF · LAUNCH + SCALE
                </text>
              </svg>
              <div className={`${v.floor3} rooms`}>
                <span className="win" />
                <span>
                  Rooms · Shoot
                </span>
                <span className="win" />
              </div>
              <div className={`${v.floor2} walls`}>
                <span>
                  Walls · Scripts
                </span>
              </div>
              <div className={`${v.floor1} found`} style={{ borderTop: "3px solid #F5F3EE" }}>
                <span>
                  Foundation · Audit
                </span>
              </div>
            </div>
          </div>
          <ol className="steps" style={{ listStyle: "none", margin: "0", paddingLeft: "0" }}>
            <li className={v.st1} data-step="1">
              <span className="n">
                01
              </span>
              <p className="floor">
                Foundation
              </p>
              <h3>
                Audit call (free)
              </h3>
              <p>
                We compare your ads against ₹45 Cr+ of ad data. You'll hear what's working, what isn't and what we'd quietly delete.
              </p>
            </li>
            <li className={v.st2} data-step="2">
              <span className="n">
                02
              </span>
              <p className="floor">
                Walls
              </p>
              <h3>
                Strategy + scripts
              </h3>
              <p>
                Hooks and angles that already have a track record. The experimenting already happened across ₹45 Cr+ of spend, so you just get the results.
              </p>
            </li>
            <li className={v.st3} data-step="3">
              <span className="n">
                03
              </span>
              <p className="floor">
                Rooms
              </p>
              <h3>
                Shoot + creators
              </h3>
              <p>
                We cast, brief and produce. You approve. Nobody chases anyone on WhatsApp at 11pm.
              </p>
            </li>
            <li className={v.st4} data-step="4">
              <span className="n">
                04
              </span>
              <p className="floor">
                Roof
              </p>
              <h3>
                Launch + scale
              </h3>
              <p>
                Apex's performance team runs the content, reads the data and we make more of what works. The data grows, and so does our ego.
              </p>
            </li>
          </ol>
        </div>
        <p className="kick rv">
          {"Most content agencies send the files and disappear. We stay to watch the numbers, "}
          <span className="note">
            mostly so we can say "told you".
          </span>
        </p>
      </div>
    </section>
  );
}
