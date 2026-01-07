import "./index.css";
import { Composition } from "remotion";
import { PhotoCarouselTest } from "./Compositions/PhotoCarouselTest";

import { AnimatedImageTest } from "./Compositions/AnimatedImageTest";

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
        id="AnimatedImageTest"
        component={AnimatedImageTest}
        durationInFrames={150}
        fps={25}
        width={1920}
        height={1080}
      />
    </>
  );
};
