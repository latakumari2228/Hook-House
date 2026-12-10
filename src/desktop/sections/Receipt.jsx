// 9 · The Receipt
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
export default function Receipt({ v }) {
  return (
    <section id="room-receipt" data-room="receipt" className={`${v.c.receipt} light`}>
      <div className="wrap">
        <h2 className="h2 rv">
          {"We don't like to brag. So here are "}
          <span className="marker">
            some numbers
          </span>
          {" instead."}
        </h2>
        <div className="rgrid">
          <div className="receipt" role="group" aria-label="Proof receipt">
            <div className="paper">
              <div className="hd">
                <b>
                  HOOK HOUSE
                </b>
                <br />
                by Apex · Proof of purchase
                <br />
                ---------------------------
              </div>
              <div className="rl">
                <span className="k">
                  Spent on ads in 7 years
                </span>
                <span className="v">
                  <span className="amt" style={{ whiteSpace: "nowrap" }}>₹<span className="sc-interp">{v.n75}</span>{" Cr+"}</span>
                  {v.stamped && (
                    <>
                      <span className="stamp thunk">
                        Verified
                      </span>
                    </>
                  )}
                </span>
              </div>
              <div className="rl">
                <span className="k">
                  Brands' ad data behind every script
                </span>
                <span className="v">
                  8+
                </span>
              </div>
              <div className="rl">
                <span className="k">
                  Revenue generated for clients
                </span>
                <span className="v">
                  ₹127 Cr+
                </span>
              </div>
              <div className="rl">
                <span className="k">
                  Client retention
                </span>
                <span className="v">
                  87.5%
                </span>
              </div>
              <div className="rl">
                <span className="k">
                  UGC videos produced
                </span>
                <span className="v">
                  1,800+
                </span>
              </div>
              <div className="rl">
                <span className="k">
                  Vetted creators in the network
                </span>
                <span className="v">
                  90+
                </span>
              </div>
              <div className="total">
                <span>
                  TOTAL:
                </span>
                <span>
                  Told you so.
                </span>
              </div>
              <p style={{ textAlign: "center", marginTop: "22px", fontSize: "13px" }}>
                *** THANK YOU FOR SCROLLING ***
              </p>
            </div>
          </div>
        </div>
        <p className="shark rv">
          {"Trusted by brands you've seen on Shark Tank India. We don't bring it up much. "}
          <span className="note">
            (We just did.)
          </span>
        </p>
      </div>
    </section>
  );
}
