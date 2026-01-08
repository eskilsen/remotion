import { AbsoluteFill } from "remotion";
import { AnimatedImage } from "../components/AnimatedImage";

export const AnimatedImageTest = () => {
  return (
    <AbsoluteFill>
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <AnimatedImage style="Digital" format="4:5" src="images/Photo_02.png" />
      </div>
    </AbsoluteFill>
  );
};
