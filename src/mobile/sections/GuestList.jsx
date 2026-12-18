// 3 · The Guest List
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
export default function GuestList({ v }) {
  return (
    <section id="m-guestlist" data-room="guestlist" className={`${v.c.guestlist} light guest`}>
      <div className="pad">
        <p className="line rv">
          {"Some of the brands whose ad data made us this "}
          <button className={v.strikeGuest} onClick={v.toggleStrikeGuest} aria-label="insufferable (tap to un-humble)">
            <span className="orig">
              insufferable
            </span>
            <span className="humbler" aria-hidden="true">
              well-informed
            </span>
          </button>
          .
        </p>
      </div>
      <div className="logos" aria-label="Client logos">
        <div className="lrow">
          {v.logos.map((l, lIdx) => (
              <div key={lIdx} className="logo">
                <img src={l.src} alt={l.name} loading="lazy" decoding="async" />
              </div>
          ))}
        </div>
        <div className="lrow rev">
          {v.logos.map((l, lIdx) => (
              <div key={lIdx} className="logo">
                <img src={l.src} alt={l.name} loading="lazy" decoding="async" />
              </div>
          ))}
        </div>
      </div>
      <div className="pad" style={{ marginTop: "16px" }} />
    </section>
  );
}
