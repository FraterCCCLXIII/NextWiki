import { yearLabel } from "~/lib/classics/years";

const ROW = 22;
const BAR_H = 10;
const MIN_BAR = 5;
const TOP = 26; // room for the axis labels above the first lane

export interface ChartItem {
  id: string;
  label: string;
  from: number;
  to: number;
  /** Tailwind fill classes, so each chart keeps its own literal palette. */
  fill: string;
  href?: string;
  /** Year of the earliest surviving witness; drawn as a tick and diamond. */
  marker?: number;
  tooltip?: string;
}

export interface ChartLane {
  label: string;
  items: ChartItem[];
}

interface Props {
  lanes: ChartLane[];
  minYear: number;
  maxYear: number;
  ariaLabel: string;
  width?: number;
  labelWidth?: number;
}

/** A lane-per-group, bar-per-item time chart: the shared body of both datelines. */
export function TimeLaneChart({ lanes, minYear, maxYear, ariaLabel, width = 1240, labelWidth = 230 }: Props) {
  const pad = 20;
  const rows = lanes.reduce((n, lane) => n + lane.items.length + 1, 0); // + one header row per lane
  const height = TOP + rows * ROW + 30;
  const x = (year: number) => labelWidth + (year - minYear) * ((width - labelWidth - pad) / (maxYear - minYear));

  const span = maxYear - minYear;
  const step = span > 2400 ? 200 : span > 1200 ? 100 : 50;
  const ticks: number[] = [];
  for (let y = Math.ceil(minYear / step) * step; y <= maxYear; y += step) ticks.push(y);

  const body: React.ReactNode[] = [];
  let row = 0;

  for (const lane of lanes) {
    const top = TOP + row * ROW;
    body.push(
      <g key={`lane-${lane.label}`}>
        <text x={8} y={top + 15} className="fill-current text-[11px] font-semibold uppercase tracking-wider opacity-70">
          {lane.label}
        </text>
        <line
          x1={labelWidth - 8}
          x2={width - pad}
          y1={top + ROW - 4}
          y2={top + ROW - 4}
          stroke="currentColor"
          strokeWidth={0.5}
          opacity={0.15}
        />
      </g>,
    );
    row += 1;

    for (const item of lane.items) {
      const y = TOP + row * ROW;
      const x1 = x(item.from);
      const barWidth = Math.max(x(item.to) - x1, MIN_BAR);
      const markX = item.marker === undefined ? null : x(item.marker);

      const content = (
        <>
          {item.tooltip && <title>{item.tooltip}</title>}
          <text x={8} y={y + 14} className="fill-current text-[11.5px]">
            {item.label}
          </text>
          <rect x={x1} y={y + 4} width={barWidth} height={BAR_H} rx={3} className={item.fill} opacity={0.9} />
          {markX !== null && (
            <>
              <line x1={markX} x2={markX} y1={y + 1} y2={y + 17} stroke="currentColor" strokeWidth={1} opacity={0.45} />
              <rect
                x={markX - 2.5}
                y={y + 6.5}
                width={5}
                height={5}
                transform={`rotate(45 ${markX} ${y + 9})`}
                className="fill-current opacity-55"
              />
            </>
          )}
        </>
      );

      body.push(
        item.href ? (
          <a key={item.id} href={item.href} className="cursor-pointer">
            {content}
          </a>
        ) : (
          <g key={item.id}>{content}</g>
        ),
      );
      row += 1;
    }
  }

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label={ariaLabel}
        className="min-w-[900px] text-text-primary"
      >
        <g>
          {ticks.map((t) => (
            <g key={t}>
              <line
                x1={x(t)}
                x2={x(t)}
                y1={TOP - 6}
                y2={height - 22}
                stroke="currentColor"
                strokeWidth={0.5}
                opacity={t === 0 ? 0.35 : 0.12}
              />
              {/* repeated top and bottom, so the scale is readable without scrolling to the end */}
              <text x={x(t)} y={12} textAnchor="middle" className="fill-current text-[10px] opacity-60">
                {yearLabel(t)}
              </text>
              <text x={x(t)} y={height - 8} textAnchor="middle" className="fill-current text-[10px] opacity-60">
                {yearLabel(t)}
              </text>
            </g>
          ))}
          {minYear < 1 && maxYear > 1 && (
            <line x1={x(1)} x2={x(1)} y1={TOP - 6} y2={height - 22} stroke="currentColor" strokeWidth={1} opacity={0.3} />
          )}
        </g>
        {body}
      </svg>
    </div>
  );
}
