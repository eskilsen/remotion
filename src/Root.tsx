import "./index.css";
import { Composition } from "remotion";
import { PhotoCarouselTest } from "./Compositions/PhotoCarouselTest";
import { HeadlineSlideTest } from "./Compositions/HeadlineSlideTest";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ImageCarouselTest"
        component={PhotoCarouselTest}
        durationInFrames={70}
        fps={25}
        width={1080}
        height={1920}
      />
      <Composition
        id="HeadlineSlideTest"
        component={HeadlineSlideTest}
        durationInFrames={80}
        fps={25}
        width={1080}
        height={1920}
      />
    </>
  );
};
