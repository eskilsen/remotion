// DigitalPixelOverlay.tsx
export const DigitalPixelOverlay = () => {
  const pixelSize = 3;
  const cols = Math.ceil(150 / pixelSize);
  const rows = Math.ceil(150 / pixelSize);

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
        opacity: 0.2,
      }}
      viewBox={`0 0 ${cols * pixelSize} ${rows * pixelSize}`}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id="pixels"
          x="0"
          y="0"
          width={pixelSize}
          height={pixelSize}
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="0"
            y="0"
            width={pixelSize}
            height={pixelSize}
            fill="rgba(100, 150, 200, 1)"
          />
          <rect
            x="1"
            y="1"
            width={pixelSize - 2}
            height={pixelSize - 2}
            fill="rgba(50, 100, 150, 1)"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pixels)" />
    </svg>
  );
};
