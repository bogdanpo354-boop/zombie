import React from "react";
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Grandma, H, Hut, Maxim, Stars, Sunflower, Train, W, Zombie} from "./parts";

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: "absolute", top: 0, left: 0}}>
    {children}
  </svg>
);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const Label: React.FC<{text: string; top?: number}> = ({text, top = 150}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      textAlign: "center",
      color: "#e8e8e8",
      fontSize: 54,
      letterSpacing: 8,
      textTransform: "uppercase",
      opacity: 0.85,
    }}
  >
    {text}
  </div>
);

/* ---------- 1. Title (0 – 3.2 s) ---------- */
export const SceneTitle: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f - 6, fps, config: {damping: 12}});
  return (
    <AbsoluteFill>
      <Svg>
        <defs>
          <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a0707" />
            <stop offset="1" stopColor="#07070f" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gA)" />
        <Stars h={900} />
        <circle cx={820} cy={430} r={150} fill="#b3201f" opacity={0.85} />
        <rect x={0} y={1180} width={W} height={740} fill="#050508" />
        <rect x={0} y={1180} width={W} height={10} fill="#3a3a44" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={W / 2 + (i - 3) * 60} y1={1190} x2={W / 2 + (i - 3) * 420} y2={H} stroke="#15151c" strokeWidth={6} />
        ))}
        <Train x={-1300 + f * 14} y={990} cars={3} f={f} />
      </Svg>
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#fff",
          fontSize: 150,
          lineHeight: 1.05,
          textTransform: "uppercase",
          transform: `scale(${0.6 + 0.4 * pop})`,
          opacity: pop,
          textShadow: "0 0 40px #ff2a2a, 0 8px 0 #7a0c0c",
        }}
      >
        Последний
        <br />
        поезд
        <br />
        на Львов
      </div>
      <Label text="Зомби-апокалипсис" top={1560} />
    </AbsoluteFill>
  );
};

/* ---------- 2. Kyiv metro (3.2 – 10.2 s) ---------- */
export const SceneMetro: React.FC = () => {
  const f = useCurrentFrame();
  const panic = f >= 169;
  const tunnel = Array.from({length: 9}).map((_, i) => {
    const k = Math.pow(0.78, i);
    return {w: 1300 * k, h: 1500 * k, i};
  });
  const redPulse = panic ? 0.12 + 0.12 * Math.abs(Math.sin(f / 5)) : 0;
  const people = [120, 230, 340, 450, 560];
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#070d0b" />
        {tunnel.map(({w, h, i}) => (
          <rect key={i} x={540 - w / 2} y={680 - h / 2} width={w} height={h} fill={i % 2 ? "#0f1f1a" : "#0b1713"} stroke="#1b3a30" strokeWidth={3} />
        ))}
        {tunnel.slice(0, 7).map(({w, h, i}) => {
          const flick = random(`lamp${i}${Math.floor(f / 3)}`) > 0.15 || panic ? 1 : 0.2;
          return <circle key={`l${i}`} cx={540} cy={680 - h / 2 + 40 * Math.pow(0.78, i)} r={22 * Math.pow(0.78, i)} fill="#d8ffe9" opacity={flick * 0.9} />;
        })}
        <polygon points="0,1250 1080,1250 700,830 380,830" fill="#16221e" />
        <rect x={0} y={1250} width={W} height={670} fill="#0a1210" />
        <rect x={0} y={1240} width={W} height={14} fill="#e0c43a" opacity={0.7} />
        {/* commuters */}
        {people.map((px, i) => {
          const runX = panic ? (f - 169) * (14 + i * 2) : 0;
          const x = px + runX;
          const cough = i === 2 && !panic && f > 75;
          const sh = cough ? Math.sin(f * 1.8) * 7 : 0;
          return (
            <g key={i} transform={`translate(${x + sh} 1180)`}>
              <rect x={-26} y={-130} width={52} height={120} rx={20} fill={cough ? "#40523f" : "#1c2a35"} />
              <circle cx={0} cy={-160} r={26} fill={cough ? "#7f9a6b" : "#c9a98a"} />
              <rect x={-18} y={-10} width={14} height={70} rx={6} fill="#10181e" />
              <rect x={4} y={-10} width={14} height={70} rx={6} fill="#10181e" />
            </g>
          );
        })}
        {f > 75 &&
          Array.from({length: 10}).map((_, i) => {
            const t = ((f - 75 + i * 9) % 90) / 90;
            return <circle key={i} cx={340 + Math.sin(i * 3 + f / 9) * 40 + t * 60} cy={1010 - t * 260} r={14 + t * 36} fill="#6fcf4a" opacity={0.5 * (1 - t)} />;
          })}
        <rect width={W} height={H} fill="#ff1a1a" opacity={redPulse} />
      </Svg>
      <Label text="Киев · метро · вторник" />
    </AbsoluteFill>
  );
};

