import { PhotoCarousel } from "../components/PhotoCarousel";
import trump from "../assets/images/Photo_02.png";

export const PhotoCarouselTest = () => {
  return (
    <PhotoCarousel format={"4:5"} image={trump} backgroundColor="Burgundy" />
  );
};
