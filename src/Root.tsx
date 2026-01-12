import "./index.css";
import { Composition } from "remotion";
import { PhotoCarouselTest } from "./Compositions/PhotoCarouselTest";
import { HeadlineSlideTest } from "./Compositions/HeadlineSlideTest";
import { AnimatedImageTest } from "./Compositions/AnimatedImageTest";
import { AnimatedTextTest } from "./Compositions/AnimatedTextTest";
import { SuperNameTest } from "./Compositions/SuperNameTest";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ImageCarouselTest"
        component={PhotoCarouselTest}
        durationInFrames={85}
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
      <Composition
        id="AnimatedImageTest"
        component={AnimatedImageTest}
        durationInFrames={80}
        fps={25}
        width={1080}
        height={1920}
      />
      <Composition
        id="AnimatedTextTest"
        component={AnimatedTextTest}
        durationInFrames={80}
        fps={25}
        width={1080}
        height={1920}
      />

      <Composition
        id="SuperNameTest"
        component={SuperNameTest}
        durationInFrames={120}
        fps={25}
        width={1080}
        height={1920}
      />
    </>
  );
};
