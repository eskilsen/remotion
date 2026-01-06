import { useCurrentFrame, interpolate, Easing } from "remotion";
import { AnimatedImage } from "./AnimatedImage";

type SingleImageSlideProps = {
  imagePath: string;
  type: "InStop" | "InHoldOut" | "StopOut";
  widthPercent?: number;
};

export const SingleImageSlide: React.FC<SingleImageSlideProps> = ({
  imagePath,
  type,
  widthPercent = 70,
}) => {
  const frame = useCurrentFrame();

  const HOLD_START = type === "InStop" ? 19 : type === "InHoldOut" ? 17 : 8;
  const HOLD_END = type === "InStop" ? 37 : type === "InHoldOut" ? 35 : 26;
  const OUT_START =
    type === "StopOut"
      ? HOLD_END + 7
      : type === "InHoldOut"
        ? HOLD_END + 4
        : HOLD_END + 1;
  const OUT_END = OUT_START + 20;

  const GLOBAL_IN_POS = -2000;
  const GLOBAL_OUT_POS = 2000;

  let translateY: number;

  const stopPosition =
    type === "InStop" ? 1220 : type === "InHoldOut" ? 0 : -1220;

  if (frame < HOLD_START) {
    // INN-FASE
    translateY = interpolate(
      frame,
      [0, HOLD_START],
      [GLOBAL_IN_POS, stopPosition],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.4, 0, 0.4, 1),
      },
    );
  } else if (frame < OUT_START) {
    // HOLD-FASE (inkluderer gapet)
    translateY = stopPosition;
  } else {
    // UT-FASE
    translateY = interpolate(
      frame,
      [OUT_START, OUT_END],
      [stopPosition, GLOBAL_OUT_POS],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.4, 0, 0.4, 1),
      },
    );
  }

  const rotateX = interpolate(
    translateY,
    [GLOBAL_IN_POS, 0, GLOBAL_OUT_POS],
    [-120, 0, 120],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const scale = interpolate(
    Math.abs(translateY),
    [0, GLOBAL_OUT_POS],
    [0.9, 2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "extend",
    },
  );

  const translateZ = interpolate(
    Math.abs(translateY),
    [0, GLOBAL_OUT_POS],
    [0, -300],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const blur = interpolate(
    Math.abs(translateY), // ← Absolutt avstand fra midten (0)
    [0, 500, GLOBAL_OUT_POS], // 0 = skarp, 500+ = blur
    [0, 5, 8], // 0px blur i midten, 3px ved 500px avstand, 8px langt unna
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const zIndex = Math.round(
    interpolate(Math.abs(translateY), [0, GLOBAL_OUT_POS], [100, 0], {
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
        src={imagePath}
        objectFit="contain"
        style={{
          filter: `blur(${blur}px)`,
          transform: `
          translateY(${translateY}px) 
          translateZ(${translateZ}px) 
          rotateX(${rotateX}deg) 
          scale(${scale})
        `,
          transformStyle: "preserve-3d",
          width: `${widthPercent}%`,
          height: "100%",
        }}
      />
    </div>
  );
};
