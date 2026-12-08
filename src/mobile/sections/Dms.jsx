import { Fragment } from 'react';

// 11 · THE DMs
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
export default function Dms({ v }) {
  return (
    <section id="m-dms" data-room="dms" className={`${v.c.dms} light`} style={{ paddingBottom: "40px" }}>
      <div className="pad">
        <h2 className="h2 rv">
          {"Questions you were going to ask. "}
          <span className="note" style={{ fontSize: ".55em" }}>
            (We have data on that too.)
          </span>
        </h2>
      </div>
      <div className="chat rv d1">
        <div className="top">
          <span className="av" aria-hidden="true">
            HH
          </span>
          <div>
            <p style={{ fontWeight: "800" }}>
              Hook House
            </p>
            <p style={{ fontSize: "12px", color: "#666D80" }}>
              Tap a question
            </p>
          </div>
        </div>
        <div className="thread" aria-live="polite">
          {v.faqs.map((f, fIdx) => (
            <Fragment key={fIdx}>
              <button className="qb" onClick={f.ask} aria-expanded={f.exp}>
                <span className="sc-interp">{f.q}</span>
              </button>
              {f.typing && (
                <>
                  <div className="typing">
                    <span className="tdots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>
                      Hook House is typing…
                    </span>
                  </div>
                </>
              )}
              {f.done && (
                <>
                  <div className="ab type">
                    <span className="sc-interp">{f.a}</span>
                    {f.ph && (
                      <>
                        <span className="ph">
                          <span className="sc-interp">{f.phText}</span>
                        </span>
                        <span className="sc-interp">{f.tail}</span>
                      </>
                    )}
                  </div>
                </>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
