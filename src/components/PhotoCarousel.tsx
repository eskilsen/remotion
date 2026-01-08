import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { SingleImageSlide } from "./SingleImageSlide";

import { vgTheme } from "../config/theme";
import { ImageAspectRatio, ImageStyle } from "../../public/types/imageTypes";

type SlideType = "InStop" | "InHoldOut" | "StopOut";
type AnimationStyle =
  | "From right"
  | "From left"
  | "From top"
  | "From bottom"
  | "None";
export type VerticalAlignmentStyle =
  | "Top"
  | "Center-Top"
  | "Center"
  | "Center-Bottom"
  | "Bottom";
type BackgroundColor =
  | "Picture"
  | "Black"
  | "White"
  | "Burgundy"
  | "Transparent";

export interface QueueSlide {
  image: string;
  type: SlideType;
}

interface PhotoCarouselProps {
  backgroundColor: BackgroundColor;
  format: ImageAspectRatio;
  image: string;
  style?: ImageStyle; // TODO
  animation?: AnimationStyle; // TODO
  verticalAlignment?: VerticalAlignmentStyle; // TODO
  credits?: string; // TODO
}

export const PhotoCarousel = ({
  backgroundColor,
  format,
  image,
}: PhotoCarouselProps) => {
  const getBgColorValue = (color: BackgroundColor) => {
    switch (color) {
      case "Black":
        return vgTheme.black; // dette må nok endres kanskje??
      case "White":
        return vgTheme.white;
      case "Burgundy":
        return vgTheme.burgundy;
      case "Transparent":
        return vgTheme.transparent;
      case "Picture":
      default:
        return vgTheme.transparent; // TODO
    }
  };

  const queueSlides: QueueSlide[] = [
    {
      image: image,
      type: "InStop" as const,
    },
    {
      image: image,
      type: "InHoldOut" as const,
    },
    {
      image: image,
      type: "StopOut" as const,
    },
  ];

  const frame = useCurrentFrame();

  const OUT_END = 66;
  const totalDuration = OUT_END;

  const backgroundFadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const backgroundFadeOut = interpolate(
    frame,
    [totalDuration - 3, totalDuration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const backgroundOpacity = Math.min(backgroundFadeIn, backgroundFadeOut);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "transparent" }} />
      <AbsoluteFill
        style={{
          backgroundColor: getBgColorValue(backgroundColor),
          opacity: backgroundOpacity,
        }}
      />

      {queueSlides.map((slide, index) => {
        return (
          <Sequence key={index} durationInFrames={totalDuration}>
            <SingleImageSlide
              format={format}
              imagePath={slide.image}
              type={slide.type}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
