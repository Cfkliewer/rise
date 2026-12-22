type Point = [number, number];

interface Spark {
  x: number; y: number; vx: number; vy: number;
  life: number; decay: number; gravity: number;
  size: number; color: string;
}

interface Rocket { x: number; y: number; vy: number; targetY: number; }

export interface FireworksOptions {
  /** Draw one finished frame instead of animating. */
  still?: boolean;
  /** Element whose clicks set off a burst at the pointer. */
  clickTarget?: HTMLElement | null;
}

const COLORS = ["#FFD700", "#FFFFFF", "#FF006E", "#FF6B35", "#FFD700"];
const LAUNCH_INTERVAL = 900;
const DRAG = 0.95;
// With this drag a spark travels 20x its launch velocity, so radius / 20 gives the launch speed.
const TRAVEL = 1 / (1 - DRAG);
// Light trails, in frames of travel.
const SPARK_TAIL = 7;
const ROCKET_TAIL = 5;
const INTERACTIVE = "a, button, input";

const between = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

function ring(count: number, radius = 1): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });
}

function peony(): Point[] {
  return Array.from({ length: 80 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random());
    return [Math.cos(angle) * radius, Math.sin(angle) * radius];
  });
}

/** Turns rows of "#" into points centred on 0,0 and two units wide. */
function pixels(rows: string[]): Point[] {
  const width = rows[0].length - 1;
  return rows.flatMap((row, y) =>
    Array.from(row).flatMap((cell, x): Point[] =>
      cell === "#" ? [[(x * 2) / width - 1, ((y - (rows.length - 1) / 2) * 2) / width]] : []
    )
  );
}

const DUMBBELL = pixels([
  "..##.........##..",
  "####.........####",
  "####.........####",
  "#################",
  "####.........####",
  "####.........####",
  "..##.........##..",
]);

const YEAR = pixels([
  "###.###.###.###",
  "..#.#.#...#...#",
  "###.#.#.###..#.",
  "#...#.#.#....#.",
  "###.###.###..#.",
]);

/** Runs a fireworks show on the canvas and returns a cleanup function. */
export function startFireworks(canvas: HTMLCanvasElement, { still, clickTarget }: FireworksOptions) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  let width = 0;
  let height = 0;
  let sparks: Spark[] = [];
  let rockets: Rocket[] = [];
  let frame = 0;
  let previous = 0;
  let nextLaunch = 0;
  let launches = 0;

  const radius = () => Math.min(190, Math.max(80, Math.min(width, height) * 0.26));

  const burst = (x: number, y: number) => {
    launches += 1;
    const isShape = launches % 3 === 0;
    const points = isShape ? (launches % 2 ? DUMBBELL : YEAR) : pick([peony, () => [...ring(44), ...ring(20, 0.5)]])();
    const willow = !isShape && Math.random() < 0.35;
    const reach = radius() * (isShape ? 0.95 : between(0.75, 1.15));
    const color = pick(COLORS);

    for (const [px, py] of points) {
      const jitter = isShape ? 1 : between(0.92, 1.08);
      sparks.push({
        x, y,
        vx: (px * reach * jitter) / TRAVEL,
        vy: (py * reach * jitter) / TRAVEL,
        life: 1,
        decay: willow ? between(0.006, 0.01) : between(0.011, 0.017),
        gravity: willow ? 0.035 : isShape ? 0.006 : 0.02,
        size: isShape ? 2.6 : between(1.2, 2.4),
        color: Math.random() < 0.7 ? color : pick(COLORS),
      });
    }
  };

  // On wide screens the text is on the left, so launch on the right.
  const launchX = () => width * (width >= 768 ? between(0.55, 0.95) : between(0.08, 0.92));

  const launch = () => {
    const targetY = height * between(0.1, 0.42);
    // v^2 = 2gh, so the rocket runs out of speed at its target height.
    rockets.push({ x: launchX(), y: height, vy: -Math.sqrt(0.24 * (height - targetY)), targetY });
  };

  const line = (x1: number, y1: number, x2: number, y2: number) => {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  };

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const step = Math.min((now - previous) / 16.7, 3);
    previous = now;

    if (now > nextLaunch) {
      launch();
      nextLaunch = now + LAUNCH_INTERVAL * between(0.5, 1.5);
    }

    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = 0.45;
    context.lineCap = "round";

    context.strokeStyle = COLORS[1];
    context.lineWidth = 1.5;
    rockets = rockets.filter((rocket) => {
      rocket.y += rocket.vy * step;
      rocket.vy += 0.12 * step;
      line(rocket.x, rocket.y, rocket.x, rocket.y - rocket.vy * ROCKET_TAIL);
      if (rocket.vy < -0.8 && rocket.y > rocket.targetY) return true;
      burst(rocket.x, rocket.y);
      return false;
    });

    const drag = Math.pow(DRAG, step);
    sparks = sparks.filter((spark) => {
      spark.x += spark.vx * step;
      spark.y += spark.vy * step;
      spark.vx *= drag;
      spark.vy = spark.vy * drag + spark.gravity * step;
      spark.life -= spark.decay * step;
      if (spark.life <= 0) return false;
      const twinkle = spark.life < 0.4 && Math.random() < 0.4 ? 0.2 : 1;
      context.globalAlpha = Math.min(1, spark.life * 1.6) * twinkle;
      context.strokeStyle = spark.color;
      context.lineWidth = spark.size;
      line(spark.x, spark.y, spark.x - spark.vx * SPARK_TAIL, spark.y - spark.vy * SPARK_TAIL);
      return true;
    });
  };

  const drawStill = () => {
    context.clearRect(0, 0, width, height);
    context.lineCap = "round";
    const bursts: [number, number, number][] = [[0.1, 0.16, 0.9], [0.9, 0.2, 1.1], [0.5, 0.09, 0.6], [0.04, 0.6, 0.6], [0.96, 0.66, 0.7]];
    bursts.forEach(([bx, by, scale], index) => {
      const reach = radius() * scale;
      ring(32).forEach(([px, py], i) => {
        const end = reach * (i % 2 ? 1 : 0.72);
        context.globalAlpha = 0.75;
        context.strokeStyle = COLORS[(index + (i % 2)) % COLORS.length];
        context.lineWidth = 1.6;
        line(bx * width + px * reach * 0.3, by * height + py * reach * 0.3, bx * width + px * end, by * height + py * end);
      });
    });
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (still) drawStill();
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const onClick = (event: MouseEvent) => {
    if ((event.target as Element).closest(INTERACTIVE)) return;
    const box = canvas.getBoundingClientRect();
    burst(event.clientX - box.left, event.clientY - box.top);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  const visibility = new IntersectionObserver(([entry]) => {
    if (still) return;
    if (!entry.isIntersecting) stop();
    else if (!frame) {
      previous = performance.now();
      frame = requestAnimationFrame(draw);
    }
  });
  visibility.observe(canvas);
  if (!still) clickTarget?.addEventListener("click", onClick);

  return () => {
    stop();
    resizeObserver.disconnect();
    visibility.disconnect();
    clickTarget?.removeEventListener("click", onClick);
  };
}
