import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import {
  AnimatedBoxWithTextFade,
  AnimatedTextWithBox,
} from "./AnimatedTextForA";
import { vgTheme } from "../../config/theme";
import { CSSProperties } from "react";

type VerticalPosition =
  | "center"
  | "top-center"
  | "top"
  | "center-bottom"
  | "bottom";

export type AnimationVariants =
  | "Animate in and out"
  | "Animate in"
  | "Animate out"
  | "None";

export interface SuperNameProps {
  name: string;
  title: string;
  placement?: VerticalPosition;
  animation?: AnimationVariants;
}

export const getPositionStyles = (
  position: VerticalPosition,
): CSSProperties => {
  const positions: Record<VerticalPosition, CSSProperties> = {
    center: {
      top: "50%",
      transform: "translateY(-50%)",
    },
    "top-center": {
      top: "25%",
    },
    top: {
      top: "10%",
    },
    "center-bottom": {
      top: "75%",
    },
    bottom: {
      bottom: "10%",
    },
  };
  return positions[position];
};

export const SuperNameA = ({
  name,
  title,
  placement = "center",
  animation = "Animate in and out",
}: SuperNameProps) => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  const ENTER_DURATION = 12;
  const EXIT_DURATION = 10;
  const exitFrame = durationInFrames - EXIT_DURATION;

  // Beregn clipPath basert på animation prop
  let clipPathValue = "inset(0% 0% 0% 0%)";

  if (animation === "Animate in and out") {
    // Animasjon inn - vokser fra venstre mot høyre
    if (frame < ENTER_DURATION) {
      const enterProgress = interpolate(frame, [0, ENTER_DURATION], [100, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.ease),
      });
      clipPathValue = `inset(0% ${enterProgress}% 0% 0%)`;
    }
    // Animasjon ut - skjules mot venstre
    else if (frame >= exitFrame) {
      const exitProgress = interpolate(
        frame,
        [exitFrame, durationInFrames],
        [0, 100],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        },
      );
      clipPathValue = `inset(0% 0% 0% ${exitProgress}%)`;
    }
  } else if (animation === "Animate in") {
    // Kun animasjon inn - vokser fra venstre mot høyre
    if (frame < ENTER_DURATION) {
      const enterProgress = interpolate(frame, [0, ENTER_DURATION], [100, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.ease),
      });
      clipPathValue = `inset(0% ${enterProgress}% 0% 0%)`;
    }
  } else if (animation === "Animate out") {
    // Kun animasjon ut - skjules mot venstre
    if (frame >= exitFrame) {
      const exitProgress = interpolate(
        frame,
        [exitFrame, durationInFrames],
        [0, 100],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        },
      );
      clipPathValue = `inset(0% 0% 0% ${exitProgress}%)`;
    }
  }

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 60,
          display: "flex",
          flexDirection: "column",
          gap: 0,
          clipPath: clipPathValue,

          height: "178px",
          ...getPositionStyles(placement),
        }}
      >
        <AnimatedTextWithBox
          text={name}
          fontSize={64}
          color={vgTheme.white}
          backgroundColor={vgTheme.red}
          animate={animation}
        />
        <AnimatedBoxWithTextFade
          text={title}
          startFrame={20}
          fontSize={32}
          color={vgTheme.darkRed}
          backgroundColor={vgTheme.white}
          animate={animation}
        />
      </div>
    </AbsoluteFill>
  );
};
