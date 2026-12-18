// 3 · The Guest List
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
export default function GuestList({ v }) {
  return (
    <section id="room-guestlist" data-room="guestlist" className={`${v.c.guestlist} light guest`}>
      <div className="wrap">
        <p className="line rv">
          {"Some of the brands whose ad data made us this "}
          <span className="strike" tabIndex="0">
            <span className="orig">
              insufferable
            </span>
            <span className="humbler" aria-hidden="true">
              well-informed
            </span>
          </span>
          .
        </p>
      </div>
      <div className="logos" aria-label="Client logos">
        <div className="lrow">
          {v.logosA.map((l, lIdx) => (
              <div key={lIdx} className="logo">
                <img src={l.src} alt={l.name} loading="lazy" decoding="async" />
              </div>
          ))}
        </div>
        <div className="lrow rev">
          {v.logosA.map((l, lIdx) => (
              <div key={lIdx} className="logo">
                <img src={l.src} alt={l.name} loading="lazy" decoding="async" />
              </div>
          ))}
        </div>
      </div>
      <div className="wrap" style={{ marginTop: "22px", textAlign: "center" }} />
    </section>
  );
}
