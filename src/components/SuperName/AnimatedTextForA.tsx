import { useCurrentFrame, interpolate, Easing } from "remotion";
import { AnimationVariants } from "./SuperNameA";
import { vgTheme } from "../../config/theme";

interface AnimatedTextWithBoxProps {
  text: string;
  fontSize: number;
  color?: string;
  backgroundColor: string;
  padding?: string;
  animate?: AnimationVariants;
}

const splitWordInThree = (word: string): string[] => {
  const length = word.length;
  const partSize = Math.ceil(length / 3);
  return [
    word.slice(0, partSize),
    word.slice(partSize, partSize * 2),
    word.slice(partSize * 2),
  ].filter((part) => part.length > 0);
};

const getCharAnimation = (
  frame: number,
  charIndex: number,
  textStartFrame: number,
  framesPerBatch: number,
  charsPerBatch: number,
) => {
  const batchNumber = Math.floor(charIndex / charsPerBatch);
  const batchStartFrame = textStartFrame + batchNumber * framesPerBatch;
  const charFrame = frame - batchStartFrame;

  return {
    opacity: interpolate(charFrame, [0, 5], [0, 1], {
      // 3 -> 2 = raskere
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.ease),
    }),

    // TRANSLATEY HASTIGHET - lavere tall = raskere bevegelse
    translateY: interpolate(charFrame, [0, 10], [-20, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.ease),
    }),
  };
};