/* ---------- 3. Train + zombies at the platforms (10.2 – 26.6 s) ---------- */
export const SceneTrain: React.FC = () => {
  const f = useCurrentFrame();
  const zAlpha = clamp01((f - 120) / 40);
  const lamps = [0, 1, 2, 3, 4];
  const lampX = (i: number) => ((i * 320 - f * 9) % 1600 + 1600) % 1600 - 250;
  return (
    <AbsoluteFill>
      <Svg>
        <defs>
          <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c1033" />
            <stop offset="1" stopColor="#3a1730" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="#07060c" />
        {/* window view */}
        <rect x={90} y={260} width={900} height={840} rx={40} fill="url(#gC)" />
        <g opacity={0.9}>
          <rect x={90} y={880} width={900} height={220} fill="#0e0b16" />
          {lamps.map((i) => (
            <g key={i}>
              <rect x={lampX(i)} y={500} width={14} height={380} fill="#222" />
              <circle cx={lampX(i) + 7} cy={500} r={46} fill="#ff9a3c" opacity={0.35} />
              <circle cx={lampX(i) + 7} cy={500} r={14} fill="#ffcf86" />
            </g>
          ))}
          <g opacity={zAlpha}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = ((i * 330 + 800 - f * (3 + (i % 3))) % 1500 + 1500) % 1500 - 250;
              return <Zombie key={i} x={x} y={820 + (i % 2) * 40} s={0.9 + (i % 3) * 0.12} phase={i * 1.7} speed={0.2} />;
            })}
          </g>
          <rect x={0} y={0} width={W} height={H} fill="none" />
        </g>
        {/* window frame */}
        <rect x={90} y={260} width={900} height={840} rx={40} fill="none" stroke="#11131a" strokeWidth={46} />
        <rect x={470} y={260} width={30} height={840} fill="#11131a" />
        {/* passengers (foreground) */}
        <rect x={0} y={1130} width={W} height={790} fill="#0b0a12" />
        {[140, 340, 560, 760, 930].map((x, i) => (
          <g key={i} transform={`translate(${x} ${1190 + Math.sin(f / 14 + i) * 5})`}>
            <rect x={-60} y={0} width={120} height={200} rx={50} fill="#171424" />
            <circle cx={0} cy={-20} r={48} fill="#1f1b30" />
          </g>
        ))}
      </Svg>
      <Label text="→ на запад" top={110} />
    </AbsoluteFill>
  );
};

/* ---------- 4. Stopped train in the fields (26.6 – 32.1 s) ---------- */
export const SceneFields: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Svg>
        <defs>
          <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#050a1c" />
            <stop offset="1" stopColor="#1b2a3d" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gD)" />
        <Stars h={800} />
        <circle cx={250} cy={360} r={120} fill="#e9ecf5" opacity={0.92} />
        <circle cx={210} cy={330} r={22} fill="#c9cddb" />
        <circle cx={290} cy={400} r={16} fill="#c9cddb" />
        <rect x={0} y={1030} width={W} height={890} fill="#0c140c" />
        <rect x={0} y={1020} width={W} height={14} fill="#2a3a20" />
        <rect x={0} y={1030} width={W} height={10} fill="#3a3a44" />
        <Train x={150} y={840} cars={2} f={f} offAt={108} />
        {[100, 460, 900].map((x) => (
          <g key={x}>
            <rect x={x} y={640} width={10} height={390} fill="#111" />
            <rect x={x - 50} y={670} width={110} height={8} fill="#111" />
          </g>
        ))}
        <ellipse cx={540} cy={1120} rx={900} ry={90} fill="#8fa3b8" opacity={0.08 + 0.04 * Math.sin(f / 20)} />
      </Svg>
      <Label text="Под Винницей" />
    </AbsoluteFill>
  );
};

