// Pop-up that shows the Privacy Policy, Terms or Refund Policy over the Hook House page.
// It opens when the address ends in #privacy, #terms or #refunds (the footer links use these),
// so the links can also be shared. Close with the ✕ button, the Esc key or a click outside.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PrivacyPolicy from './PrivacyPolicy.jsx';
import Terms from './Terms.jsx';
import Refunds from './Refunds.jsx';
import './legal.css';

const DOCS = { '#privacy': PrivacyPolicy, '#terms': Terms, '#refunds': Refunds };

export default function LegalModal() {
  const [hash, setHash] = useState(() => (typeof location !== 'undefined' ? location.hash : ''));
  const boxRef = useRef(null);
  const closeRef = useRef(null);
  const Doc = DOCS[hash];

  useEffect(() => {
    const onHash = () => setHash(location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const close = () => {
    // remove #privacy / #terms / #refunds from the address without jumping the page
    history.replaceState(null, '', location.pathname + location.search);
    setHash('');
  };

  useEffect(() => {
    if (!Doc) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (boxRef.current) boxRef.current.scrollTop = 0;
    if (closeRef.current) closeRef.current.focus();
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [Doc]);

  if (!Doc) return null;
  return createPortal(
    <div className="lg-modal" role="dialog" aria-modal="true" aria-labelledby="lg-title" onClick={close}>
      <div className="lg-box" ref={boxRef} onClick={(e) => e.stopPropagation()}>
        <div className="lg-top">
          <span className="lg-brand">Hook House <em>by Apex</em></span>
          <nav className="lg-switch" aria-label="Legal">
            <a href="#privacy" className={hash === '#privacy' ? 'on' : ''}>Privacy</a>
            <a href="#terms" className={hash === '#terms' ? 'on' : ''}>Terms</a>
            <a href="#refunds" className={hash === '#refunds' ? 'on' : ''}>Refunds</a>
          </nav>
          <button type="button" className="lg-x" ref={closeRef} onClick={close} aria-label="Close">✕</button>
        </div>
        <Doc />
      </div>
    </div>,
    document.body
  );
}
