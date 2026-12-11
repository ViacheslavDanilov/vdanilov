import { useId } from "react";

// Colours come from --logo-fill, --logo-fold and --logo-fold-strength in globals.css
const OUTLINE =
  "M0.0 367.3L207.5 367.3C260.2 367.3 337.8 418.3 361.9 469.7L689.3 1166.2L925.4 695.8C975.0 596.9 1051.2 513.8 1145.4 455.7C1239.6 397.6 1348.1 366.8 1458.8 366.9C1569.5 367.0 1678.0 397.8 1772.1 456.0L1772.1 268.4C1772.1 137.2 1904.0 0.0 2055.0 0.0L2055.0 963.4C2055.0 1091.6 2013.7 1216.4 1937.2 1319.3C1860.6 1422.2 1753.0 1497.7 1630.2 1534.7C1507.4 1571.6 1376.0 1567.9 1255.4 1524.3C1134.8 1480.6 1031.5 1399.2 960.8 1292.3L833.4 1556.8L544.8 1556.8L0.0 367.3Z";
const COUNTER =
  "M1772.1 963.4C1772.1 1046.6 1739.1 1126.3 1680.3 1185.1C1621.4 1244.0 1541.7 1277.0 1458.5 1277.0C1375.3 1277.0 1295.6 1244.0 1236.8 1185.1C1177.9 1126.3 1144.9 1046.6 1144.9 963.4C1144.9 880.2 1177.9 800.5 1236.8 741.7C1295.6 682.8 1375.3 649.8 1458.5 649.8C1541.7 649.8 1621.4 682.8 1680.3 741.7C1739.1 800.5 1772.1 880.2 1772.1 963.4Z";
const FOLD_UPPER = "M1380.9 300.0L1772.1 300.0L1772.1 963.4L1380.9 963.4Z";
const FOLD_LOWER = "M1213.6 767.5L803.0 1620.0L1400.9 1620.0L1400.9 767.5Z";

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
      viewBox="0 0 2055.0 1559.9"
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
          x1={1520.1}
          y1={963.4}
          x2={1772.1}
          y2={963.4}
        />
        <Fold
          id={`${uid}-lower`}
          x1={1184.1}
          y1={1409.4}
          x2={957.1}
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
