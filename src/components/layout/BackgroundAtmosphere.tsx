export default function BackgroundAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Top asymmetric studio key light (angled for left-aligned hero + subtle lime rim) */}
      <div className="bg-studio-light absolute inset-x-0 top-0 h-[760px]" />

      {/* Precision calibration micro-dot + sparse fiducial crosshairs emerging inside the light */}
      <div className="bg-studio-pattern absolute inset-x-0 top-0 h-[720px]" />

      {/* Tactile film grain concentrated across the illuminated top atmosphere */}
      <div className="bg-studio-grain-lit absolute inset-x-0 top-0 h-[760px]" />

      {/* Whisper-quiet full-viewport matte grain so deep black never feels sterile */}
      <div className="bg-studio-grain-global fixed inset-0" />
    </div>
  );
}
