import { PhotoCarousel } from "../components/PhotoCarousel";
import trump from "../assets/images/Photo_02.png";

export const PhotoCarouselTest = () => {
  return (
    <PhotoCarousel
      credits="Eskil Hognestad"
      format={"1:1"}
      image={trump}
      backgroundColor="Black"
      style="Digital"
      alignment="Center"
      animation="From right"
    />
  );
};
