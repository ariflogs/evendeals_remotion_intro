import { interpolate, useCurrentFrame } from "remotion";

interface TextOverlayProps {
  text: string;
  startFrame: number;
  endFrame: number;
  position?: "top" | "center" | "bottom";
  align?: "left" | "center" | "right";
  size?: "sm" | "md" | "lg" | "xl";
}

export const TextOverlay: React.FC<TextOverlayProps> = ({
  text,
  startFrame,
  endFrame,
  position = "bottom",
  align = "center",
  size = "lg",
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 15, endFrame - 15, endFrame],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const translateY = interpolate(
    frame,
    [startFrame, startFrame + 20],
    [20, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const positionClass = {
    top: "top-16",
    center: "top-1/2 -translate-y-1/2",
    bottom: "bottom-16",
  }[position];

  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  const sizeClass = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-4xl",
    xl: "text-5xl",
  }[size];

  return (
    <div
      className={`absolute left-0 right-0 ${positionClass} px-16 ${alignClass}`}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <p
        className={`${sizeClass} font-bold text-black leading-tight`}
      >
        {text}
      </p>
    </div>
  );
};
