import { NewImageCarousel, QueueSlide } from "../components/NewImageCarousel";

export const ImageCarouselTest: React.FC = () => {
  const queueSlides: QueueSlide[] = [
    {
      image: "images/Photo_02.png",
      type: "InStop" as const,
    },
    {
      image: "images/Photo_02.png",
      type: "InHoldOut" as const,
    },
    {
      image: "images/Photo_02.png",
      type: "StopOut" as const,
    },
  ];

  return (
    <NewImageCarousel
      aspectRatio={"1:1"}
      queueSlides={queueSlides}
      backgroundColor="#2a0f0f"
    />
  );
};
