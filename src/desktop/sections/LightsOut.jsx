// 13 · Lights Out
// Same markup as your Hook House design. `v` holds the live values from DesktopPage.jsx.
import LegalModal from '../../legal/LegalModal.jsx';

export default function LightsOut({ v }) {
  return (
    <>
      <div className="dim" aria-hidden="true" />
      <footer id="room-lightsout" data-room="lightsout" className={`${v.c.lightsout} foot`}>
        <div className="wrap">
          <div className="frow">
            <div>
              <a className="lockup" href="#room-frontdoor">
                <span className="hhw">
                  Hook House
                </span>
                <span className="by">
                  by Apex
                </span>
              </a>
              <p style={{ marginTop: "16px" }}>
                Hook House by Apex · An Apex Consulting company · Ahmedabad, India
              </p>
              <p style={{ marginTop: "8px" }}>
                <a href="https://apex-consulting.co/">
                  <img className="apexlogo" src="/images/logo/apex-logo-white.svg" alt="Apex Consulting" loading="lazy" decoding="async" />
                </a>
              </p>
            </div>
            <nav className="flinks" aria-label="Footer">
              <a href="https://www.instagram.com/apexconsulting.co/" target="_blank" rel="noopener">
                Instagram
              </a>
              <a href="https://www.youtube.com/@ecomaditya/featured" target="_blank" rel="noopener">
                YouTube
              </a>
              <a href="https://www.linkedin.com/company/apex-consulting-com/" target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a href="/onboarding/">
                Client onboarding
              </a>
              <a href="#privacy">
                Privacy
              </a>
              <a href="#terms">
                Terms
              </a>
              <a href="#refunds">
                Refunds
              </a>
            </nav>
          </div>
          <p className="fjoke">
            You scrolled all the way down. Our data says you're about to book a call.
          </p>
        </div>
      </footer>
      <LegalModal />
    </>
  );
}
