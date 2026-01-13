import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getPositionStyles, SuperNameProps } from "./SuperNameA";
import { vgTheme } from "../../config/theme";

interface AnimatedLineProps {
  line: string;
  lineIndex: number;
  startFrame: number;
  totalDuration: number;
  animateIn: boolean;
  animateOut: boolean;
}

interface AnimatedLine2Props {
  line: string;
  startFrame: number;
  totalDuration: number;
  animateIn: boolean;
  animateOut: boolean;
}

const AnimatedLine2 = ({
  line,
  totalDuration,
  animateIn,
  animateOut,
}: AnimatedLine2Props) => {
  const frame = useCurrentFrame();
  const LINE2_START = 19;
  const OUT_START = totalDuration - 24;

  const splitIndex = Math.floor(line.length / 2);
  const firstPart = line.slice(0, splitIndex);
  const secondPart = line.slice(splitIndex);

  // IN animation
  const firstPartClip = animateIn
    ? interpolate(frame, [LINE2_START, LINE2_START + 4], [0, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 100; // Hvis ikke animateIn, vis full tekst

  // OUT animation: clipPath mot høyre (skjuler fra venstre)
  const clipPathOut = animateOut
    ? interpolate(frame, [OUT_START, OUT_START + 15], [0, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.ease),
      })
    : 0;

  return (
    <div
      style={{
        display: "flex",
        position: "absolute",
        left: 20,
        clipPath:
          animateOut && frame >= OUT_START
            ? `inset(0 0 0 ${clipPathOut}%)`
            : undefined,
      }}
    >
      {/* Første del */}
      <span
        style={{
          clipPath: `inset(0 ${100 - firstPartClip}% 0 0)`,
          display: "inline-block",
        }}
      >
        {firstPart}
      </span>

      {/* Andre del - hver bokstav individuelt */}
      <span style={{ display: "inline-flex" }}>
        {secondPart.split("").map((letter, index) => {
          const letterStartFrame = LINE2_START + 4 + index;

          const letterRotate = animateIn
            ? interpolate(
                frame,
                [letterStartFrame, letterStartFrame + 4],
                [90, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )
            : 0; // Hvis ikke animateIn, vis rett opp

          const letterOpacity = animateIn
            ? interpolate(
                frame,
                [letterStartFrame, letterStartFrame + 1],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )
            : 1; // Hvis ikke animateIn, vis full opacity

          return (
            <span
              key={`${letter}-${index}`}
              style={{
                display: "inline-block",
                transformOrigin: "bottom left",
                transform: `rotateZ(${letterRotate}deg)`,
                opacity: letterOpacity,
              }}
            >
              {letter}
            </span>
          );
        })}
      </span>
    </div>
  );
};

const AnimatedLine = ({
  line,
  lineIndex,
  startFrame,
  totalDuration,
  animateIn,
  animateOut,
}: AnimatedLineProps) => {
  const frame = useCurrentFrame();
  const OUT_START = totalDuration - 24;

  // Hvis linje 2, bruk spesiell animasjon
  if (lineIndex === 1) {
    return (
      <AnimatedLine2
        line={line}
        startFrame={startFrame}
        totalDuration={totalDuration}
        animateIn={animateIn}
        animateOut={animateOut}
      />
    );
  }

  // Linje 1: ClipPath IN animasjon (frame 4->5)
  const clipPathIn = animateIn
    ? interpolate(frame, [startFrame, startFrame + 1], [0, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 100; // Hvis ikke animateIn, vis full tekst

  // Linje 1: OUT clipPath (skjuler fra venstre)
  const clipPathOut = animateOut
    ? interpolate(frame, [OUT_START, OUT_START + 17], [0, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.ease),
      })
    : 0;

  // Kombiner IN og OUT clipPath
  const finalClipPath =
    frame >= OUT_START && animateOut
      ? `inset(0 0 0 ${clipPathOut}%)`
      : `inset(0 ${100 - clipPathIn}% 0 0)`;

  // Linje 1: Translate opp (starter frame 6)
  const translateY = animateIn
    ? interpolate(frame, [startFrame + 6, startFrame + 12], [60, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0; // Hvis ikke animateIn, ingen translate

  return (
    <div
      style={{
        clipPath: finalClipPath,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {line}
    </div>
  );
};

interface CursorProps {
  x: number;
  y: number;
  blinkFrame?: number;
  height?: number;
  width?: number;
  totalDuration: number;
  animateIn: boolean;
  animateOut: boolean;
}

export const Cursor = ({
  x,
  y,
  blinkFrame = 2,
  height = 50,
  width = 10,
  totalDuration,
  animateIn,
  animateOut,
}: CursorProps) => {
  const frame = useCurrentFrame();
  const ANIMATE_START = 18;
  const END_BLINK = 31;
  const OUT_START = totalDuration - 24;
  const OUT_TEXT_END = OUT_START + 18;

  // IN blink mønster
  const blinkPattern = [
    blinkFrame - 1,
    blinkFrame,
    blinkFrame + 5,
    blinkFrame + 7,
    blinkFrame + 9,
    ANIMATE_START,
    ANIMATE_START + 2,
    ANIMATE_START + 5,
    END_BLINK,
  ];

  const opacityPattern = [0, 1, 0, 1, 0, 1, 0, 1, 1];

  // OUT fase: cursor blinker alene de siste 6 frames
  if (animateOut && frame >= OUT_TEXT_END) {
    const outBlinkPattern = [
      OUT_TEXT_END,
      OUT_TEXT_END + 2,
      OUT_TEXT_END + 4,
      OUT_TEXT_END + 6,
    ];
    const outOpacityPattern = [0, 1, 0, 1];

    const outOpacity = interpolate(frame, outBlinkPattern, outOpacityPattern, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        style={{
          position: "absolute",
          left: x + 22 + 400,
          top: y,
          width: `${width}px`,
          height: `${height}px`,
          backgroundColor: vgTheme.red,
          opacity: outOpacity,
        }}
      />
    );
  }

  // Normal IN animation
  const opacity = animateIn
    ? interpolate(frame, blinkPattern, opacityPattern, {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1; // Hvis ikke animateIn, vis full opacity

  const positionX = animateIn
    ? interpolate(frame, [ANIMATE_START - 1, ANIMATE_START], [0, 22], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.cubic,
      })
    : 22; // Hvis ikke animateIn, fast posisjon

  // OUT animation: cursor translateX og clipPath samtidig
  const cursorXOut =
    animateOut && frame >= OUT_START && frame < OUT_TEXT_END
      ? interpolate(frame, [OUT_START, OUT_TEXT_END], [0, 400], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.ease),
        })
      : 0;

  // ClipPath ut samtidig med translateX
  const cursorClipOut =
    animateOut && frame >= OUT_START && frame < OUT_TEXT_END
      ? interpolate(frame, [OUT_START, OUT_TEXT_END], [0, 100], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.ease),
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x + positionX + cursorXOut,
        top: y,
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: vgTheme.red,
        opacity,
        clipPath:
          cursorClipOut > 0 ? `inset(0 0 0 ${cursorClipOut}%)` : undefined,
      }}
    />
  );
};

export const SuperNameB = ({
  name,
  title,
  placement = "center",
  animation = "Animate in and out",
}: SuperNameProps) => {
  const words = name.split(" ");
  const firstLine = words.slice(0, -1).join(" ");
  const secondLine = words[words.length - 1];

  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const START_BOX_ANIMATION_FRAME = 32;
  const OUT_START = durationInFrames - 24;

  // Determine which animations to run
  const animateIn =
    animation === "Animate in and out" || animation === "Animate in";
  const animateOut =
    animation === "Animate in and out" || animation === "Animate out";

  const lines = [firstLine, secondLine];

  // Box IN animation
  const boxProgress = animateIn
    ? interpolate(
        frame,
        [START_BOX_ANIMATION_FRAME, START_BOX_ANIMATION_FRAME + 8],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )
    : 1; // Hvis ikke animateIn, full størrelse

  // Box OUT animation: clipPath fra venstre
  const boxClipOut = animateOut
    ? interpolate(frame, [OUT_START - 7, OUT_START + 10], [0, 100], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.ease),
      })
    : 0;

  const textOpacity = animateIn
    ? interpolate(
        frame,
        [START_BOX_ANIMATION_FRAME + 3, START_BOX_ANIMATION_FRAME + 8],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )
    : 1; // Hvis ikke animateIn, full opacity

  const textTranslateY = animateIn
    ? interpolate(
        frame,
        [START_BOX_ANIMATION_FRAME + 3, START_BOX_ANIMATION_FRAME + 8],
        [-10, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )
    : 0; // Hvis ikke animateIn, ingen translate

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
          height: "180px",
          width: "100%",
          flexDirection: "column",
          ...getPositionStyles(placement),
        }}
      >
        <Cursor
          x={0}
          y={65}
          totalDuration={durationInFrames}
          animateIn={animateIn}
          animateOut={animateOut}
        />

        <div
          style={{
            color: vgTheme.white,
            fontFamily: "VG Effekt Variable Complete",
            fontSize: "60px",
            fontWeight: 700,
            display: "flex",
            position: "absolute",
            left: "20px",
            flexDirection: "column",
            lineHeight: "60px",
          }}
        >
          {lines.map((line, index) => (
            <div key={index}>
              <AnimatedLine
                line={line}
                lineIndex={index}
                startFrame={4}
                totalDuration={durationInFrames}
                animateIn={animateIn}
                animateOut={animateOut}
              />
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            fontSize: "22px",
            bottom: 0,
            clipPath:
              animateOut && frame >= OUT_START
                ? `inset(0 0 0 ${boxClipOut}%)`
                : undefined,
          }}
        >
          <div
            style={{
              fontFamily: "VG Effekt Variable",
              borderRadius: "0px 0px 7px 0px",
              backgroundColor: vgTheme.darkerRed,
              transformOrigin: "top left",
              transform: `scaleY(${boxProgress})`,
              color: vgTheme.white,
              overflow: "hidden",
              padding: "7px 20px",
              marginLeft: "22px",
              letterSpacing: "2px",
            }}
          >
            <div
              style={{
                opacity: textOpacity,
                transform: `translateY(${textTranslateY}px)`,
              }}
            >
              {title}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
