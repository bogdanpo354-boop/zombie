import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {loadFont} from "@remotion/google-fonts/Oswald";
import {captions, sceneStarts, TOTAL_SECONDS} from "./captions";
import {SceneDoor, SceneEnd, SceneFields, SceneHut, SceneMetro, SceneRun, SceneSunflowers, SceneTitle, SceneTrain} from "./scenes";

const {fontFamily} = loadFont("normal", {weights: ["700"], subsets: ["cyrillic", "latin"]});

export const FPS = 30;
export const TOTAL_FRAMES = Math.ceil(TOTAL_SECONDS * FPS);

const scenes = [SceneTitle, SceneMetro, SceneTrain, SceneFields, SceneSunflowers, SceneRun, SceneHut, SceneDoor, SceneEnd];

/** Quick dip from black at the start of every scene, plus a short dip at the end. */
const SceneWrap: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 6, len - 4, len], [0, 1, 1, 0.2], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const cap = captions.find((c) => t >= c.from && t < c.to);
  if (!cap) return null;
  const local = f - Math.round(cap.from * fps);
  const pop = spring({frame: local, fps, config: {damping: 14, stiffness: 160}});
  const dialogue = cap.text.startsWith("—");
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom: 470, // keeps text clear of Shorts/Reels/TikTok UI
        textAlign: "center",
        fontFamily,
        fontSize: 66,
        lineHeight: 1.18,
        color: dialogue ? "#ffe066" : "#ffffff",
        opacity: interpolate(pop, [0, 1], [0, 1]),
        transform: `translateY(${(1 - pop) * 30}px) scale(${0.94 + 0.06 * pop})`,
        textShadow: "0 0 6px #000, 0 4px 0 #000, 0 0 24px rgba(0,0,0,.9)",
        WebkitTextStroke: "3px rgba(0,0,0,.85)",
        paintOrder: "stroke fill",
      }}
    >
      {cap.text}
    </div>
  );
};

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{background: "#000", fontFamily}}>
      <Audio src={staticFile("voice.mp3")} />
      {scenes.map((Scene, i) => {
        const from = Math.round(sceneStarts[i] * FPS);
        const to = i + 1 < sceneStarts.length ? Math.round(sceneStarts[i + 1] * FPS) : TOTAL_FRAMES;
        return (
          <Sequence key={i} from={from} durationInFrames={to - from}>
            <SceneWrap len={to - from}>
              <Scene />
            </SceneWrap>
          </Sequence>
        );
      })}
      <Captions />
    </AbsoluteFill>
  );
};
