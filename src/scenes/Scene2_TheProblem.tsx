import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Video, staticFile } from "remotion";
import { TextOverlay } from "../components/TextOverlay";

// Country data with accurate map coordinates (based on 1280x720 map projection)
// X coordinate: longitude mapped to 0-1280 (roughly -180 to 180 degrees)
// Y coordinate: latitude mapped to 0-720 (roughly 85 to -85 degrees with Mercator)
const countries = [
  {
    name: "United States",
    x: 240, // Approx -95° longitude
    y: 230, // Approx 38° latitude
    flag: "🇺🇸",
    income: "$5,000/mo"
  },
  {
    name: "Brazil",
    x: 360, // Approx -47° longitude
    y: 460, // Approx -15° latitude
    flag: "🇧🇷",
    income: "$600/mo"
  },
  {
    name: "India",
    x: 765, // Approx 77° longitude
    y: 310, // Approx 20° latitude
    flag: "🇮🇳",
    income: "$300/mo"
  },
  {
    name: "Indonesia",
    x: 890, // Approx 113° longitude
    y: 415, // Approx -2° latitude
    flag: "🇮🇩",
    income: "$800/mo"
  },
];

interface CountryFocusProps {
  country: typeof countries[number];
  startFrame: number;
  endFrame: number;
}

