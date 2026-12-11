import { useId } from "react";

// Colours come from --logo-fill, --logo-fold and --logo-fold-strength in globals.css
const OUTLINE =
  "M0.00 367.30L143.93 367.30C164.59 367.30 177.20 367.30 188.93 367.82C204.04 368.49 218.42 370.05 233.45 373.77C247.19 377.17 260.49 382.13 273.10 388.56C285.71 394.99 297.56 402.85 308.40 411.99C330.47 430.59 345.96 452.46 358.91 475.63C369.31 494.24 378.88 515.14 394.49 549.22L684.54 1182.44L915.07 704.33C963.60 603.68 1039.42 518.66 1133.92 459.01C1228.42 399.36 1337.78 367.45 1449.51 366.91C1561.27 366.37 1670.91 397.24 1765.97 455.99L1765.97 331.66C1765.97 311.35 1765.97 298.92 1766.28 287.41C1766.69 272.41 1767.65 258.28 1769.92 243.33C1780.19 175.71 1813.77 114.32 1864.39 69.87C1915.81 24.72 1981.45 0.00 2048.87 0.00L2048.87 963.40C2048.87 1092.45 2007.02 1218.02 1929.60 1321.26C1852.18 1424.50 1743.37 1499.85 1619.49 1536.01C1495.61 1572.17 1363.35 1567.17 1242.55 1521.78C1121.75 1476.39 1018.93 1393.04 949.52 1284.26L818.11 1556.80L544.85 1556.80Z";
const COUNTER =
  "M1765.97 963.40C1765.97 1046.57 1732.93 1126.34 1674.12 1185.15C1615.31 1243.96 1535.54 1277.00 1452.37 1277.00C1369.20 1277.00 1289.43 1243.96 1230.62 1185.15C1171.81 1126.34 1138.77 1046.57 1138.77 963.40C1138.77 880.23 1171.81 800.46 1230.62 741.65C1289.43 682.84 1369.20 649.80 1452.37 649.80C1535.54 649.80 1615.31 682.84 1674.12 741.65C1732.93 800.46 1765.97 880.23 1765.97 963.40Z";
const FOLD_UPPER =
  "M1374.77 300.00L1700.00 300.00L1765.97 455.99L1765.97 963.40L1374.77 963.40Z";
const FOLD_LOWER =
  "M1169.89 827.20L949.52 1284.26L949.52 1620.00L1394.77 1620.00L1394.77 827.20Z";

const Fold = ({ id, x1, y1, x2, y2 }) => (
  <linearGradient
    id={id}
    gradientUnits="userSpaceOnUse"
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
  >
    <stop
      offset="0"
      className="[stop-color:var(--logo-fold)] [stop-opacity:0]"
    />
    <stop
      offset="1"
      className="[stop-color:var(--logo-fold)] [stop-opacity:var(--logo-fold-strength)]"
    />
  </linearGradient>
);

export default function Logo({ className }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const shape = `${OUTLINE}${COUNTER}`;
  return (
    <svg
      viewBox="0 0 2048.87 1559.90"
      role="img"
      aria-label="Viacheslav Danilov"
      className={className}
    >
      <defs>
        <clipPath id={`${uid}-clip`}>
          <path clipRule="evenodd" d={shape} />
        </clipPath>
        <Fold
          id={`${uid}-upper`}
          x1={1513.97}
          y1={963.4}
          x2={1765.97}
          y2={963.4}
        />
        <Fold
          id={`${uid}-lower`}
          x1={1168.92}
          y1={1409.45}
          x2={941.92}
          y2={1300.0}
        />
      </defs>
      <path fillRule="evenodd" d={shape} className="fill-(--logo-fill)" />
      <g clipPath={`url(#${uid}-clip)`}>
        <path d={FOLD_UPPER} fill={`url(#${uid}-upper)`} />
        <path d={FOLD_LOWER} fill={`url(#${uid}-lower)`} />
      </g>
    </svg>
  );
}
