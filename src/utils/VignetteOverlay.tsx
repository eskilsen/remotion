export const VignetteOverlay = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: `
          radial-gradient(
            ellipse at center,
            transparent 60%,
            rgba(101, 67, 33, 0.2) 100%
          )
        `,
        pointerEvents: "none",
      }}
    />
  );
};
