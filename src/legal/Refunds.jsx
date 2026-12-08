// Refund Policy component. Shown in the pop-up when someone clicks "Refunds" in the footer.
import LegalDoc from './LegalDoc.jsx';
import { REFUNDS } from './content.js';

export default function Refunds() {
  return <LegalDoc doc={REFUNDS} />;
}
