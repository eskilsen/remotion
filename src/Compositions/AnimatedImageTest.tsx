import { AbsoluteFill } from "remotion";
import { AnimatedImage } from "../components/AnimatedImage";
import trump from "../assets/images/Photo_02.png";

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
        <AnimatedImage
          credits="Eskil Hognestad"
          style="Digital"
          format="4:5"
          src={trump}
          alignment="Center"
        />
      </div>
    </AbsoluteFill>
  );
};
