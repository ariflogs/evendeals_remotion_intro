import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface StatCardProps {
  stat: string;
  label: string;
  startFrame: number;
  delay?: number;
}

export const StatCard: React.FC<StatCardProps> = ({
  stat,
  label,
  startFrame,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - startFrame - delay,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const opacity = interpolate(
    frame,
    [startFrame + delay, startFrame + delay + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  if (frame < startFrame + delay) {
    return null;
  }

  return (
    <div
      className="inline-block bg-white border-2 border-gray-200 rounded-xl px-6 py-4 m-3 shadow-lg"
      style={{
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div className="text-4xl font-bold text-green-600 mb-1">{stat}</div>
      <div className="text-lg text-gray-700">{label}</div>
    </div>
  );
};
