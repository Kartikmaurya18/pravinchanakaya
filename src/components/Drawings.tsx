// Line drawings of walls. Their colours are in site.css.
import React from 'react';
import { useStrings } from '../i18n';

const PERSON_FT = 5.5;
const GROUND = 236;
const LEFT = 152;
const RIGHT = 506;
const INK = '#1b1f24';
const BRICK = '#a83a1c';

/** Wall colours the visitor can try. The picture uses these, not site.css. */
export const WALL_COLOURS = {
  bare: { panel: '#dcdad4', post: '#f1f0ec' },
  teal: { panel: '#2f8a8f', post: '#4aa3a8' },
  pink: { panel: '#cf4a80', post: '#e06b9a' },
  indigo: { panel: '#4c57ad', post: '#6b75c4' },
  brick: { panel: '#b45a3b', post: '#c97756' },
  leaf: { panel: '#5f9a4b', post: '#7db368' }
};
export type WallColour = keyof typeof WALL_COLOURS;

function Person({ x, scale, ground = GROUND }: { x: number; scale: number; ground?: number }) {
  const h = PERSON_FT * scale;
  return (
    <g fill={BRICK} transform={`translate(${x} ${ground}) scale(${h / 100})`}>
      <circle cx="0" cy="-92" r="8" />
      <path d="M-9 -82 h18 q5 0 5 5 v30 h-5 v-24 h-1 v71 h-7 v-40 h-2 v40 h-7 v-71 h-1 v24 h-5 v-30 q0 -5 5 -5 Z" />
    </g>
  );
}

interface BayProps {
  x: number;
  width: number;
  /** Feet */
  height: number;
  scale: number;
  fill: string;
}

/** One wave-topped run of 1 ft panels between two posts. */
function Bay({ x, width, height, scale, fill }: BayProps) {
  const rise = Math.min(9, scale * 0.35);
  const half = width / 4;
  const wave = `q${half / 2} ${-rise * 2} ${half} 0 q${half / 2} ${rise} ${half} 0 `;
  const joints = Array.from({ length: Math.min(40, Math.ceil(height) - 1) }, (_, i) => GROUND - (i + 1) * scale);
  return (
    <>
      <path fill={fill} d={`M${x} ${GROUND} V${GROUND - height * scale + rise} ${wave.repeat(2)}V${GROUND} Z`} />
      <path
        fill="none"
        stroke="rgba(0,0,0,0.22)"
        strokeWidth="1.5"
        d={joints.map((y) => `M${x} ${y} h${width}`).join(' ')}
      />
    </>
  );
}

function Gate({ x, width, height }: { x: number; width: number; height: number }) {
  const bars = Array.from({ length: 7 }, (_, i) => `M${x + ((i + 1) * width) / 8} ${GROUND - height} v${height - 3}`);
  return (
    <path
      fill="none"
      stroke={INK}
      strokeWidth="4"
      d={`M${x} ${GROUND - height} h${width} v${height - 3} h${-width} Z ${bars.join(' ')}`}
    />
  );
}

interface WallDrawingProps {
  /** Feet. 0 means nothing is typed yet. */
  height: number;
  length: number;
  gate: boolean;
  label: string;
  colour?: WallColour;
}

/** Side view of the visitor's wall. The height is to scale with the person. The length is only written. */
export function WallDrawing({ height, length, gate, label, colour = 'bare' }: WallDrawingProps) {
  const t = useStrings();
  const feet = height || 6;
  const scale = Math.min(27, 196 / Math.max(feet, PERSON_FT));
  const top = GROUND - feet * scale;
  const bays = 4;
  const step = (RIGHT - LEFT) / bays;
  const { panel, post } = WALL_COLOURS[colour];
  const posts = Array.from({ length: bays + 1 }, (_, i) => LEFT + i * step);
  const text = { fill: INK, fontSize: 22, fontWeight: 700 };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="drawing"
      viewBox="0 0 520 320"
      role="img"
      aria-label={label}
      fontFamily="Mukta, sans-serif"
    >
      <rect width="520" height={GROUND} fill="#d5e4f1" />
      <rect y={GROUND} width="520" height={320 - GROUND} fill="#c3a980" />
      {posts.map((x) => (
        <rect
          key={x}
          x={x - 13}
          y={GROUND}
          width="26"
          height="40"
          fill="none"
          stroke={INK}
          strokeOpacity="0.5"
          strokeDasharray="5 4"
        />
      ))}
      <Person x={26} scale={scale} />
      {Array.from({ length: bays }, (_, i) =>
        gate && i === 2 ? (
          <Gate key={i} x={LEFT + i * step + 9} width={step - 18} height={feet * scale * 0.94} />
        ) : (
          <Bay key={i} x={LEFT + i * step} width={step} height={feet} scale={scale} fill={panel} />
        )
      )}
      {posts.map((x) => (
        <rect
          key={x}
          x={x - 6}
          y={top - 4}
          width="12"
          height={GROUND - top + 4}
          fill={post}
          stroke="rgba(0,0,0,0.25)"
        />
      ))}
      <path fill="none" stroke={INK} strokeWidth="2" d={`M132 ${top} V${GROUND} M126 ${top} h12 M126 ${GROUND} h12`} />
      <text {...text} x="121" y={(top + GROUND) / 2 + 6} textAnchor="end">
        {`${height || '?'} ${t.ft}`}
      </text>
      <path fill="none" stroke={INK} strokeWidth="2" d={`M${LEFT} 294 H${RIGHT} M${LEFT} 288 v12 M${RIGHT} 288 v12`} />
      <text {...text} x={(LEFT + RIGHT) / 2} y="316" textAnchor="middle">
        {`${length ? length.toLocaleString('en-IN') : '?'} ${t.ft}`}
      </text>
    </svg>
  );
}

