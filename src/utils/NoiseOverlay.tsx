import { Img, staticFile } from "remotion";

export const NoiseOverlay = () => {
  return (
    <Img
      src={staticFile("images/grain_v06.svg")}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        mixBlendMode: "overlay",
        opacity: 0.18,
        objectFit: "cover",
      }}
    />
  );
};
