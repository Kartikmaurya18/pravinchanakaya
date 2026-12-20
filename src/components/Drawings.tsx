// Line drawings of walls. Their colours are in site.css, except for the wall drawing: people save it as a photo.
import React from 'react';
import { HIGHEST_WALL } from '../config/prices';
import { useStrings } from '../i18n';

const INK = '#1b1f24';
const BRICK = '#a83a1c';
const SKY = '#d5e4f1';
const PERSON_FT = 5.5;

// The wall drawing, in its own units
const GROUND = 200;
const LEFT = 152;
const RIGHT = 506;
/** The room above the ground for the tallest wall we sell. A person is then the same size at every height. */
const TALLEST = 180;

/** Wall colours the visitor can try. */
export const WALL_COLOURS = {
  bare: { panel: '#dcdad4', post: '#f1f0ec' },
  teal: { panel: '#2f8a8f', post: '#4aa3a8' },
  pink: { panel: '#cf4a80', post: '#e06b9a' },
  indigo: { panel: '#4c57ad', post: '#6b75c4' },
  brick: { panel: '#b45a3b', post: '#c97756' },
  leaf: { panel: '#5f9a4b', post: '#7db368' }
};
export type WallColour = keyof typeof WALL_COLOURS;

// What the wall protects, behind it and pale as things far away are. A taller wall hides more of it.
const PALE = '#b7cde3';
const DEEP = '#a3bfd9';
const SCENES = {
  // A house with one room on its roof, a water tank, and a tree
  home: (
    <>
      <path fill={DEEP} d="M468 200 V96 h7 V200 Z" />
      <path fill={PALE} d="M440 92 a22 22 0 0 1 10 -36 a26 26 0 0 1 48 4 a20 20 0 0 1 -2 36 Z" />
      <path fill={PALE} d="M206 200 V44 h116 V90 h98 V200 Z" />
      <path fill={DEEP} d="M200 38 h128 v8 H200 Z M316 84 h110 v8 H316 Z M366 62 h34 v22 h-34 Z M370 57 h26 v5 h-26 Z" />
      <path fill={SKY} d="M222 58 h26 v24 h-26 Z M278 58 h26 v24 h-26 Z M340 108 h24 v26 h-24 Z M380 108 h24 v26 h-24 Z" />
    </>
  ),
  // Trees, a haystack and the far side of the field
  farm: (
    <>
      <path fill="#c6d8e9" d="M140 200 V98 q22 -16 46 -4 q24 -18 52 -2 q28 -14 50 2 q26 -16 54 -2 q24 -12 48 2 q28 -16 56 -2 q32 -12 74 6 V200 Z" />
      <path fill={DEEP} d="M226 200 V84 h9 V200 Z M436 200 V88 h8 V200 Z" />
      <path fill={PALE} d="M196 84 a24 24 0 0 1 8 -40 a30 30 0 0 1 54 -6 a25 25 0 0 1 10 46 Z M410 92 a20 20 0 0 1 8 -34 a25 25 0 0 1 46 2 a19 19 0 0 1 -2 34 Z" />
      <path fill={DEEP} d="M302 200 V116 q3 -44 33 -54 q30 10 33 54 V200 Z" />
    </>
  ),
  // A godown with a sloping roof, and a smaller shed
  godown: (
    <>
      <path fill={PALE} d="M396 200 V88 h92 V200 Z M178 200 V78 L288 36 L398 78 V200 Z" />
      <path fill="none" stroke={DEEP} strokeWidth="2.5" d="M200 72 V200 M222 64 V200 M244 56 V200 M332 56 V200 M354 64 V200 M376 72 V200 M418 92 V200 M442 92 V200 M466 92 V200" />
      <path fill={DEEP} d="M168 78 L288 32 L408 78 v9 L288 41 L168 87 Z M392 82 h102 v8 H392 Z M280 22 h16 v12 h-16 Z" />
      <path fill={SKY} d="M274 56 h28 v18 h-28 Z" />
    </>
  ),
  // A school: a long row of windows, a porch and a flag
  school: (
    <>
      <path fill={PALE} d="M168 200 V58 H430 V200 Z M262 54 L299 28 L336 54 Z" />
      <path fill={DEEP} d="M161 52 h276 v8 H161 Z M462 200 V26 h4 V200 Z" />
      <path fill={BRICK} fillOpacity="0.75" d="M466 28 l30 9 l-30 9 Z" />
      <path
        fill={SKY}
        d="M182 68 h22 v20 h-22 Z M216 68 h22 v20 h-22 Z M250 68 h22 v20 h-22 Z M326 68 h22 v20 h-22 Z M360 68 h22 v20 h-22 Z M394 68 h22 v20 h-22 Z M293 43 a6 6 0 1 1 12 0 a6 6 0 1 1 -12 0 Z"
      />
    </>
  )
};
export type Scene = keyof typeof SCENES;

