import { PhotoCarousel } from "../components/PhotoCarousel";
import trump from "../assets/images/Photo_02.png";

export const PhotoCarouselTest = () => {
  return (
    <PhotoCarousel
      credits="Eskil Hognestad"
      format={"4:5"}
      image={trump}
      backgroundColor="Black"
      style="Clean"
      alignment="Center"
      animation="From left"
    />
  );
};
