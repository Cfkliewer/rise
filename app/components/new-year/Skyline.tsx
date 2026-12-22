import styles from "./newYear.module.css";

const GROUND = "#0A0A0A";

function Rack({ x, height, width = 74 }: { x: number; height: number; width?: number }) {
  const top = 200 - height;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M4 200 V${top} H${width - 4} V200 M4 ${top + 26} H${width - 4}`} fill="none" stroke={GROUND} strokeWidth="9" />
      <path d={`M-26 ${top + 58} H${width + 26}`} stroke={GROUND} strokeWidth="5" />
      <path d={`M-24 ${top + 32} v52 M-13 ${top + 38} v40 M${width + 24} ${top + 32} v52 M${width + 13} ${top + 38} v40`} stroke={GROUND} strokeWidth="8" />
    </g>
  );
}

function Kettlebell({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 200) scale(${scale})`}>
      <circle cy="-30" r="32" fill={GROUND} />
      <path d="M-17 -50 C-24 -88 -14 -94 0 -94 S24 -88 17 -50" fill="none" stroke={GROUND} strokeWidth="9" />
    </g>
  );
}

/** Plates stacked into a tower, with lit gaps for windows. */
function PlateTower({ x, floors }: { x: number; floors: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {Array.from({ length: floors }, (_, i) => {
        const inset = i % 3 === 2 ? 12 : i % 2 ? 5 : 0;
        return <rect key={i} x={inset} y={184 - i * 16} width={80 - inset * 2} height="14" rx="4" fill={GROUND} />;
      })}
      <rect x="37" y={200 - floors * 16 - 22} width="6" height="30" fill={GROUND} />
    </g>
  );
}

/** A city horizon built from gym equipment. */
export default function Skyline() {
  return (
    <svg viewBox="0 0 1440 210" preserveAspectRatio="xMidYMax slice" className={styles.skyline} aria-hidden="true">
      <PlateTower x={20} floors={6} />
      <Rack x={160} height={150} />
      <Kettlebell x={320} scale={1.05} />
      <PlateTower x={385} floors={9} />
      <Kettlebell x={510} scale={0.7} />
      <Rack x={590} height={120} width={90} />
      <PlateTower x={740} floors={5} />
      <Kettlebell x={870} scale={1.3} />
      <Rack x={965} height={168} />
      <PlateTower x={1100} floors={8} />
      <Kettlebell x={1225} scale={0.8} />
      <Rack x={1310} height={132} />
      <rect y="196" width="1440" height="14" fill={GROUND} />
    </svg>
  );
}