function Person({ x, scale, ground = GROUND }: { x: number; scale: number; ground?: number }) {
  const h = PERSON_FT * scale;
  return (
    <g fill={BRICK} transform={`translate(${x} ${ground}) scale(${h / 100})`}>
      <circle cx="0" cy="-92" r="8" />
      <path d="M-9 -82 h18 q5 0 5 5 v30 h-5 v-24 h-1 v71 h-7 v-40 h-2 v40 h-7 v-71 h-1 v24 h-5 v-30 q0 -5 5 -5 Z" />
    </g>
  );
}

// How far the wall goes below the ground line, so that it can move up a little without a gap under it
const BURIED = 14;

/**
 * The wavy top of the panels between two posts, as a path that goes to the right. It starts and ends in the
 * middle of a dip, so the wave is the same on both sides of a post, as on our real walls.
 */
function wave(width: number, crests: number, rise: number) {
  const p = width / crests;
  const crest = `q${p / 4} ${-rise} ${p / 2} 0`;
  const dip = `q${p / 4} ${rise / 2} ${p / 2} 0`;
  return `q${p / 8} 0 ${p / 4} ${-rise / 4} ${Array(crests).fill(crest).join(` ${dip} `)} q${p / 8} ${rise / 4} ${p / 4} ${rise / 4}`;
}

/** One run of 1 ft panels between two posts, at the full height of the drawing. */
function Bay({ x, width, scale, fill }: { x: number; width: number; scale: number; fill: string }) {
  const top = GROUND - TALLEST;
  const joints = Array.from({ length: Math.min(40, Math.ceil(TALLEST / scale) - 1) }, (_, i) => top + (i + 1) * scale);
  return (
    <>
      <path fill={fill} d={`M${x} ${GROUND + BURIED} V${top + 10} ${wave(width, width > 70 ? 3 : 2, 12)} V${GROUND + BURIED} Z`} />
      <path fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" d={joints.map((y) => `M${x} ${y} h${width}`).join(' ')} />
    </>
  );
}

function Gate({ x, width }: { x: number; width: number }) {
  const top = GROUND - TALLEST + 10;
  const gaps = Math.round(width / 9);
  const bars = Array.from({ length: gaps - 1 }, (_, i) => `M${x + ((i + 1) * width) / gaps} ${top} V${GROUND + BURIED}`);
  return <path fill="none" stroke={INK} strokeWidth="4" d={`M${x} ${GROUND + BURIED} V${top} h${width} V${GROUND + BURIED} ${bars.join(' ')}`} />;
}

interface WallDrawingProps {
  /** Feet. 0 means nothing is typed yet. */
  height: number;
  length: number;
  gate: boolean;
  label: string;
  colour?: WallColour;
  scene?: Scene;
}

/**
 * Side view of the visitor's wall. The height is to scale with the person, and the wall rises or sinks to it.
 * The length is only written, but a longer wall shows more posts.
 */
