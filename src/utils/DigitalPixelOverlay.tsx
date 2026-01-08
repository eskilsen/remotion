// DigitalPixelOverlay.tsx
import { useVideoConfig } from "remotion";

export const DigitalPixelOverlay = () => {
  const { width, height } = useVideoConfig();
  const gridSize = 20;
  const lineWidth = 1;

  return (
    <svg
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        mixBlendMode: "overlay",
      }}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="grid"
          x="0"
          y="0"
          width={gridSize}
          height={gridSize}
          patternUnits="userSpaceOnUse"
        >
          {/* Vertikal linje */}
          <line
            x1="0"
            y1="0"
            x2="0"
            y2={gridSize}
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth={lineWidth}
          />
          {/* Horisontal linje */}
          <line
            x1="0"
            y1="0"
            x2={gridSize}
            y2="0"
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth={lineWidth}
          />
        </pattern>

        {/* ✨ Radial gradient vignette mask */}
        <radialGradient id="vignetteGradient">
          <stop offset="0%" stopColor="white" stopOpacity="0.1" />
          <stop offset="40%" stopColor="white" stopOpacity="0.3" />
          <stop offset="70%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="white" stopOpacity="1" />
        </radialGradient>

        <mask id="vignetteMask">
          <rect width={width} height={height} fill="url(#vignetteGradient)" />
        </mask>
      </defs>

      {/* ✨ Grid med vignette mask */}
      <rect
        width={width}
        height={height}
        fill="url(#grid)"
        mask="url(#vignetteMask)"
      />
    </svg>
  );
};
