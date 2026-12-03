import React from "react";
import {Composition} from "remotion";
import {FPS, TOTAL_FRAMES, Video} from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition id="Zombie" component={Video} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
);
