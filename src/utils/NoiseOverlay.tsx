import { Img } from "remotion";
import grainSvg from "../assets/svg/grain_v06.svg";

export const NoiseOverlay = () => {
  return (
    <Img
      src={grainSvg}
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