/* ---------- 5. Sunflowers turn (32.1 – 41.2 s) ---------- */
export const SceneSunflowers: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    {y: 760, s: 0.4, xs: [60, 230, 400, 570, 740, 910]},
    {y: 960, s: 0.65, xs: [90, 330, 570, 810, 1010]},
    {y: 1180, s: 0.95, xs: [120, 900]},
  ];
  let idx = 0;
  return (
    <AbsoluteFill>
      <Svg>
        <defs>
          <linearGradient id="gE" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#090a1c" />
            <stop offset="1" stopColor="#24202a" />
          </linearGradient>
          <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#fff6c8" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gE)" />
        <Stars h={500} />
        <rect x={0} y={700} width={W} height={1220} fill="#0d130b" />
        {rows.map((row) =>
          row.xs.map((x) => {
            const i = idx++;
            const turn = clamp01((f - 165 - i * 3) / 35);
            return <Sunflower key={`${row.y}-${x}`} x={x} y={row.y} s={row.s} turn={turn} i={i} />;
          })
        )}
        <polygon points="560,1230 330,640 790,640" fill="url(#beam)" />
        <Maxim x={540} y={1170} s={1.25} flashlight />
      </Svg>
    </AbsoluteFill>
  );
};

/* ---------- 6. The run (41.2 – 46.0 s) ---------- */
export const SceneRun: React.FC = () => {
  const f = useCurrentFrame();
  const sx = Math.sin(f * 1.7) * 6;
  const sy = Math.cos(f * 2.3) * 8;
  const stalks = (speed: number, y: number, s: number, gap: number) =>
    Array.from({length: 7}).map((_, i) => {
      const x = ((i * gap - f * speed) % (gap * 7) + gap * 7) % (gap * 7) - gap;
      return <Sunflower key={`${y}-${i}`} x={x} y={y} s={s} turn={1} i={i} />;
    });
  return (
    <AbsoluteFill>
      <Svg>
        <defs>
          <linearGradient id="gF" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#12061a" />
            <stop offset="1" stopColor="#3a0f1a" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gF)" />
        <circle cx={800} cy={360} r={130} fill="#b3201f" opacity={0.8} />
        <rect x={0} y={800} width={W} height={1120} fill="#0b0f08" />
        <g transform={`translate(${sx} ${sy})`}>
          {stalks(14, 880, 0.5, 220)}
          {stalks(26, 1060, 0.8, 300)}
          <rect x={0} y={1200} width={W} height={720} fill="#17120d" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Zombie key={i} x={-40 + (i % 4) * 95 + (f * 2) % 20} y={1090 + (i % 2) * 60 - 60} s={1.3 + (i % 3) * 0.2} phase={i * 1.3} speed={0.55} />
          ))}
          <Maxim x={720} y={1060} s={2.3} run speed={0.8} />
          {Array.from({length: 8}).map((_, i) => {
            const t = ((f + i * 7) % 30) / 30;
            return <circle key={i} cx={560 - t * 140} cy={1215 - t * 50} r={10 + t * 26} fill="#8a7d6a" opacity={0.4 * (1 - t)} />;
          })}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

/* ---------- 7. The hata and grandma (46.0 – 62.9 s) ---------- */
export const SceneHut: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 120], [0.35, 1], {extrapolateRight: "clamp"});
  const open = clamp01((f - 120) / 14);
  const mx = interpolate(f, [40, 185], [-160, 540], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const mAlpha = f < 185 ? 1 : clamp01(1 - (f - 185) / 10);
  const gAlpha = clamp01((f - 125) / 8);
  const far = clamp01((f - 330) / 60);
  return (
    <AbsoluteFill>
      <Svg>
        <defs>
          <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#060818" />
            <stop offset="1" stopColor="#1a2433" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gG)" />
        <Stars h={560} />
        <circle cx={880} cy={300} r={90} fill="#e9ecf5" opacity={0.9} />
        <rect x={0} y={1180} width={W} height={740} fill="#0d150c" />
        <g transform={`translate(540 1180) scale(${zoom}) translate(-540 -1180)`}>
          <Hut base={1180} doorOpen={open}>
            <g opacity={gAlpha}>
              <Grandma x={540} y={1350} s={1.0} />
            </g>
          </Hut>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i}>
              <rect x={i * 170 - 20} y={1190} width={22} height={110} fill="#6a4a28" />
              <polygon points={`${i * 170 - 20},1190 ${i * 170 - 9},1170 ${i * 170 + 2},1190`} fill="#6a4a28" />
            </g>
          ))}
          <rect x={0} y={1215} width={W} height={12} fill="#6a4a28" />
        </g>
        <g opacity={far}>
          {[0, 1, 2].map((i) => (
            <Zombie key={i} x={40 + i * 60 + Math.sin(f / 30) * 8} y={1160} s={0.55} phase={i} speed={0.18} />
          ))}
        </g>
        <g opacity={mAlpha}>
          <Maxim x={mx} y={1230} s={1.0} run={f < 185} speed={0.7} />
        </g>
        {f < 80 && <circle cx={540} cy={1060} r={8 + 4 * Math.sin(f)} fill="#ffcb6b" opacity={0.9} />}
      </Svg>
    </AbsoluteFill>
  );
};

