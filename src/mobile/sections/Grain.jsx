// Film grain over the page
// Same markup as your Hook House design. `v` holds the live values from MobilePage.jsx.
export default function Grain({ v }) {
  return (
    <svg className="grain" aria-hidden="true" width="100%" height="100%">
      <filter id="hhgrain-m">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#hhgrain-m)" />
    </svg>
  );
}
