// src/components/ImageCarousel.tsx
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { SingleImageSlide } from "./SingleImageSlide";

type SlideType = "InStop" | "InHoldOut" | "StopOut";

interface QueueSlide {
  image: string;
  type: SlideType;
}

interface ImageCarouselProps {
  queueSlides: QueueSlide[];
  backgroundColor?: string;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  queueSlides,
  backgroundColor = "#000000",
}) => {
  const frame = useCurrentFrame();

  // Timing constants
  const INSTOP_START = 6;
  const INHOLDOUT_START = 8;
  const STOPOUT_START = 17;
  const OUT_END = 66;

  const totalDuration = OUT_END;

  // Fade inn bakgrunn over 9 frames (start)
  const backgroundFadeIn = interpolate(frame, [0, 9], [0, 1], {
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

      {/* Queue slides - alle rendres samtidig */}
      {queueSlides.map((slide, index) => {
        // Bestem start frame basert på type
        let startFrame = 0;
        if (slide.type === "InStop") startFrame = INSTOP_START;
        else if (slide.type === "InHoldOut") startFrame = INHOLDOUT_START;
        else if (slide.type === "StopOut") startFrame = STOPOUT_START;

        return (
          <Sequence
            key={index}
            from={startFrame}
            durationInFrames={totalDuration - startFrame}
          >
            <SingleImageSlide imagePath={slide.image} type={slide.type} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
