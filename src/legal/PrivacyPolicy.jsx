// Privacy Policy component. Shown in the pop-up when someone clicks "Privacy" in the footer.
import LegalDoc from './LegalDoc.jsx';
import { PRIVACY } from './content.js';

export default function PrivacyPolicy() {
  return <LegalDoc doc={PRIVACY} />;
}
