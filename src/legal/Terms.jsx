// Terms & Conditions component. Shown in the pop-up when someone clicks "Terms" in the footer.
import LegalDoc from './LegalDoc.jsx';
import { TERMS } from './content.js';

export default function Terms() {
  return <LegalDoc doc={TERMS} />;
}
