import { useCurrentFrame, interpolate, Easing } from "remotion";
import { AnimatedImage, ImageAspectRatio } from "./AnimatedImage";

type SingleImageSlideProps = {
  imagePath: string;
  type: "InStop" | "InHoldOut" | "StopOut";
  widthPercent?: number;
  aspectRatio: ImageAspectRatio;
};

export const NewSingleImageSlide: React.FC<SingleImageSlideProps> = ({
  imagePath,
  type,
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const HOLD_START = 26;
  const HOLD_END = 35;
  const OUT_START = HOLD_END + 5;
  const OUT_END = OUT_START + 20;

  // 🎯 AVSTAND MELLOM BILDENE (startposisjoner)
  const startPosition =
    type === "StopOut"
      ? -3000 // ← Endre disse for avstand
      : type === "InHoldOut"
        ? -2500 // ← Mellomrom mellom bildene
        : -2000; // ← InStop

  const endPosition =
    type === "StopOut"
      ? 2000 // ← Endre disse for avstand
      : type === "InHoldOut"
        ? 2500 // ← Mellomrom mellom bildene
        : 3000; // ← InStop

  let translateY: number;

  // 🎯 AVSTAND I HOLD-POSISJON
  // Større tall = bildene ligger lenger fra hverandre når de holder
  const stopPosition =
    type === "InStop"
      ? 1000 // ← Endre for spacing
      : type === "InHoldOut"
        ? 0
        : -1000; // ← Endre for spacing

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

  // 🎯 VINKLING/ROTASJON
  // Større tall = mer vinkel når bildene går inn/ut
  const rotateX = interpolate(
    translateY,
    [startPosition, startPosition * 0.45, 0, endPosition * 0.45, endPosition],
    [-120, -85, 0, 90, 120],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.sin,
    },
  );
  const maxPosition = Math.max(Math.abs(startPosition), Math.abs(endPosition));

  const scale = interpolate(
    Math.abs(translateY),
    [
      0,
      maxPosition * 0.15, // 15%
      maxPosition * 0.35, // 35%
      maxPosition * 0.55, // 55%
      maxPosition * 0.75, // 75%
      maxPosition, // 100%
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

  console.log("NewSingleImageSlide:", {
    aspectRatio,
    imagePath,
    type,
    translateY,
    scale,
    "container width": "100%",
  });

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
        src={imagePath}
        aspectRatio={aspectRatio}
        style={{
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