/* ---------- 8. Door slams, zombies stop at the gate (62.9 – 72.8 s) ---------- */
export const SceneDoor: React.FC = () => {
  const f = useCurrentFrame();
  const open = 1 - clamp01(f / 10);
  const steam = (i: number) => {
    const t = ((f + i * 20) % 80) / 80;
    return <circle key={i} cx={330 + Math.sin(t * 6 + i) * 20} cy={1010 - t * 120} r={10 + t * 22} fill="#fff" opacity={0.3 * (1 - t)} />;
  };
  const finals = [
    {x: 60, row: 0}, {x: 130, row: 1}, {x: 200, row: 0}, {x: 270, row: 1}, {x: 335, row: 0},
    {x: 95, row: 2}, {x: 165, row: 2}, {x: 235, row: 2}, {x: 300, row: 1}, {x: 25, row: 1},
  ];
  return (
    <AbsoluteFill>
      <Svg>
        <defs>
          <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#04050f" />
            <stop offset="1" stopColor="#141e2c" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#gH)" />
        <Stars h={560} />
        <circle cx={880} cy={300} r={90} fill="#e9ecf5" opacity={0.9} />
        <rect x={0} y={1180} width={W} height={740} fill="#0b120a" />
        <Hut base={1180} doorOpen={open} glow={1.2} />
        {[0, 1, 2].map(steam)}
        {/* garlic and dill on the wall */}
        {[640, 690, 740].map((x, i) => (
          <g key={x}>
            <rect x={x} y={850} width={3} height={50} fill="#4a6a2a" />
            <circle cx={x + 1} cy={908 + i * 4} r={11} fill="#efe9d2" />
          </g>
        ))}
        {/* zombies walking in from the field, then stopping at the gate */}
        {finals.map((z, i) => {
          const start = 40 + i * 9;
          const end = 190;
          const p = clamp01((f - start) / (end - start));
          const x = interpolate(p, [0, 1], [-380 - i * 40, z.x]);
          const moving = p > 0 && p < 1;
          const s = 1.15 + z.row * 0.12;
          const y = 1260 + z.row * 70 - 60 * s;
          return <Zombie key={i} x={x} y={y} s={s} phase={i * 1.9} speed={moving ? 0.3 : 0.04} color={i % 2 ? "#2b3a2a" : "#34402c"} />;
        })}
        {/* fence + gate */}
        {Array.from({length: 18}).map((_, i) => (
          <g key={i}>
            <rect x={i * 62 + 4} y={1235} width={22} height={125} fill="#6a4a28" />
            <polygon points={`${i * 62 + 4},1235 ${i * 62 + 15},1215 ${i * 62 + 26},1235`} fill="#6a4a28" />
          </g>
        ))}
        <rect x={0} y={1280} width={W} height={12} fill="#55391d" />
        <rect x={0} y={1320} width={W} height={12} fill="#55391d" />
      </Svg>
    </AbsoluteFill>
  );
};

/* ---------- 9. The end (72.8 – 74.4 s) ---------- */
export const SceneEnd: React.FC = () => {
  const f = useCurrentFrame();
  const a = clamp01(f / 14);
  return (
    <AbsoluteFill style={{background: "#050505", alignItems: "center", justifyContent: "center"}}>
      <div
        style={{
          color: "#e01616",
          fontSize: 128,
          lineHeight: 1.1,
          textAlign: "center",
          textTransform: "uppercase",
          opacity: a,
          transform: `scale(${0.9 + 0.1 * a})`,
          textShadow: "0 0 36px #ff2a2a",
        }}
      >
        Конец
        <br />
        первой
        <br />
        серии
      </div>
    </AbsoluteFill>
  );
};
