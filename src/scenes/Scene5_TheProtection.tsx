import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TextOverlay } from "../components/TextOverlay";

export const Scene5_TheProtection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sneaky figure animation
  const sneakyScale = spring({
    frame,
    fps,
    config: { damping: 15 },
  });

  // VPN attempt
  const vpnAttemptOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Detection alert
  const alertScale = spring({
    frame: frame - 80,
    fps,
    config: { damping: 8, stiffness: 200 },
  });

  const alertOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Coupon rotation animation
  const couponRotateOpacity = interpolate(frame, [130, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Creator satisfied
  const creatorOpacity = interpolate(frame, [180, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="bg-white">
      {/* Sneaky figure trying to game the system */}
      <div
        className="absolute left-1/4 top-1/3 text-center"
        style={{
          transform: `scale(${sneakyScale})`,
          opacity: frame < 120 ? 1 : interpolate(frame, [120, 140], [1, 0], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div className="text-8xl mb-4">🥷</div>
        <div className="text-xl text-gray-700">Deal Hunter</div>

        {/* VPN icon */}
        <div
          className="mt-6 bg-black rounded-lg px-6 py-3 text-white font-bold shadow-lg"
          style={{ opacity: vpnAttemptOpacity }}
        >
          🔒 VPN Active
          <div className="text-sm font-normal mt-1">Faking location...</div>
        </div>
      </div>

      {/* Alert system */}
      {frame >= 80 && (
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            transform: `scale(${alertScale}) translate(-50%, -50%)`,
            opacity: alertOpacity,
          }}
        >
          <div className="bg-red-500 rounded-full w-48 h-48 flex items-center justify-center shadow-2xl animate-pulse">
            <div className="text-center">
              <div className="text-7xl">🚨</div>
              <div className="text-white font-bold text-2xl mt-2">DETECTED</div>
            </div>
          </div>

          {/* Alert beams */}
          <div className="absolute inset-0 -z-10">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <div
                key={angle}
                className="absolute top-1/2 left-1/2 w-1 h-32 bg-red-500/50"
                style={{
                  transform: `rotate(${angle}deg) translateY(-50%)`,
                  transformOrigin: "0 0",
                  opacity: interpolate(
                    (frame - 80) % 30,
                    [0, 15, 30],
                    [0.3, 1, 0.3],
                    { extrapolateRight: "clamp" }
                  ),
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Coupon auto-rotation */}
      {frame >= 130 && (
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ opacity: couponRotateOpacity }}
        >
          <div className="relative">
            {/* Old coupon fading out */}
            <div
              className="absolute top-0 left-0 bg-white rounded-lg p-6 shadow-xl"
              style={{
                opacity: interpolate(frame, [130, 150], [1, 0], {
                  extrapolateRight: "clamp",
                }),
                transform: `rotate(${interpolate(frame, [130, 150], [0, -90], {
                  extrapolateRight: "clamp",
                })}deg)`,
              }}
            >
              <div className="text-gray-800 font-mono">SAVE40</div>
            </div>

            {/* New coupon rotating in */}
            <div
              className="bg-green-600 rounded-lg p-6 shadow-xl"
              style={{
                opacity: interpolate(frame, [140, 160], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `rotate(${interpolate(frame, [140, 160], [90, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}deg) scale(${spring({
                  frame: frame - 140,
                  fps,
                  config: { damping: 10 },
                })})`,
              }}
            >
              <div className="text-white font-mono font-bold">NEW50</div>
            </div>
          </div>

          <div className="text-black text-center mt-6 text-xl font-bold">
            ↻ Coupon Auto-Rotated
          </div>
        </div>
      )}

      {/* Creator satisfied */}
      {frame >= 180 && (
        <div
          className="absolute right-1/4 top-1/3 text-center"
          style={{
            opacity: creatorOpacity,
            transform: `scale(${spring({
              frame: frame - 180,
              fps,
              config: { damping: 15 },
            })})`,
          }}
        >
          <div className="text-8xl mb-4">😌</div>
          <div className="text-xl text-black">Creator</div>
          <div className="mt-4 bg-green-50 border-2 border-green-600 rounded-lg px-6 py-3 text-green-700 font-bold shadow-lg">
            ✓ Protected
          </div>
        </div>
      )}

      {/* Narration */}
      <TextOverlay
        text=""
        startFrame={0}
        endFrame={100}
        position="bottom"
      />
      <TextOverlay
        text=""
        startFrame={100}
        endFrame={200}
        position="bottom"
      />
      <TextOverlay
        text="Keep discounts reaching real customers only."
        startFrame={200}
        endFrame={300}
        position="bottom"
      />
    </AbsoluteFill>
  );
};
