// 10 · The Rigged Table
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
export default function RiggedTable({ v }) {
  return (
    <section id="room-rigged" data-room="rigged" className={`${v.c.rigged} dark`}>
      <div className="wrap">
        <h2 className="h2 rv">
          {"Us vs. the alternatives. "}
          <span className="note" style={{ fontSize: ".5em" }}>
            We tried to make it close.
          </span>
        </h2>
        <div className="tbox">
          <span className="rigged" aria-hidden="true">
            RIGGED (but accurate)
          </span>
          <table className="cmp">
            <caption style={{ position: "absolute", left: "-9999px" }}>
              Hook House compared with a freelance creator and a typical content agency
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  <span style={{ position: "absolute", left: "-9999px" }}>
                    Criteria
                  </span>
                </th>
                <th scope="col">
                  Freelance creator
                </th>
                <th scope="col">
                  Typical content agency
                </th>
                <th scope="col" className="hhcol">
                  Hook House
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  Decides what to make based on
                </th>
                <td>
                  Gut feeling
                </td>
                <td>
                  A mood board
                </td>
                <td className="hhcol">
                  ₹45 Cr+ of ad data
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Knows what a hook rate is
                </th>
                <td>
                  Maybe
                </td>
                <td>
                  Will google it
                </td>
                <td className="hhcol">
                  It's in our name
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Talks to your ad account
                </th>
                <td>
                  No
                </td>
                <td>
                  No
                </td>
                <td className="hhcol">
                  Daily, via Apex
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Picks creators by
                </th>
                <td>
                  Who they know
                </td>
                <td>
                  Follower count
                </td>
                <td className="hhcol">
                  Conversion data
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Raw files
                </th>
                <td>
                  Extra ₹
                </td>
                <td>
                  "Policy"
                </td>
                <td className="hhcol">
                  Included
                </td>
              </tr>
              <tr>
                <th scope="row">
                  Humility
                </th>
                <td>
                  Some
                </td>
                <td>
                  None
                </td>
                <td className="hhcol">
                  <span className="wobble">
                    The best in the industry
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
