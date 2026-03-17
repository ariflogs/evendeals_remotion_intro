import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Scene1_TheDream } from "./scenes/Scene1_TheDream";
import { Scene2_TheProblem } from "./scenes/Scene2_TheProblem";
import { Scene3_TheRealization } from "./scenes/Scene3_TheRealization";
import { Scene4_TheSolution } from "./scenes/Scene4_TheSolution";
import { Scene5_TheProtection } from "./scenes/Scene5_TheProtection";
import { Scene6_TheResult } from "./scenes/Scene6_TheResult";

export const MyComposition = () => {
  return (
    <AbsoluteFill>
      {/* Background Audio */}
      <Audio src={staticFile("evendeals_audio.mp3")} />

      {/* Scene 1: The Dream (0-10s) */}
      <Sequence from={0} durationInFrames={300}>
        <Scene1_TheDream />
      </Sequence>

      {/* Scene 2: The Problem (10-25s) */}
      <Sequence from={300} durationInFrames={450}>
        <Scene2_TheProblem />
      </Sequence>

      {/* Scene 3: The Realization (25-32s) */}
      <Sequence from={750} durationInFrames={210}>
        <Scene3_TheRealization />
      </Sequence>

      {/* Scene 4: The Solution (32-44s) */}
      <Sequence from={960} durationInFrames={360}>
        <Scene4_TheSolution />
      </Sequence>

      {/* Scene 5: The Protection (44-54s) */}
      <Sequence from={1320} durationInFrames={300}>
        <Scene5_TheProtection />
      </Sequence>

      {/* Scene 6: The Result (54-65s) */}
      <Sequence from={1620} durationInFrames={330}>
        <Scene6_TheResult />
      </Sequence>
    </AbsoluteFill>
  );
};
