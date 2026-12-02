export default function BackgroundAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Top atmospheric stage: drifting velvety key light + subtle lime rim */}
      <div className="absolute inset-x-0 top-0 h-[780px] overflow-hidden bg-studio-stage-mask">
        <div className="bg-light-primary absolute -top-32 left-[6%] w-[760px] h-[520px] rounded-full" />
        <div className="bg-light-lime absolute -top-24 right-[4%] w-[620px] h-[460px] rounded-full" />

        {/* Subtle optical calibration grid + fiducial crosshairs */}
        <div className="bg-studio-pattern absolute inset-0" />

        {/* Slow precision sensor light sweeps along the upper coordinate axes */}
        <div className="bg-scan-horizontal absolute inset-x-0 top-[192px] h-px" />
        <div className="bg-scan-vertical absolute top-0 left-[68%] w-px h-[520px]" />

        {/* Subtle pulsing calibration nodes in the upper-right negative space */}
        <span className="bg-node-pulse bg-node-delay-1 absolute top-[144px] right-[22%] h-1.5 w-1.5 rounded-full bg-[#c1ff72]/60" />
        <span className="bg-node-pulse bg-node-delay-2 absolute top-[240px] right-[14%] h-1 w-1 rounded-full bg-white/45" />
        <span className="bg-node-pulse bg-node-delay-3 absolute top-[336px] right-[28%] h-1 w-1 rounded-full bg-[#c1ff72]/40" />

        {/* Silky fine micro-grain across the lit zone (anti-banding, never sandy) */}
        <div className="bg-studio-grain-lit absolute inset-0" />
      </div>

      {/* Barely-there full-page matte veil */}
      <div className="bg-studio-grain-global fixed inset-0" />
    </div>
  );
}
