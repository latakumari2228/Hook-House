// 10 · The Rigged Table
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
export default function RiggedTable({ v }) {
  return (
    <section id="m-rigged" data-room="rigged" className={`${v.c.rigged} dark`}>
      <div className="pad">
        <h2 className="h2 rv">
          {"Us vs. the alternatives. "}
          <span className="note" style={{ fontSize: ".55em" }}>
            We tried to make it close.
          </span>
        </h2>
        <div className="seg" role="group" aria-label="Compare Hook House with">
          <button className={v.segF} aria-pressed={v.segFP} onClick={v.pickF}>
            vs Freelance creator
          </button>
          {' '}
          <button className={v.segA} aria-pressed={v.segAP} onClick={v.pickA}>
            vs Content agency
          </button>
        </div>
        <div className="cmpwrap">
          <span className="rigged" aria-hidden="true">
            RIGGED (but accurate)
          </span>
          <ul className="crit">
            {v.rows.map((row, rowIdx) => (
                <li key={rowIdx} className="crow">
                  <p className="ck">
                    <span className="sc-interp">{row.k}</span>
                  </p>
                  <dl>
                    <div>
                      <dt>
                        <span className="sc-interp">{v.rivalName}</span>
                      </dt>
                      <dd>
                        <span className="sc-interp">{row.rival}</span>
                      </dd>
                    </div>
                    <div className="hhc">
                      <dt>
                        Hook House
                      </dt>
                      <dd>
                        {row.wob && (
                          <>
                            <span className="wobble">
                              <span className="sc-interp">{row.hh}</span>
                            </span>
                          </>
                        )}
                        {row.plain && (
                          <>
                            <span className="sc-interp">{row.hh}</span>
                          </>
                        )}
                      </dd>
                    </div>
                  </dl>
                </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
