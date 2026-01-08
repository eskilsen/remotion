import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  useVideoConfig,
} from "remotion";
import { SingleImageSlide } from "./SingleImageSlide";

import { vgTheme } from "../config/theme";
import {
  ImageAlignment,
  ImageAspectRatio,
  ImageStyle,
} from "../types/imageTypes";

type SlideType = "InStop" | "InHoldOut" | "StopOut";
export type AnimationStyle =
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
  style: ImageStyle;
  animation?: AnimationStyle; // TODO
  verticalAlignment?: VerticalAlignmentStyle; // TODO
  credits?: string; // TODO
  alignment: ImageAlignment;
}

export const PhotoCarousel = ({
  backgroundColor,
  format,
  image,
  style,
  alignment,
  animation = "From top",
  credits,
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
  const videoConfig = useVideoConfig();

  const totalDuration = videoConfig.durationInFrames;

  const backgroundFadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const backgroundFadeOut = interpolate(
    frame,
    [totalDuration - 10, totalDuration],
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
              alignment={alignment}
              imagePath={slide.image}
              type={slide.type}
              imageStyle={style}
              credits={credits}
              animation={animation}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
