import { measureText } from "@remotion/layout-utils";
import { CSSProperties, useCallback, useMemo } from "react";
import { useCurrentFrame, interpolate, Easing, AbsoluteFill } from "remotion";
import { vgTheme } from "../config/theme";
import { VerticalAlignmentStyle } from "./PhotoCarousel";

const FONT_FAMILY = "'VG Effekt Variable', sans-serif";
const FONT_WEIGHT = "700";
const LINE_GAP = 20;
const FULL_WIDTH = 1080;
const FULL_HEIGHT = 1920;
const PADDING = 80;

const TEXT_SIZE_CONFIG = {
  Small: {
    widthPercent: 0.6,
    heightPercent: 0.5,
    maxFontSize: 80,
  },
  Medium: {
    widthPercent: 0.75,
    heightPercent: 0.65,
    maxFontSize: 120,
  },
  Large: {
    widthPercent: 1,
    heightPercent: 1,
    maxFontSize: 160,
  },
};

interface HeadlineSlideProps {
  text: string;
  text_size: "Small" | "Medium" | "Large";
  color_combination:
    | "White/Black"
    | "Burgundy/White"
    | "Black/White"
    | "White/Transparent";
  animation?: "Animate in and out" | "Animate in" | "Animate out" | "None";
  placement?: VerticalAlignmentStyle;
}