/** Up to four precast rooms in a row. */
export function RoomDrawing({ count, label }: { count: number; label: string }) {
  const GROUND = 250;
  const shown = Math.min(Math.max(count, 1), 4);
  const width = Math.min(190, 392 / shown);
  const top = GROUND - 160;
  return (
    <svg className="drawing" viewBox="0 0 520 300" role="img" aria-label={label}>
      <rect className="draw-ground" x="0" y={GROUND} width="520" height="50" />
      <Person x={50} scale={18} ground={GROUND} />
      {Array.from({ length: shown }, (_, i) => {
        const x = 104 + i * width;
        return (
          <g key={i}>
            <rect className="draw-panel" x={x} y={top} width={width} height="160" />
            <path className="draw-joint" d={[1, 2, 3, 4, 5].map((n) => `M${x} ${GROUND - n * 27} h${width}`).join(' ')} />
            <rect className="draw-door" x={x + width * 0.14} y={GROUND - 112} width={width * 0.3} height="112" />
            <rect className="draw-window" x={x + width * 0.56} y={GROUND - 112} width={width * 0.3} height="46" />
            <rect className="draw-post" x={x - 5} y={top} width="10" height="160" />
            <rect className="draw-post" x={x + width - 5} y={top} width="10" height="160" />
          </g>
        );
      })}
      <rect className="draw-roof" x="90" y={top - 14} width={shown * width + 28} height="14" />
    </svg>
  );
}

/** The 30 x 40 ft plot with a 12 ft gate used as the example on the price page. */
export function PlotDrawing({ label }: { label: string }) {
  const t = useStrings();
  return (
    <svg className="drawing" viewBox="0 0 400 372" role="img" aria-label={label}>
      <rect className="draw-plot" x="95" y="46" width="210" height="280" />
      <path className="draw-wall-line" d="M158 326 H95 V46 H305 V326 H242" />
      <path className="draw-gate-line" d="M158 326 H242" />
      <text className="draw-label" x="200" y="30" textAnchor="middle">{`30 ${t.ft}`}</text>
      <text className="draw-label" x="78" y="192" textAnchor="end">{`40 ${t.ft}`}</text>
      <text className="draw-label" x="322" y="192">{`40 ${t.ft}`}</text>
      <text className="draw-label" x="200" y="358" textAnchor="middle">{`${t.gate}: 12 ${t.ft}`}</text>
      <text className="draw-label" x="200" y="192" textAnchor="middle">{`30 x 40 = 1,200`}</text>
    </svg>
  );
}

/** The wall that runs along the foot of every page. */
export function WallEnd() {
  return (
    <div className="wall-end" aria-hidden="true">
      <svg width="100%" height="132">
        <defs>
          <pattern id="wall-end" width="194" height="132" patternUnits="userSpaceOnUse">
            <path
              className="draw-panel"
              d="M14 132 V28 q15 -20 30 0 q15 10 30 0 q15 -20 30 0 q15 10 30 0 q15 -20 30 0 q15 10 30 0 V132 Z"
            />
            <path className="draw-joint" d="M14 54 H194 M14 80 H194 M14 106 H194" />
            <rect className="draw-post" x="0" y="8" width="14" height="124" />
          </pattern>
        </defs>
        <rect width="100%" height="132" fill="url(#wall-end)" />
      </svg>
    </div>
  );
}
