import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { TextOverlay } from "../components/TextOverlay";

const launchImages = [
  "/images/launch_1.png",
  "/images/launch_2.png",
  "/images/launch_3.png",
  "/images/launch_4.png",
  "/images/launch_5.png",
];

export const Scene1_TheDream: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tweet images sequence (0-120 frames = 0-4 seconds)
  // Each image shows for 0.8 seconds (24 frames)
  const currentImageIndex = Math.floor(frame / 24);
  const shouldShowImages = frame < 120;

  // Image fade transition
  const imageOpacity = interpolate(
    frame % 24,
    [0, 4, 20, 24],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Confetti particles (shifted by 120 frames)
  const confettiParticles = Array.from({ length: 30 }, (_, i) => {
    const adjustedFrame = frame - 120;
    if (adjustedFrame < 0) return null;

    const startY = spring({
      frame: adjustedFrame - i * 2,
      fps,
      config: {
        damping: 20,
        mass: 0.5 + Math.random(),
      },
    });

    const x = 20 + (i * 60) % 1280;
    const rotation = adjustedFrame * (2 + i % 5);
    const color = ["#16a34a", "#22c55e", "#4ade80"][i % 3];

    return (
      <div
        key={i}
        className="absolute w-3 h-3 rounded-sm"
        style={{
          left: `${x}px`,
          top: `${-50 + startY * 400}px`,
          transform: `rotate(${rotation}deg)`,
          backgroundColor: color,
          opacity: interpolate(adjustedFrame, [0, 30, 150, 180], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    );
  });

  // Laptop illustration (shifted by 120 frames)
  const laptopScale = spring({
    frame: frame - 120,
    fps,
    config: {
      damping: 15,
    },
  });

  // Notification pops (shifted by 120 frames)
  const notification1Opacity = interpolate(frame, [180, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const notification2Opacity = interpolate(frame, [210, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Celebration GIF at 6 seconds (frame 180)
  const graffitiOpacity = interpolate(frame, [180, 196], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const graffitiScale = spring({
    frame: frame - 180,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill className="bg-white">
      {/* Tweet images sequence (0-4 seconds) */}
      {shouldShowImages && currentImageIndex < launchImages.length && (
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <Img
            src={staticFile(launchImages[currentImageIndex])}
            className="max-h-[600px] max-w-[800px] object-contain rounded-xl shadow-2xl"
            style={{
              opacity: imageOpacity,
            }}
          />
        </div>
      )}

      {/* Celebration GIF at 6 seconds */}
      {frame >= 180 && (
        <div
          className="absolute bottom-20 right-20"
          style={{
            opacity: graffitiOpacity,
            transform: `scale(${graffitiScale})`,
          }}
        >
          <Img
            src={staticFile("/images/celebration.gif")}
            className="w-[300px]"
          />
        </div>
      )}

      {/* Rest of content (after 4 seconds) */}
      {frame >= 120 && (
        <>
          {confettiParticles}

          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="text-center"
              style={{
                transform: `scale(${laptopScale})`,
              }}
            >
              {/* Laptop icon */}
              <div className="bg-gray-100 rounded-lg p-8 shadow-2xl mb-6 relative border-2 border-gray-300">
                <div className="w-64 h-40 bg-gray-200 rounded flex items-center justify-center">
                  <div className="text-6xl">💻</div>
                </div>
                {/* Success checkmark */}
                <div
                  className="absolute -top-4 -right-4 bg-green-600 rounded-full w-16 h-16 flex items-center justify-center text-4xl"
                  style={{
                    opacity: interpolate(frame, [165, 180], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    transform: `scale(${spring({
                      frame: frame - 165,
                      fps,
                      config: { damping: 10 },
                    })})`,
                  }}
                >
                  ✓
                </div>
              </div>

              {/* Launch text */}
              <div
                className="text-4xl font-bold text-black mb-4"
                style={{
                  opacity: interpolate(frame, [150, 165], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                🚀 Product Launched!
              </div>

              {/* Notifications */}
              <div className="space-y-3">
                <div
                  className="bg-green-100 border-2 border-green-600 rounded-lg px-6 py-3 text-black shadow-lg"
                  style={{ opacity: notification1Opacity }}
                >
                  💰 New sale: $199
                </div>
                <div
                  className="bg-green-100 border-2 border-green-600 rounded-lg px-6 py-3 text-black shadow-lg"
                  style={{ opacity: notification2Opacity }}
                >
                  💰 New sale: $199
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Narration - keeping empty as per user's modification */}
      <TextOverlay
        text=""
        startFrame={0}
        endFrame={120}
        position="bottom"
      />
      <TextOverlay
        text=""
        startFrame={120}
        endFrame={240}
        position="bottom"
      />
      <TextOverlay
        text=""
        startFrame={240}
        endFrame={300}
        position="bottom"
      />
    </AbsoluteFill>
  );
};