const AnimatedChar = ({
  char,
  charIndex,
  charsShown,
  frame,
  textStartFrame,
  framesPerBatch,
  charsPerBatch,
  animate,
}: {
  char: string;
  charIndex: number;
  charsShown: number;
  frame: number;
  textStartFrame: number;
  framesPerBatch: number;
  charsPerBatch: number;
  animate?: AnimationVariants;
}) => {
  const needsAnimation =
    animate === "Animate in" || animate === "Animate in and out";

  const isVisible = !needsAnimation || charIndex < charsShown;

  if (!isVisible) {
    return <span style={{ display: "inline-block", opacity: 0 }}>{char}</span>;
  }

  const { opacity, translateY } = needsAnimation
    ? getCharAnimation(
        frame,
        charIndex,
        textStartFrame,
        framesPerBatch,
        charsPerBatch,
      )
    : { opacity: 1, translateY: 0 };

  return (
    <span
      style={{
        display: "inline-block",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {char}
    </span>
  );
};

const WordPart = ({
  part,
  startIndex,
  charsShown,
  frame,
  textStartFrame,
  framesPerBatch,
  charsPerBatch,
  animate,
}: {
  part: string;
  startIndex: number;
  charsShown: number;
  frame: number;
  textStartFrame: number;
  framesPerBatch: number;
  charsPerBatch: number;
  animate?: AnimationVariants;
}) => {
  const chars = part.split("").map((char, localIndex) => {
    const charIndex = startIndex + localIndex;
    return (
      <AnimatedChar
        animate={animate}
        key={charIndex}
        char={char}
        charIndex={charIndex}
        charsShown={charsShown}
        frame={frame}
        textStartFrame={textStartFrame}
        framesPerBatch={framesPerBatch}
        charsPerBatch={charsPerBatch}
      />
    );
  });
  return <span style={{ display: "inline-block" }}>{chars}</span>;
};

const Word = ({
  word,
  startIndex,
  charsShown,
  frame,
  isLastWord,
  textStartFrame,
  framesPerBatch,
  charsPerBatch,
  animate,
}: {
  word: string;
  startIndex: number;
  charsShown: number;
  frame: number;
  isLastWord: boolean;
  textStartFrame: number;
  framesPerBatch: number;
  charsPerBatch: number;
  animate?: AnimationVariants;
}) => {
  const parts = splitWordInThree(word);
  let currentIndex = startIndex;

  const needsAnimation =
    animate === "Animate in" || animate === "Animate in and out";

  const showSpace =
    !isLastWord &&
    (!needsAnimation || currentIndex + word.length <= charsShown);

  return (
    <span style={{ display: "inline-block" }}>
      {parts.map((part, partIndex) => {
        const partStartIndex = currentIndex;
        currentIndex += part.length;
        return (
          <WordPart
            animate={animate}
            key={partIndex}
            part={part}
            startIndex={partStartIndex}
            charsShown={charsShown}
            frame={frame}
            textStartFrame={textStartFrame}
            framesPerBatch={framesPerBatch}
            charsPerBatch={charsPerBatch}
          />
        );
      })}
      {showSpace && (
        <span style={{ display: "inline-block", width: "0.25em" }}> </span>
      )}
    </span>
  );
};

export const AnimatedTextWithBox = ({
  text,
  fontSize,
  color = "white",
  backgroundColor,
  padding = "5px 24px",
  animate = "Animate in and out",
}: AnimatedTextWithBoxProps) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  const TEXT_START_FRAME = 2;
  const FRAMES_PER_BATCH = 2; // Hver 2 frames vises nye bokstaver
  const CHARS_PER_BATCH = 4; // 4 bokstaver om gangen
  const textFrame = frame - TEXT_START_FRAME;

  const needsTextAnimation =
    animate === "Animate in" || animate === "Animate in and out";

  const totalChars = text.replace(/ /g, "").length;

  // Vis 4 og 4 bokstaver
  const charsShown = needsTextAnimation
    ? Math.floor(textFrame / FRAMES_PER_BATCH) * CHARS_PER_BATCH
    : totalChars + 100;

  const BOX_DURATION = 10;
  const needsBoxAnimation =
    animate === "Animate in" || animate === "Animate in and out";

  const boxProgress = needsBoxAnimation
    ? interpolate(frame, [0, BOX_DURATION], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      })
    : 1;

  const wordsWithIndices = words.reduce<
    Array<{ word: string; startIndex: number }>
  >((acc, word) => {
    const lastIndex =
      acc.length > 0
        ? acc[acc.length - 1].startIndex + acc[acc.length - 1].word.length + 1
        : 0;
    return [...acc, { word, startIndex: lastIndex === 0 ? 0 : lastIndex }];
  }, []);

  const isTypingComplete = charsShown >= totalChars;
  const showCursor = needsTextAnimation && !isTypingComplete;
  const cursorOpacity = showCursor
    ? interpolate(frame % 10, [0, 5], [1, 0])
    : 0;

  return (
    <div
      style={{
        position: "relative",
        display: "block",
      }}
    >
      <div
        style={{
          fontFamily: "VG serif variable",
          fontSize,
          fontWeight: "bold",
          padding,
          visibility: "hidden",
          borderLeft: "16px solid transparent",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          borderRadius: "4px 4px 4px 0px",
          right: 0,
          backgroundColor,
          borderLeft: `16px solid ${vgTheme.darkRed}`,
          padding,
          height: "100%",
          clipPath: needsBoxAnimation
            ? `inset(0 ${(1 - boxProgress) * 100}% 0 0)`
            : "none",
        }}
      >
        <div
          style={{
            fontFamily: "VG serif variable",
            fontSize,
            color,
            fontWeight: 600,
            whiteSpace: "nowrap",
            position: "relative",
          }}
        >
          {wordsWithIndices.map(({ word, startIndex }, wordIndex) => (
            <Word
              key={wordIndex}
              word={word}
              startIndex={startIndex}
              charsShown={charsShown}
              frame={frame}
              isLastWord={wordIndex === words.length - 1}
              textStartFrame={TEXT_START_FRAME}
              framesPerBatch={FRAMES_PER_BATCH}
              charsPerBatch={CHARS_PER_BATCH}
              animate={animate}
            />
          ))}
          {/* Cursor */}
          {showCursor && (
            <span
              style={{
                display: "inline-block",
                width: "5px",
                height: `${fontSize}px`,
                backgroundColor: color,
                marginLeft: "15px",
                opacity: frame > 10 ? cursorOpacity : 0,
                verticalAlign: "middle",
              }}
            />
          )}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "4px",
            backgroundColor: vgTheme.white,
            borderRadius: "0 0 4px 0",
          }}
        />
      </div>
    </div>
  );
};
// Hvit variant
export const AnimatedBoxWithTextFade = ({
  text,
  fontSize,
  color = "white",
  backgroundColor,
  padding = "5px 24px",
  startFrame = 0,
  animate = "Animate in and out",
}: AnimatedTextWithBoxProps & { startFrame?: number }) => {
  const frame = useCurrentFrame();
  const adjustedFrame = frame - startFrame;

  const needsAnimation =
    animate === "Animate in" || animate === "Animate in and out";

  // Boksen vokser ut fra 0 til 100% over 15 frames
  const boxProgress = needsAnimation
    ? interpolate(adjustedFrame, [0, 15], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const textFrame = adjustedFrame - 5;
  const textOpacity = needsAnimation
    ? interpolate(textFrame, [0, 12], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const textTranslateY = needsAnimation
    ? interpolate(textFrame, [0, 12], [-10, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Skjul helt før startFrame hvis animasjon er aktivert
  if (needsAnimation && adjustedFrame < 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "relative",
        backgroundColor,
        padding,
        width: "fit-content",
        borderRadius: "0px 0px 4px 4px",
        transformOrigin: "top center",
        transform: `scaleY(${boxProgress})`,
        overflow: "hidden",
      }}
    >
      {/* Animert border som separat element */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "16px",
          transformOrigin: "top center",
          height: "100%",
          backgroundColor: vgTheme.darkRed,
          transform: `scaleY(${boxProgress})`,
        }}
      />
      <div
        style={{
          fontFamily: "VG Sans Variable",
          fontSize,
          color,
          transform: `scaleY(${1 / (boxProgress || 0.01)})`,
          paddingLeft: "8px",
        }}
      >
        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textTranslateY}px)`,
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};
