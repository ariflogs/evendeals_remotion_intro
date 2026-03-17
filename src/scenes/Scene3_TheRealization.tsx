import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TextOverlay } from "../components/TextOverlay";

export const Scene3_TheRealization: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Split screen divider animation
  const dividerX = interpolate(frame, [0, 30], [640, 640], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // US buyer - quick purchase (compressed to 7s timeline)
  const usBuyerClick = interpolate(frame, [42, 53], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const usSuccess = spring({
    frame: frame - 53,
    fps,
    config: { damping: 10 },
  });

  // Indian buyer - hesitation (compressed to 7s timeline)
  const indianBuyerHover = interpolate(frame, [63, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const indianClose = interpolate(frame, [126, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="bg-white">
      {/* Left side - US Buyer */}
      <div className="absolute left-0 top-0 w-1/2 h-full bg-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🇺🇸</div>
          <div className="text-2xl text-black font-bold mb-8">US Buyer</div>

          {/* Price card */}
          <div className="bg-white rounded-lg p-6 mb-6 shadow-2xl">
            <div className="text-gray-800 text-xl mb-2">Complete Course</div>
            <div className="text-4xl font-bold text-gray-900">$199</div>
            <div className="text-sm text-gray-500 mt-1">~2 hours of work</div>
          </div>

          {/* Purchase button */}
          <button
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-xl shadow-lg"
            style={{
              transform: `scale(${1 - usBuyerClick * 0.1})`,
              opacity: 1 - usBuyerClick * 0.3,
            }}
          >
            Purchase Now
          </button>

          {/* Success animation */}
          {frame > 53 && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: `scale(${usSuccess})`,
                opacity: interpolate(frame, [53, 63, 189, 200], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div className="text-8xl">✅</div>
            </div>
          )}
        </div>
      </div>

      {/* Right side - Indian Buyer */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🇮🇳</div>
          <div className="text-2xl text-black font-bold mb-8">Indian Buyer</div>

          {/* Price card */}
          <div
            className="bg-white rounded-lg p-6 mb-6 shadow-2xl relative"
            style={{
              borderColor: indianBuyerHover > 0 ? "#EF4444" : "transparent",
              borderWidth: "3px",
            }}
          >
            <div className="text-gray-800 text-xl mb-2">Complete Course</div>
            <div className="text-4xl font-bold text-gray-900">$199</div>
            <div className="text-sm text-red-600 mt-1 font-bold">
              ~Half a month's rent 😰
            </div>
          </div>

          {/* Purchase button (hesitating) */}
          <button
            className="bg-gray-400 text-white font-bold py-4 px-8 rounded-lg text-xl relative"
            style={{
              opacity: 1 - indianClose,
            }}
          >
            Purchase Now
            {indianBuyerHover > 0 && (
              <div
                className="absolute -top-16 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded text-sm whitespace-nowrap"
                style={{ opacity: indianBuyerHover }}
              >
                💭 Too expensive...
              </div>
            )}
          </button>

          {/* Close tab animation */}
          {frame > 126 && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                opacity: indianClose,
                transform: `scale(${spring({
                  frame: frame - 126,
                  fps,
                  config: { damping: 10 },
                })})`,
              }}
            >
              <div className="text-8xl">❌</div>
            </div>
          )}
        </div>
      </div>

      {/* Center divider */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-black/20"
        style={{ left: `${dividerX}px` }}
      />

      {/* Narration */}
      <TextOverlay
        text=""
        startFrame={0}
        endFrame={63}
        position="bottom"
      />
      <TextOverlay
        text="Purchasing Power Parity (PPP)"
        startFrame={63}
        endFrame={126}
        position="bottom"
      />
      <TextOverlay
        text=""
        startFrame={126}
        endFrame={210}
        position="bottom"
      />
    </AbsoluteFill>
  );
};
