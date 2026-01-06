// src/components/ImageCarousel.tsx
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { NewSingleImageSlide } from "./NewSingleImageSlide";
import { ImageAspectRatio } from "./AnimatedImage";

type SlideType = "InStop" | "InHoldOut" | "StopOut";

export interface QueueSlide {
  image: string;
  type: SlideType;
}

interface ImageCarouselProps {
  queueSlides: QueueSlide[];
  backgroundColor?: string;
  aspectRatio: ImageAspectRatio;
}

export const NewImageCarousel: React.FC<ImageCarouselProps> = ({
  queueSlides,
  backgroundColor = "#000000",
  aspectRatio,
}) => {
  const frame = useCurrentFrame();

  const OUT_END = 66;
  const totalDuration = OUT_END;

  const backgroundFadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade ut bakgrunn de siste 3 frames (slutt)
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
      {/* Grå bakgrunn */}
      <AbsoluteFill style={{ backgroundColor: "#686666" }} />

      {/* Fade inn/ut til backgroundColor */}
      <AbsoluteFill
        style={{
          backgroundColor,
          opacity: backgroundOpacity,
        }}
      />

      {/* Queue slides - ALLE starter samtidig (konvoi) */}
      {queueSlides.map((slide, index) => {
        return (
          <Sequence key={index} durationInFrames={totalDuration}>
            <NewSingleImageSlide
              aspectRatio={aspectRatio}
              imagePath={slide.image}
              type={slide.type}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
