import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TextOverlay } from "../components/TextOverlay";

const countries = [
  { name: "India", flag: "🇮🇳", amount: "$59" },
  { name: "Brazil", flag: "🇧🇷", amount: "$79" },
  { name: "Nigeria", flag: "🇳🇬", amount: "$49" },
  { name: "Indonesia", flag: "🇮🇩", amount: "$39" },
  { name: "Mexico", flag: "🇲🇽", amount: "$69" },
];

export const Scene6_TheResult: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Analytics dashboard animation
  const dashboardOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Revenue counter
  const revenue = Math.floor(
    interpolate(frame, [30, 120], [0, 8547], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Creator satisfaction
  const creatorOpacity = interpolate(frame, [120, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // End card (CTA) - extended to hold for full duration
  const endCardOpacity = interpolate(frame, [170, 200, 310, 330], [0, 1, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const endCardScale = spring({
    frame: frame - 170,
    fps,
    config: { damping: 20 },
  });

  return (
    <AbsoluteFill className="bg-white">
      {/* Analytics Dashboard */}
      {frame < 170 && (
        <div
          className="absolute inset-0 flex items-center justify-center p-16"
          style={{ opacity: dashboardOpacity }}
        >
          <div className="w-full max-w-5xl">
            {/* Dashboard with analytics image */}
            <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-black">Analytics Dashboard</h2>
                <div className="text-green-600 text-2xl font-bold">📈 +30%</div>
              </div>

              {/* Revenue counter */}
              <div className="bg-green-600 rounded-xl p-6 mb-6 shadow-lg">
                <div className="text-white/90 text-xl mb-2">Total Revenue (This Month)</div>
                <div className="text-5xl font-bold text-white">
                  ${revenue.toLocaleString()}
                </div>
              </div>

              {/* Country conversions */}
              <div className="grid grid-cols-5 gap-4">
                {countries.map((country, i) => {
                  const countryOpacity = interpolate(
                    frame,
                    [50 + i * 10, 65 + i * 10],
                    [0, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }
                  );

                  return (
                    <div
                      key={country.name}
                      className="bg-white rounded-lg p-4 text-center border-2 border-gray-200 shadow"
                      style={{
                        opacity: countryOpacity,
                        transform: `scale(${spring({
                          frame: frame - (50 + i * 10),
                          fps,
                          config: { damping: 12 },
                        })})`,
                      }}
                    >
                      <div className="text-4xl mb-2">{country.flag}</div>
                      <div className="text-black font-bold">{country.name}</div>
                      <div className="text-green-600 text-xl mt-2 font-bold">{country.amount}</div>
                    </div>
                  );
                })}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div
                  className="text-center"
                  style={{
                    opacity: interpolate(frame, [110, 125], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <div className="text-3xl font-bold text-green-600">+47%</div>
                  <div className="text-gray-700">Conversion Rate</div>
                </div>
                <div
                  className="text-center"
                  style={{
                    opacity: interpolate(frame, [120, 135], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <div className="text-3xl font-bold text-green-600">23</div>
                  <div className="text-gray-700">New Markets</div>
                </div>
                <div
                  className="text-center"
                  style={{
                    opacity: interpolate(frame, [130, 145], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <div className="text-3xl font-bold text-green-600">0 min</div>
                  <div className="text-gray-700">Extra Work</div>
                </div>
              </div>
            </div>

            {/* Creator satisfied */}
            <div
              className="absolute -bottom-8 -right-8 text-9xl"
              style={{
                opacity: creatorOpacity,
                transform: `scale(${spring({
                  frame: frame - 120,
                  fps,
                  config: { damping: 15 },
                })}) rotate(-15deg)`,
              }}
            >
              😊
            </div>
          </div>
        </div>
      )}

      {/* End Card with CTA */}
      {frame >= 170 && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            opacity: endCardOpacity,
          }}
        >
          <div
            className="text-center"
            style={{
              transform: `scale(${endCardScale})`,
            }}
          >
            <Img
              src={staticFile("/images/logo.webp")}
              className="w-48 h-48 mb-8 mx-auto"
            />
            <div className="text-6xl font-bold text-black mb-4">Evendeals</div>
            <div className="text-3xl text-gray-700 mb-12">
              Fair Pricing for Every Country
            </div>

            {/* CTA Stats */}
            <div className="flex justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">+30%</div>
                <div className="text-gray-700">Revenue</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">191</div>
                <div className="text-gray-700">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">2 min</div>
                <div className="text-gray-700">Setup</div>
              </div>
            </div>

            {/* Website */}
            <div
              className="text-2xl text-gray-700"
              style={{
                opacity: interpolate(frame, [220, 240], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              evendeals.com
            </div>
          </div>
        </div>
      )}

      {/* Narration */}
      <TextOverlay
        text=""
        startFrame={0}
        endFrame={100}
        position="top"
      />
      <TextOverlay
        text=""
        startFrame={100}
        endFrame={200}
        position="top"
      />
    </AbsoluteFill>
  );
};