const CountryFocus: React.FC<CountryFocusProps> = ({ country, startFrame, endFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade in animation (no fade out - stay visible)
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Scale animation
  const scale = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 20,
      stiffness: 80,
    },
  });

  // Only hide before start frame (stay visible after appearing)
  if (frame < startFrame) {
    return null;
  }

  // Show pulse ring only during initial animation (first 60 frames after start)
  const showPulse = frame - startFrame < 60;
  const pulseFrame = frame - startFrame;

  return (
    <div
      className="absolute"
      style={{
        left: `${country.x}px`,
        top: `${country.y}px`,
        opacity,
        transform: `translate(-50%, -50%) scale(${scale})`,
      }}
    >
      {/* Country marker */}
      <div className="relative">
        {/* Pulse ring - only show during initial animation */}
        {showPulse && (
          <div
            className="absolute -inset-8 rounded-full border-4 border-green-500"
            style={{
              opacity: interpolate(
                pulseFrame % 40,
                [0, 20, 40],
                [0.8, 0.2, 0],
                { extrapolateRight: "clamp" }
              ),
              transform: `scale(${1 + (pulseFrame % 40) / 20})`,
            }}
          />
        )}

        {/* Pin marker */}
        <div className="relative">
          {/* Pin body */}
          <div className="w-8 h-8 bg-green-600 rounded-full shadow-xl border-4 border-white" />
          {/* Pin point */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent border-t-green-600" />
        </div>

        {/* Flag */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-5xl drop-shadow-lg">
          {country.flag}
        </div>

        {/* Info card */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white border-2 border-gray-300 rounded-xl px-6 py-4 shadow-2xl whitespace-nowrap">
          <div className="text-xl font-bold text-black mb-1">{country.name}</div>
          <div className="text-lg text-gray-700">
            Avg Income: <span className="font-bold text-green-600">{country.income}</span>
          </div>
          {country.name !== "United States" && (
            <div className="text-sm text-red-600 font-semibold mt-2">
              $199 = Too Expensive 😰
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const Scene2_TheProblem: React.FC = () => {
  const frame = useCurrentFrame();

  // Adjusted frame for map animation (starts after video)
  const mapFrame = frame - 150;

  // Video playback (0-5 seconds, 0-150 frames)
  const showVideo = frame < 150;

  // Video fade out
  const videoOpacity = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Camera animation timing (450 frames total = 15 seconds)
  // 0-150: Show countries.mov video
  // 150-190 (40f): Show US
  // 190-205 (15f): PAUSE on US
  // 205-230 (25f): Zoom out to world view
  // 230-270 (40f): Focus on Brazil
  // 270-285 (15f): PAUSE on Brazil
  // 285-325 (40f): Focus on India
  // 325-340 (15f): PAUSE on India
  // 340-380 (40f): Focus on Indonesia
  // 380-395 (15f): PAUSE on Indonesia
  // 395-450: Show abandoned cart message

  // Camera position and zoom (offset by 150 frames, with pauses)
  const cameraX = interpolate(
    mapFrame,
    [0, 40, 55, 80, 120, 135, 175, 190, 230, 245, 280],
    [
      countries[0].x, // US
      countries[0].x, // US hold (pause)
      countries[0].x, // US after pause
      640, // World center
      countries[1].x, // Brazil
      countries[1].x, // Brazil hold (pause)
      countries[2].x, // India
      countries[2].x, // India hold (pause)
      countries[3].x, // Indonesia
      countries[3].x, // Indonesia hold (pause)
      640, // Center for final message
    ],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const cameraY = interpolate(
    mapFrame,
    [0, 40, 55, 80, 120, 135, 175, 190, 230, 245, 280],
    [
      countries[0].y, // US
      countries[0].y, // US hold (pause)
      countries[0].y, // US after pause
      360, // World center
      countries[1].y, // Brazil
      countries[1].y, // Brazil hold (pause)
      countries[2].y, // India
      countries[2].y, // India hold (pause)
      countries[3].y, // Indonesia
      countries[3].y, // Indonesia hold (pause)
      360, // Center for final message
    ],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const cameraZoom = interpolate(
    mapFrame,
    [0, 40, 55, 80, 120, 135, 175, 190, 230, 245, 280],
    [2.5, 2.5, 2.5, 1, 2, 2, 2, 2, 2, 2, 1], // Zoom levels with pauses
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill className="bg-white overflow-hidden">
      {/* Countries video (0-5 seconds) */}
      {showVideo && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-white"
          style={{ opacity: videoOpacity }}
        >
          <Video
            src={staticFile("countries.mov")}
            className="w-full h-full object-cover"
            startFrom={0}
            endAt={150}
          />
        </div>
      )}

      {/* World map container with camera transform (after 5 seconds) */}
      {frame >= 150 && (
        <div
          className="absolute inset-0"
          style={{
            transform: `translate(${640 - cameraX * cameraZoom}px, ${360 - cameraY * cameraZoom}px) scale(${cameraZoom})`,
            transformOrigin: "0 0",
            willChange: "transform",
          }}
        >
        {/* Real world map using Natural Earth public domain map */}
        <svg
          viewBox="0 0 1280 720"
          className="absolute inset-0 w-full h-full"
          style={{ opacity: 0.25 }}
        >
          {/* Enhanced realistic world map with continents */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e0e0e0" strokeWidth="0.5"/>
            </pattern>
          </defs>

          {/* Ocean grid background */}
          <rect width="1280" height="720" fill="url(#grid)" opacity="0.3"/>

          {/* North America - More detailed */}
          <path
            d="M 100 150
               Q 120 130 150 140
               L 180 160 Q 200 170 220 180
               L 240 200 Q 260 210 280 220
               L 300 250 Q 310 270 300 290
               L 280 310 Q 270 320 260 315
               L 240 300 Q 220 290 200 285
               L 180 275 Q 160 270 140 265
               L 120 250 Q 105 230 100 200
               L 95 170 Q 95 160 100 150 Z"
            fill="#e8e8e8"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* South America - More detailed */}
          <path
            d="M 300 350
               Q 320 340 340 350
               L 360 380 Q 370 410 375 440
               L 380 480 Q 378 510 370 530
               L 355 545 Q 340 550 325 545
               L 310 530 Q 300 510 295 485
               L 290 450 Q 288 410 290 380
               L 295 360 Q 298 350 300 350 Z"
            fill="#e8e8e8"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Europe - More detailed */}
          <path
            d="M 540 200
               Q 560 190 580 195
               L 600 205 Q 615 215 620 230
               L 625 250 Q 622 265 610 270
               L 590 275 Q 570 270 555 260
               L 542 245 Q 537 225 540 200 Z"
            fill="#e8e8e8"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Africa - More detailed */}
          <path
            d="M 540 280
               Q 560 275 580 280
               L 605 300 Q 620 330 625 365
               L 628 410 Q 625 450 615 485
               L 600 510 Q 580 525 560 520
               L 540 510 Q 525 490 520 465
               L 515 425 Q 515 385 520 345
               L 527 310 Q 532 290 540 280 Z"
            fill="#e8e8e8"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Asia - More detailed */}
          <path
            d="M 650 160
               Q 680 150 720 160
               L 760 180 Q 800 200 840 225
               L 880 250 Q 910 270 925 290
               L 935 315 Q 930 335 915 345
               L 880 355 Q 840 350 800 340
               L 760 325 Q 720 310 690 295
               L 665 275 Q 650 250 648 220
               L 647 190 Q 648 170 650 160 Z"
            fill="#e8e8e8"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Southeast Asia */}
          <path
            d="M 850 350
               Q 870 345 890 355
               L 910 375 Q 920 395 922 415
               L 920 435 Q 915 450 900 455
               L 880 453 Q 865 445 855 430
               L 848 410 Q 846 385 848 365
               L 850 350 Z"
            fill="#e8e8e8"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Australia - More detailed */}
          <path
            d="M 850 480
               Q 875 475 900 485
               L 925 500 Q 945 515 950 535
               L 948 555 Q 940 570 920 575
               L 895 573 Q 870 565 855 550
               L 845 530 Q 843 505 848 490
               L 850 480 Z"
            fill="#e8e8e8"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Major latitude lines */}
          <line x1="0" y1="180" x2="1280" y2="180" stroke="#999" strokeWidth="1" strokeDasharray="5,5" opacity="0.4"/>
          <line x1="0" y1="360" x2="1280" y2="360" stroke="#999" strokeWidth="1.5" opacity="0.5"/>
          <line x1="0" y1="540" x2="1280" y2="540" stroke="#999" strokeWidth="1" strokeDasharray="5,5" opacity="0.4"/>

          {/* Major longitude lines */}
          <line x1="320" y1="0" x2="320" y2="720" stroke="#999" strokeWidth="1" strokeDasharray="5,5" opacity="0.4"/>
          <line x1="640" y1="0" x2="640" y2="720" stroke="#999" strokeWidth="1.5" opacity="0.5"/>
          <line x1="960" y1="0" x2="960" y2="720" stroke="#999" strokeWidth="1" strokeDasharray="5,5" opacity="0.4"/>
        </svg>

          {/* Country markers - adjusted timing with pauses */}
          {countries.map((country, i) => {
            // Staggered appearance times to match camera movement
            const countryStartFrames = [0, 80, 135, 190]; // US, Brazil, India, Indonesia
            const startFrame = countryStartFrames[i];
            const endFrame = startFrame + 40; // Not used anymore but kept for consistency

            return (
              <CountryFocus
                key={country.name}
                country={country}
                startFrame={startFrame}
                endFrame={endFrame}
              />
            );
          })}
        </div>
      )}

      {/* Cart abandoned overlay (after all countries shown) */}
      <div
        className="absolute inset-0 flex items-center justify-center bg-white/95"
        style={{
          opacity: interpolate(frame, [395, 415], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div className="text-center">
          <div className="text-8xl mb-6">🛒</div>
          <div className="text-6xl font-bold text-red-600 mb-4">$0</div>
          <div className="text-3xl text-gray-700">Cart Abandoned</div>
          <div className="text-xl text-gray-600 mt-4">They did the math... and left.</div>
        </div>
      </div>

      {/* Narration - keeping empty as per user's modification */}
      <TextOverlay
        text=""
        startFrame={0}
        endFrame={150}
        position="top"
      />
      <TextOverlay
        text=""
        startFrame={150}
        endFrame={240}
        position="top"
      />
      <TextOverlay
        text=""
        startFrame={240}
        endFrame={380}
        position="top"
      />
      <TextOverlay
        text=""
        startFrame={415}
        endFrame={450}
        position="bottom"
      />
    </AbsoluteFill>
  );
};
