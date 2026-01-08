import { useCurrentFrame, interpolate, Easing, useVideoConfig } from "remotion";
import { AnimatedImage } from "./AnimatedImage";
import {
  ImageAlignment,
  ImageAspectRatio,
  ImageStyle,
} from "../types/imageTypes";
import { AnimationStyle } from "./PhotoCarousel";

type SingleImageSlideProps = {
  imagePath: string;
  type: "InStop" | "InHoldOut" | "StopOut";
  widthPercent?: number;
  format: ImageAspectRatio;
  imageStyle: ImageStyle;
  credits?: string;
  alignment: ImageAlignment;
  animation: AnimationStyle;
};

// ✨ Helper function for animation config
const getAnimationConfig = (animation: AnimationStyle) => {
  const isVertical = animation === "From top" || animation === "From bottom";
  const isHorizontal = animation === "From left" || animation === "From right";
  const verticalMultiplier = animation === "From bottom" ? -1 : 1;
  const horizontalMultiplier = animation === "From right" ? -0.7 : 0.7;

  return {
    isVertical,
    isHorizontal,
    verticalMultiplier,
    horizontalMultiplier,
  };
};

// ✨ Helper for position values
const getPositionValues = (
  type: "InStop" | "InHoldOut" | "StopOut",
  multiplier: number,
) => {
  const baseStart =
    type === "StopOut" ? -3000 : type === "InHoldOut" ? -2500 : -2000;
  const baseEnd =
    type === "StopOut" ? 2000 : type === "InHoldOut" ? 2500 : 3000;
  const baseStop = type === "InStop" ? 1000 : type === "InHoldOut" ? 0 : -1000;

  return {
    start: multiplier * baseStart,
    end: multiplier * baseEnd,
    stop: multiplier * baseStop,
  };
};

export const SingleImageSlide = ({
  imagePath,
  type,
  format,
  animation,
  alignment,
  credits,
  imageStyle,
}: SingleImageSlideProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const { isVertical, isHorizontal, verticalMultiplier, horizontalMultiplier } =
    getAnimationConfig(animation);

  const multiplier = isVertical ? verticalMultiplier : horizontalMultiplier;
  const {
    start: startPos,
    end: endPos,
    stop: stopPos,
  } = getPositionValues(type, multiplier);

  const IN_DURATION = 26;
  const OUT_DURATION = 20;
  const HOLD_START = IN_DURATION;
  const OUT_START = durationInFrames - OUT_DURATION;
  const OUT_END = durationInFrames;

  let translateValue: number;

  if (frame < HOLD_START) {
    translateValue = interpolate(frame, [0, HOLD_START], [startPos, stopPos], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  } else if (frame < OUT_START) {
    translateValue = stopPos;
  } else {
    translateValue = interpolate(
      frame,
      [OUT_START, OUT_END],
      [stopPos, endPos],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.3, 0, 0.3, 1),
      },
    );
  }

  const maxPosition = Math.max(Math.abs(startPos), Math.abs(endPos));

  // ✨ Bruk rotateX for vertikal, rotateY for horisontal
  const rotateAxis = isVertical ? "rotateX" : "rotateY";
  const rotateValue =
    interpolate(
      Math.abs(translateValue),
      [
        0,
        maxPosition * 0.1,
        maxPosition * 0.25,
        maxPosition * 0.4,
        maxPosition * 0.6,
        maxPosition * 0.8,
        maxPosition,
      ],
      [0, 15, 40, 65, 100, 135, 160],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      },
    ) *
    Math.sign(translateValue) *
    (isVertical ? 1 : -1);

  const scale = interpolate(
    Math.abs(translateValue),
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
    Math.abs(translateValue),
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
    Math.abs(translateValue),
    [0, maxPosition],
    [0, -500],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.cubic,
    },
  );

  const zIndex = Math.round(
    interpolate(Math.abs(translateValue), [0, Math.abs(endPos)], [100, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // ✨ Bytt translateY/translateX basert på retning
  const translateAxis = isVertical ? "Y" : "X";
  const transformStyle = isVertical
    ? `translate${translateAxis}(${translateValue}px) translateZ(${translateZ}px) ${rotateAxis}(${rotateValue}deg) scale(${scale})`
    : `translate${translateAxis}(${translateValue}px) translateZ(${translateZ}px) ${rotateAxis}(${rotateValue}deg) scale(${scale})`;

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
        style={imageStyle}
        src={imagePath}
        format={format}
        cssStyle={{
          width: format === "4:5" || isHorizontal ? "80%" : "100%",
          filter: `blur(${blur}px)`,
          transform: transformStyle,
          transformStyle: "preserve-3d",
        }}
        credits={credits}
        alignment={alignment}
      />
    </div>
  );
};