export const HeadlineSlide = ({
  text,
  text_size,
  color_combination,
  placement = "Center",
  animation = "Animate in and out",
}: HeadlineSlideProps) => {
  const frame = useCurrentFrame();

  const sizeConfig = TEXT_SIZE_CONFIG[text_size];
  const AVAILABLE_WIDTH = (FULL_WIDTH - PADDING * 2) * sizeConfig.widthPercent;
  const AVAILABLE_HEIGHT =
    (FULL_HEIGHT - PADDING * 2) * sizeConfig.heightPercent;
  const MAX_FONT_SIZE = sizeConfig.maxFontSize;

  const colors = {
    "White/Black": { backgroundColor: vgTheme.white, color: vgTheme.black },
    "Burgundy/White": {
      backgroundColor: vgTheme.burgundy,
      color: vgTheme.white,
    },
    "Black/White": { backgroundColor: vgTheme.black, color: vgTheme.white },
    "White/Transparent": {
      backgroundColor: "transparent",
      color: vgTheme.white,
    },
  }[color_combination];

  const verticalAlignment = {
    Top: {
      justifyContent: "flex-start",
      paddingTop: "10%",
      paddingBottom: "0",
    },
    "Center-Top": {
      justifyContent: "flex-start",
      paddingTop: "25%",
      paddingBottom: "0",
    },
    Center: { justifyContent: "center", paddingTop: "0", paddingBottom: "0" },
    "Center-Bottom": {
      justifyContent: "flex-end",
      paddingTop: "0",
      paddingBottom: "25%",
    },
    Bottom: {
      justifyContent: "flex-end",
      paddingTop: "0",
      paddingBottom: "10%",
    },
  }[placement]!;

  const splitIntoLines = useCallback(
    (text: string, fontSize: number): string[] => {
      const words = text.replace(/\n/g, " ").split(" ");
      const wordCount = words.length;

      if (wordCount <= 3) {
        return [words.join(" ")];
      }

      const lines: string[] = [];
      let currentLine = "";
      let wordsSinceLastBreak = 0;

      words.forEach((word, index) => {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const cleanLine = testLine.replace(/\[|\]/g, "");
        const width = measureText({
          text: cleanLine,
          fontSize,
          fontFamily: FONT_FAMILY,
          fontWeight: FONT_WEIGHT,
        }).width;

        const fitsInWidth = width <= AVAILABLE_WIDTH;
        const isLastWord = index === words.length - 1;
        const shouldBreak =
          (!fitsInWidth && currentLine) ||
          (lines.length === 0 &&
            wordsSinceLastBreak >= Math.ceil(wordCount / 2));

        if (shouldBreak && !isLastWord) {
          lines.push(currentLine);
          currentLine = word;
          wordsSinceLastBreak = 1;
        } else {
          currentLine = testLine;
          wordsSinceLastBreak++;
        }
      });

      if (currentLine) {
        lines.push(currentLine);
      }

      return lines;
    },
    [AVAILABLE_WIDTH],
  );

  const { fontSize, lines } = useMemo(() => {
    let minSize = 20;
    let maxSize = MAX_FONT_SIZE;
    let iterations = 0;
    const maxIterations = 20;

    while (maxSize - minSize > 1 && iterations < maxIterations) {
      const currentSize = (minSize + maxSize) / 2;
      const currentLines = splitIntoLines(text, currentSize);

      const longestLineWidth = currentLines.reduce((max, line) => {
        const cleanLine = line.replace(/\[|\]/g, "");
        const width = measureText({
          text: cleanLine,
          fontSize: currentSize,
          fontFamily: FONT_FAMILY,
          fontWeight: FONT_WEIGHT,
        }).width;
        return Math.max(max, width);
      }, 0);

      const lineHeight = currentSize * 1.2;
      const totalHeight =
        currentLines.length * lineHeight + (currentLines.length - 1) * LINE_GAP;

      const fitsWidth = longestLineWidth <= AVAILABLE_WIDTH;
      const fitsHeight = totalHeight <= AVAILABLE_HEIGHT;

      if (fitsWidth && fitsHeight) {
        minSize = currentSize;
      } else {
        maxSize = currentSize;
      }

      iterations++;
    }

    return {
      fontSize: minSize,
      lines: splitIntoLines(text, minSize),
    };
  }, [text, MAX_FONT_SIZE, AVAILABLE_WIDTH, AVAILABLE_HEIGHT, splitIntoLines]);

  const parseTextLine = (line: string) => {
    const parts = line.split(/(\[.*?\])/g);
    return parts.map((part, index) => {
      if (part.startsWith("[") && part.endsWith("]")) {
        const content = part.slice(1, -1);
        return (
          <span key={index} style={{ color: vgTheme.red }}>
            {content}
          </span>
        );
      }
      return part;
    });
  };

  const ANIMATION_IN_START = 3;
  const ANIMATION_IN_DURATION = 10;
  const LINE_STAGGER_DELAY = 3;
  const HOLD_DURATION = 45;
  const ANIMATION_OUT_START =
    ANIMATION_IN_START + ANIMATION_IN_DURATION + HOLD_DURATION;
  const ANIMATION_OUT_DURATION = 10;

  const getLineAnimation = (lineIndex: number) => {
    const inStart = ANIMATION_IN_START + lineIndex * LINE_STAGGER_DELAY;
    const inEnd = inStart + ANIMATION_IN_DURATION;

    const slideIn = interpolate(frame, [inStart, inEnd], [100, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.ease),
    });

    const reversedIndex = lines.length - 1 - lineIndex;
    const outStart = ANIMATION_OUT_START + reversedIndex * LINE_STAGGER_DELAY;
    const outEnd = outStart + ANIMATION_OUT_DURATION;

    const slideOut = interpolate(frame, [outStart, outEnd], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    });

    let translateY = 0;
    if (animation === "None") {
      translateY = 0;
    } else if (animation === "Animate in") {
      if (frame < inEnd) {
        translateY = slideIn;
      } else {
        translateY = 0;
      }
    } else if (animation === "Animate out") {
      if (frame >= outStart) {
        translateY = slideOut;
      } else {
        translateY = 0;
      }
    } else {
      if (frame < inEnd) {
        translateY = slideIn;
      } else if (frame >= outStart) {
        translateY = slideOut;
      } else {
        translateY = 0;
      }
    }

    return { translateY };
  };

  const lineStyle: CSSProperties = {
    color: colors.color,
    fontSize: `${fontSize}px`,
    fontFamily: FONT_FAMILY,
    fontWeight: FONT_WEIGHT,
    textAlign: "center",
    margin: 0,
    lineHeight: 1.2,
    filter:
      color_combination === "White/Transparent"
        ? "drop-shadow(0 3px 15px rgba(0,0,0,0.6))"
        : "none",
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.backgroundColor,
        display: "flex",
        flexDirection: "column",
        justifyContent: verticalAlignment.justifyContent,
        alignItems: "center",
        paddingTop: verticalAlignment.paddingTop,
        paddingBottom: verticalAlignment.paddingBottom,
        padding: `${PADDING}px`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: `${AVAILABLE_WIDTH}px`,
          maxHeight: `${AVAILABLE_HEIGHT}px`,
          position: "relative",
          zIndex: 1,
        }}
      >
        {lines.map((line, lineIndex) => {
          const { translateY } = getLineAnimation(lineIndex);
          return (
            <div
              key={lineIndex}
              style={{
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                style={{
                  ...lineStyle,
                  transform: `translateY(${translateY}%)`,
                }}
              >
                {parseTextLine(line)}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
