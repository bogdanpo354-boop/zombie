import React from "react";
import {random, useCurrentFrame} from "remotion";

export const W = 1080;
export const H = 1920;

export const Stars: React.FC<{count?: number; h?: number}> = ({count = 70, h = 1000}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: count}).map((_, i) => (
        <circle
          key={i}
          cx={random(`sx${i}`) * W}
          cy={random(`sy${i}`) * h}
          r={1 + random(`sr${i}`) * 2.2}
          fill="#fff"
          opacity={0.35 + 0.65 * Math.abs(Math.sin(f / 18 + i))}
        />
      ))}
    </g>
  );
};

/** Zombie: hip at (0,0), feet at y = 60 * s */
export const Zombie: React.FC<{
  x: number;
  y: number;
  s?: number;
  phase?: number;
  speed?: number;
  color?: string;
  flip?: boolean;
}> = ({x, y, s = 1, phase = 0, speed = 0.25, color = "#2b3a2a", flip = false}) => {
  const f = useCurrentFrame();
  const t = f * speed + phase;
  const sw = Math.sin(t) * 22;
  const bob = Math.abs(Math.sin(t)) * -5;
  const armWob = Math.sin(t * 0.7) * 5;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
      <g transform={`rotate(${sw})`}>
        <rect x={-9} y={0} width={16} height={60} rx={7} fill={color} />
      </g>
      <g transform={`rotate(${-sw})`}>
        <rect x={-7} y={0} width={16} height={60} rx={7} fill="#233022" />
      </g>
      <rect x={-22} y={-70} width={44} height={76} rx={14} fill={color} transform="rotate(6 0 -30)" />
      <g transform={`rotate(${armWob} 0 -55)`}>
        <rect x={4} y={-62} width={58} height={11} rx={5} fill="#7f9a6b" />
        <rect x={4} y={-48} width={52} height={11} rx={5} fill="#6f8a5d" />
      </g>
      <circle cx={4} cy={-92} r={20} fill="#7f9a6b" />
      <circle cx={-3} cy={-96} r={4} fill="#ff3030" />
      <circle cx={12} cy={-96} r={4} fill="#ff3030" />
      <rect x={-2} y={-84} width={14} height={4} rx={2} fill="#2a1010" />
    </g>
  );
};

/** Hero Maxim: hip at (0,0), feet at y = 70 * s */
export const Maxim: React.FC<{
  x: number;
  y: number;
  s?: number;
  run?: boolean;
  speed?: number;
  flashlight?: boolean;
}> = ({x, y, s = 1, run = false, speed = 0.45, flashlight = false}) => {
  const f = useCurrentFrame();
  const t = f * speed;
  const sw = run ? Math.sin(t) * 42 : 0;
  const bob = run ? Math.abs(Math.sin(t)) * -8 : 0;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <g transform={`rotate(${sw})`}>
        <rect x={-9} y={0} width={17} height={70} rx={8} fill="#26314d" />
      </g>
      <g transform={`rotate(${-sw})`}>
        <rect x={-8} y={0} width={17} height={70} rx={8} fill="#1d2640" />
      </g>
      <g transform={`rotate(${-sw * 0.8} 0 -62)`}>
        <rect x={-8} y={-66} width={14} height={58} rx={7} fill="#2c63c9" />
      </g>
      <rect x={-24} y={-82} width={48} height={86} rx={16} fill="#2f6bd6" />
      <g transform={`rotate(${sw * 0.8} 0 -62)`}>
        <rect x={-6} y={-66} width={14} height={58} rx={7} fill="#2c63c9" />
        {flashlight && <rect x={0} y={-14} width={26} height={11} rx={3} fill="#bfc4cc" />}
      </g>
      <circle cx={0} cy={-110} r={25} fill="#f1c9a0" />
      <path d="M-26 -112 Q-24 -142 2 -140 Q26 -140 26 -112 Q10 -126 -26 -112Z" fill="#3a2a1d" />
      <circle cx={8} cy={-108} r={3} fill="#222" />
    </g>
  );
};

export const Train: React.FC<{
  x: number;
  y: number;
  cars?: number;
  f?: number;
  offAt?: number;
}> = ({x, y, cars = 3, f = 0, offAt = 1e9}) => {
  const items: React.ReactNode[] = [];
  let n = 0;
  for (let c = 0; c < cars; c++) {
    const cx = x + c * 390;
    items.push(<rect key={`b${c}`} x={cx} y={y} width={380} height={190} rx={14} fill="#1b1f2b" />);
    items.push(<rect key={`s${c}`} x={cx} y={y + 128} width={380} height={14} fill="#a22" />);
    for (let w = 0; w < 5; w++) {
      const idx = n++;
      const lit = f < offAt + idx * 4;
      items.push(
        <rect
          key={`w${c}-${w}`}
          x={cx + 22 + w * 70}
          y={y + 30}
          width={52}
          height={60}
          rx={8}
          fill={lit ? "#ffd36b" : "#10131a"}
          opacity={lit ? 0.75 + 0.25 * Math.sin(f / 3 + idx) : 1}
        />
      );
    }
    [40, 90, 290, 340].forEach((wx, k) =>
      items.push(<circle key={`wh${c}-${k}`} cx={cx + wx} cy={y + 200} r={18} fill="#0a0a0a" />)
    );
  }
  return <g>{items}</g>;
};

