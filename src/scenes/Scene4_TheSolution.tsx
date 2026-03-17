import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { TextOverlay } from "../components/TextOverlay";
import { StatCard } from "../components/StatCard";

export const Scene4_TheSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo intro
  const logoScale = spring({
    frame,
    fps,
    config: {
      damping: 15,
      stiffness: 80,
    },
  });

  const logoOpacity = interpolate(frame, [0, 20, 80, 100], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Product screenshots carousel
  const screenshot1Opacity = interpolate(frame, [100, 120, 280, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const screenshot2Opacity = interpolate(frame, [220, 240, 280, 300], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const screenshot3Opacity = interpolate(frame, [300, 320], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="bg-white">
      {/* Logo intro */}
      {frame < 100 && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
        >
          <div className="text-center">
            <Img
              src={staticFile("/images/evendeals_home.png")}
              className="w-[800px] h-[480px] mt-6 mx-auto border border-black rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Screenshot 1: Home/Dashboard */}
      {frame >= 100 && frame < 300 && (
        <div
          className="absolute inset-0 flex items-center justify-center p-16"
          style={{ opacity: screenshot1Opacity }}
        >
          <div className="relative w-full h-full flex flex-col items-center justify-center gap-6">
            {/* Spain - appears first */}
            <div
              className="w-[500px] bg-red-400 text-white px-6 py-2 rounded-full font-medium text-xl text-center border border-black"
              style={{
                opacity: interpolate(frame - 100, [0, 15], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(frame - 100, [0, 15], [20, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
              }}
            >
              🇧🇪 20% OFF for Spain
            </div>

            {/* Brazil - appears 0.5s later (15 frames at 30fps) */}
            <div
              className="w-[500px] bg-green-500 text-white px-6 py-2 rounded-full font-medium text-xl text-center border border-black"
              style={{
                opacity: interpolate(frame - 100, [15, 30], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(frame - 100, [15, 30], [20, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
              }}
            >
              🇧🇷 40% OFF for Brazil
            </div>

            {/* India - appears 0.5s after Brazil (30 frames total) */}
            <div
              className="w-[500px] bg-orange-400 text-white px-6 py-2 rounded-full font-medium text-xl text-center border border-black"
              style={{
                opacity: interpolate(frame - 100, [30, 45], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(frame - 100, [30, 45], [20, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
              }}
            >
              🇮🇳 50% OFF for India
            </div>
          </div>
        </div>
      )}

      {/* Screenshot 2: Setup PPP */}
      {frame >= 300 && (
        <div
          className="absolute inset-0 flex items-center justify-center p-16"
          style={{ opacity: screenshot3Opacity }}
        >
          <div
            className="relative"
            style={{
              transform: `scale(${spring({
                frame: frame - 300,
                fps,
                config: { damping: 20 },
              })})`,
            }}
          >
            <Img
              src={staticFile("/images/evendeals_setup_ppp.png")}
              className="rounded-xl shadow-2xl max-h-[500px] border-4 border-gray-200"
            />
          </div>
        </div>
      )}

      {/* Stats overlay */}
      {frame >= 140 && frame < 300 && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-wrap justify-center">
          <StatCard stat="191" label="Countries" startFrame={140} delay={0} />
          <StatCard stat="10" label="PPP Tiers" startFrame={140} delay={10} />
          <StatCard stat="2 min" label="Setup" startFrame={140} delay={20} />
        </div>
      )}

      {/* Narration */}
      <TextOverlay
        text="Evendeals detects where your visitor is from"
        startFrame={0}
        endFrame={90}
        position="top"
        size="md"
      />
      <TextOverlay
        text="and shows them a fair, local discount — automatically."
        startFrame={90}
        endFrame={180}
        position="top"
        size="md"
      />
      <TextOverlay
        text="191 countries. 10 purchasing power tiers."
        startFrame={180}
        endFrame={270}
        position="top"
        size="md"
      />
      {/* <TextOverlay
        text=""
        startFrame={270}
        endFrame={360}
        position="top"
        size="md"
      /> */}
    </AbsoluteFill>
  );
};
