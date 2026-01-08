import { useCurrentFrame, interpolate, Easing } from "remotion";
import { AnimatedImage } from "./AnimatedImage";
import { ImageAspectRatio } from "../../public/types/imageTypes";

type SingleImageSlideProps = {
  imagePath: string;
  type: "InStop" | "InHoldOut" | "StopOut";
  widthPercent?: number;
  format: ImageAspectRatio;
};

export const SingleImageSlide = ({
  imagePath,
  type,
  format,
}: SingleImageSlideProps) => {
  const frame = useCurrentFrame();
  const HOLD_START = 26;
  const HOLD_END = 35;
  const OUT_START = HOLD_END + 5;
  const OUT_END = OUT_START + 20;

  // AVSTAND MELLOM BILDENE (startposisjoner)
  const startPosition =
    type === "StopOut" ? -3000 : type === "InHoldOut" ? -2500 : -2000;

  const endPosition =
    type === "StopOut" ? 2000 : type === "InHoldOut" ? 2500 : 3000;

  let translateY: number;

  // AVSTAND I HOLD-POSISJON
  const stopPosition =
    type === "InStop" ? 1000 : type === "InHoldOut" ? 0 : -1000; // Denne endret jeg nå til å ikke være lik 1000 (eller -1000) hva er grunnen til at når det var likt så var forskjellene så store? tror det var snakk om minst 100px

  if (frame < HOLD_START) {
    translateY = interpolate(
      frame,
      [0, HOLD_START],
      [startPosition, stopPosition],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      },
    );
  } else if (frame < OUT_START) {
    translateY = stopPosition;
  } else {
    translateY = interpolate(
      frame,
      [OUT_START, OUT_END],
      [stopPosition, endPosition],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.3, 0, 0.3, 1),
      },
    );
  }

  // VINKLING/ROTASJON

  const maxPosition = Math.max(Math.abs(startPosition), Math.abs(endPosition));
  const rotateX =
    interpolate(
      Math.abs(translateY),
      [
        0,
        maxPosition * 0.15,
        maxPosition * 0.35,
        maxPosition * 0.55,
        maxPosition,
      ],
      [0, 25, 50, 85, 120],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.sin,
      },
    ) * Math.sign(translateY);

  const scale = interpolate(
    Math.abs(translateY),
    [
      0,
      maxPosition * 0.15,
      maxPosition * 0.35,
      maxPosition * 0.55,
      maxPosition * 0.75,
      maxPosition,
    ],
    [0.75, 0.8, 0.9, 1.1, 1.15, 1.2],
    {},
  );

  const blur = interpolate(
    Math.abs(translateY),
    [
      0,
      maxPosition * 0.15,
      maxPosition * 0.35,
      maxPosition * 0.55,
      maxPosition * 0.75,
      maxPosition,
    ],
    [0, 5, 10, 15, 20, 25],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.cubic,
    },
  );

  const translateZ = interpolate(
    Math.abs(translateY),
    [0, maxPosition],
    [0, -500],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.cubic,
    },
  );

  const zIndex = Math.round(
    interpolate(Math.abs(translateY), [0, endPosition], [100, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        perspective: "2000px",
        perspectiveOrigin: "50% 50%",
        transformStyle: "preserve-3d",
        position: "absolute",
        zIndex,
      }}
    >
      <AnimatedImage
        style="Clean"
        src={imagePath}
        format={format}
        cssStyle={{
          width: format === "4:5" ? "80%" : "100%",
          filter: `blur(${blur}px)`,
          transform: `
          translateY(${translateY}px) 
          translateZ(${translateZ}px) 
          rotateX(${rotateX}deg) 
          scale(${scale})
        `,
          transformStyle: "preserve-3d",
        }}
      />
    </div>
  );
};
