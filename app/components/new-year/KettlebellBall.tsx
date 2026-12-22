import { OFFER } from "./offer";
import styles from "./newYear.module.css";

const CENTER = { x: 150, y: 222 };
const RADIUS = 122;
const BANDS = 11;
const SEAM = "#8a6f00";
// Flat print colours, dark to light.
const TONES = ["#a88700", "#d9b200", "#ffd700", "#ffee8c"];

// Rounded so the server and browser print identical coordinates.
const round = (value: number) => Math.round(value * 10) / 10;

function project(latitude: number, longitude: number) {
  const x = CENTER.x + RADIUS * Math.cos(latitude) * Math.sin(longitude);
  const y = CENTER.y + RADIUS * Math.sin(latitude);
  return `${round(x)},${round(y)}`;
}

/** Square mirrors wrapped around a sphere, in flat tones lit from the upper left. */
const TILES = Array.from({ length: BANDS }).flatMap((_, band) => {
  const step = Math.PI / BANDS;
  const top = -Math.PI / 2 + band * step;
  const middle = top + step / 2;
  const columns = Math.max(3, Math.round(BANDS * Math.cos(middle)));
  const width = Math.PI / columns;

  return Array.from({ length: columns }, (_, column) => {
    const left = -Math.PI / 2 + column * width;
    const center = left + width / 2;
    const light = -0.5 * Math.cos(middle) * Math.sin(center) - 0.6 * Math.sin(middle) + 0.62 * Math.cos(middle) * Math.cos(center);
    // Every few tiles sit one tone darker, so it reads as mirrors rather than a smooth ball.
    const offset = (band * 2 + column) % 5 === 0 ? 1 : 0;
    const tone = light > 0.9 ? 3 : light > 0.4 ? 2 : light > -0.05 ? 1 : 0;
    return {
      points: [project(top, left), project(top, left + width), project(top + step, left + width), project(top + step, left)].join(" "),
      fill: TONES[Math.max(0, tone - offset)],
      glint: tone === 3 && offset === 0 ? column : null,
    };
  });
});

const HANDLE = "M92 128 C70 84 74 34 112 28 H188 C226 34 230 84 208 128";

/** The New Year's ball: a mirrored kettlebell that drops on its cable, then flips its price plate on. */
export default function KettlebellBall() {
  return (
    <div className={styles.ball}>
      <div className={styles.rays} aria-hidden="true" />
      <div className={styles.drop}>
        <div className={styles.sway}>
          <span className={styles.cable} aria-hidden="true" />
          <svg viewBox="0 0 300 352" className={styles.bell} aria-hidden="true">
            <path d={HANDLE} fill="none" stroke={TONES[2]} strokeWidth="27" />
            <path d="M188 28 C226 34 230 84 208 128" fill="none" stroke={TONES[1]} strokeWidth="27" />
            <path d="M102 328 H198 L190 348 H110 Z" fill={TONES[0]} />
            <circle cx={CENTER.x} cy={CENTER.y} r={RADIUS} fill={SEAM} />
            {TILES.map((tile) => (
              <polygon key={tile.points} points={tile.points} fill={tile.fill} stroke={SEAM} strokeWidth="1" />
            ))}
            {TILES.filter((tile) => tile.glint !== null).map((tile) => (
              <polygon key={tile.points} points={tile.points} fill="#fff8cc" className={styles.glint} style={{ animationDelay: `${(tile.glint ?? 0) * -0.9}s` }} />
            ))}
          </svg>
          <span className={styles.flash} aria-hidden="true" />
          <p className={styles.price}>
            <span className={`heading-font ${styles.amount}`}>
              <span className={`heading-font ${styles.dollar}`}>$</span>{OFFER.price}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