export function WallDrawing({ height, length, gate, label, colour = 'bare', scene }: WallDrawingProps) {
  const t = useStrings();
  const feet = height || 6;
  const tallest = Math.max(HIGHEST_WALL, feet);
  const scale = TALLEST / tallest;
  /** The wall is always drawn at full height. The part that is too much stands below the ground, out of sight. */
  const sunk = (tallest - feet) * scale;
  const bays = length > 600 ? 7 : length > 300 ? 6 : length > 150 ? 5 : length > 0 && length < 60 ? 3 : 4;
  const step = (RIGHT - LEFT) / bays;
  const gateBay = gate ? Math.floor(bays / 2) : -1;
  const { panel, post } = WALL_COLOURS[colour];
  const posts = Array.from({ length: bays + 1 }, (_, i) => LEFT + i * step);
  const text = { fill: INK, fontSize: 22, fontWeight: 700 };
  const top = GROUND - TALLEST;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="drawing"
      viewBox="0 0 520 266"
      role="img"
      aria-label={label}
      fontFamily="Mukta, sans-serif"
    >
      <rect width="520" height={GROUND + 1} fill={SKY} />
      <path fill="#fff" fillOpacity="0.7" d="M34 46 a9 9 0 0 1 5 -17 a15 15 0 0 1 28 -5 a12 12 0 0 1 19 8 a7 7 0 0 1 -1 14 Z" />
      {scene && (
        <g className="draw-scene" key={scene}>
          {SCENES[scene]}
        </g>
      )}
      <g className="draw-moving" style={{ transform: `translateY(${sunk}px)` }}>
        {posts.slice(0, -1).map((x, i) =>
          i === gateBay ? <Gate key={x} x={x + 9} width={step - 18} /> : <Bay key={x} x={x} width={step} scale={scale} fill={panel} />
        )}
        {posts.map((x) => (
          <rect key={x} x={x - 6} y={top - 4} width="12" height={TALLEST + BURIED} fill={post} stroke="rgba(0,0,0,0.25)" />
        ))}
        <path fill="none" stroke={INK} strokeWidth="2" d={`M132 ${top} V${GROUND + BURIED} M126 ${top} h12`} />
      </g>
      {/* Runs past the edge of the picture, so the sunk part of the wall never shows through its last line */}
      <rect y={GROUND} width="520" height="100" fill="#c3a980" />
      {posts.map((x) => (
        <path key={x} fill="none" stroke={INK} strokeOpacity="0.45" strokeDasharray="5 4" d={`M${x - 11} ${GROUND} v21 h22 v-21`} />
      ))}
      {gateBay >= 0 && <path stroke={INK} strokeWidth="4" d={`M${LEFT + gateBay * step + 7} ${GROUND - 2} h${step - 14}`} />}
      <path stroke={INK} strokeWidth="2" d={`M126 ${GROUND - 1} h12`} />
      <Person x={30} scale={scale} />
      <g className="draw-moving" style={{ transform: `translateY(${sunk / 2}px)` }}>
        <text {...text} x="121" y={(top + GROUND) / 2 + 7} textAnchor="end">
          {`${height || '?'} ${t.ft}`}
        </text>
      </g>
      <path fill="none" stroke={INK} strokeWidth="2" d={`M${LEFT} 233 H${RIGHT} M${LEFT} 227 v12 M${RIGHT} 227 v12`} />
      <text {...text} x={(LEFT + RIGHT) / 2} y="259" textAnchor="middle">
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

/** The wall that runs along the foot of every page. One post always stands in the middle of the screen. */
export function WallEnd() {
  return (
    <div className="wall-end" aria-hidden="true">
      <svg width="100%" height="132">
        <defs>
          {/* One post and the panels to its right. The post is 16 wide, so it starts 8 before the middle. */}
          <pattern id="wall-end" x="-8" width="196" height="132" patternUnits="userSpaceOnUse">
            <path className="draw-panel" d={`M16 132 V33 ${wave(180, 4, 20)} V132 Z`} />
            <path className="draw-joint" d="M16 54 H196 M16 80 H196 M16 106 H196" />
            <path className="draw-groove" d="M17.5 36 V132 M194.5 36 V132" />
            <path className="draw-post" d="M0.5 133 V13 q0 -5 5 -5 h5 q5 0 5 5 V133 Z" />
          </pattern>
        </defs>
        {/* Inside this one, 0 is the middle of the screen */}
        <svg x="50%" overflow="visible">
          <rect x="-50%" width="100%" height="132" fill="url(#wall-end)" />
        </svg>
      </svg>
    </div>
  );
}