export const Sunflower: React.FC<{
  x: number;
  y: number;
  s: number;
  turn: number;
  i: number;
}> = ({x, y, s, turn, i}) => {
  const f = useCurrentFrame();
  const stalkH = 300 * s;
  const sx = 0.2 + 0.8 * turn;
  const droop = (1 - turn) * 40;
  const wob = Math.sin(f / 10 + i) * 3;
  return (
    <g>
      <path
        d={`M${x} ${y} Q${x + 20 * s} ${y - stalkH / 2} ${x} ${y - stalkH}`}
        stroke="#1d2a14"
        strokeWidth={14 * s}
        fill="none"
      />
      <ellipse cx={x - 34 * s} cy={y - stalkH * 0.45} rx={42 * s} ry={13 * s} fill="#1d2a14" transform={`rotate(-25 ${x} ${y - stalkH * 0.45})`} />
      <g transform={`translate(${x} ${y - stalkH}) rotate(${droop + wob}) scale(${sx} 1)`}>
        {Array.from({length: 14}).map((_, k) => (
          <ellipse key={k} cx={0} cy={-62 * s} rx={20 * s} ry={46 * s} fill="#2b2210" transform={`rotate(${(k * 360) / 14})`} />
        ))}
        <circle r={52 * s} fill="#0f0a05" />
        {turn > 0.8 && (
          <>
            <circle cx={-18 * s} cy={-6 * s} r={7 * s} fill="#ff2a2a" />
            <circle cx={18 * s} cy={-6 * s} r={7 * s} fill="#ff2a2a" />
          </>
        )}
      </g>
    </g>
  );
};

export const Grandma: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-42 0 L-30 -120 L30 -120 L42 0Z" fill="#6b2a2a" />
    <rect x={-26} y={-100} width={52} height={70} rx={8} fill="#e8dcc0" opacity={0.9} />
    <rect x={-48} y={-132} width={20} height={68} rx={9} fill="#8a3a3a" />
    <rect x={28} y={-132} width={20} height={68} rx={9} fill="#8a3a3a" />
    <circle cx={0} cy={-156} r={28} fill="#e6bf9a" />
    <path d="M-34 -150 Q-30 -196 0 -192 Q32 -196 34 -150 Q20 -166 0 -164 Q-20 -166 -34 -150Z" fill="#c0392b" />
    <circle cx={-9} cy={-154} r={3} fill="#222" />
    <circle cx={9} cy={-154} r={3} fill="#222" />
    <rect x={44} y={-250} width={10} height={190} rx={4} fill="#3a3a3a" transform="rotate(8 49 -60)" />
    <path d="M42 -252 Q58 -270 74 -250" stroke="#3a3a3a" strokeWidth={8} fill="none" />
  </g>
);

/** Ukrainian hata. base = y of the ground line. */
export const Hut: React.FC<{
  base: number;
  doorOpen: number; // 0 closed .. 1 open
  glow?: number;
  children?: React.ReactNode;
}> = ({base, doorOpen, glow = 1, children}) => {
  const f = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.sin(f / 4) * Math.cos(f / 7);
  const g = glow * flick;
  return (
    <g transform={`translate(0 ${base - 1350})`}>
      <ellipse cx={540} cy={1180} rx={520} ry={300} fill="#ffb347" opacity={0.12 * g} />
      <rect x={190} y={950} width={700} height={400} fill="#8a8672" />
      <rect x={190} y={1290} width={700} height={60} fill="#5d5a4b" />
      <polygon points="140,985 540,690 940,985 900,1015 180,1015" fill="#8f6c2c" />
      <polygon points="140,985 540,690 940,985 930,995 540,712 150,995" fill="#b08a3e" opacity={0.6} />
      {[260, 680].map((wx) => (
        <g key={wx}>
          <rect x={wx - 14} y={1066} width={168} height={158} rx={6} fill="#2d5a9e" />
          <rect x={wx} y={1080} width={140} height={130} fill={`rgba(255,200,97,${0.55 + 0.45 * g})`} />
          <rect x={wx + 66} y={1080} width={8} height={130} fill="#2d5a9e" />
          <rect x={wx} y={1140} width={140} height={8} fill="#2d5a9e" />
        </g>
      ))}
      <rect x={470} y={1120} width={140} height={230} rx={6} fill="#2d5a9e" />
      <rect x={480} y={1130} width={120} height={220} fill={`rgba(255,190,90,${0.35 + 0.5 * doorOpen})`} />
      {children}
      <rect x={480} y={1130} width={120 * (1 - doorOpen)} height={220} fill="#5b3a1e" />
      <rect x={480} y={1130} width={120 * (1 - doorOpen)} height={220} fill="none" stroke="#3a240f" strokeWidth={5} />
    </g>
  );
};
