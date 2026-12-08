// 12 · The Doorbell
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
export default function Doorbell({ v }) {
  return (
    <section id="room-doorbell" data-room="doorbell" className={`${v.c.doorbell} mist bell`}>
      <div className="wrap">
        <h2 className="h2 rv">
          {"You can keep guessing. "}
          <span className="marker">
            We'd just rather you didn't.
          </span>
        </h2>
        <p className="sub rv d1" style={{ margin: "22px auto 0" }}>
          Get a free creative audit: 30 minutes, ₹45 Cr+ of hindsight and no obligation.
        </p>
        <div className="bellwrap">
          <div className="plate">
            <button className={v.bellCls} data-cur="Book?" onClick={v.bookBell}>
              Book my free audit call →
            </button>
          </div>
          <div className={v.miniDoorCls} aria-hidden="true">
            <span className="light" />
            <span className="lf" />
          </div>
        </div>
        <p className="micro">
          We take 4 new brands a month. That's not fake scarcity. We just refuse to be average at scale.
        </p>
      </div>
    </section>
  );
}
