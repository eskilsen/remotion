import { Img, staticFile } from "remotion";
import { CSSProperties } from "react";
import {
  ImageAlignment,
  ImageAspectRatio,
  ImageStyle,
} from "../types/imageTypes";
import { NoiseOverlay } from "../utils/NoiseOverlay";
import { DigitalPixelOverlay } from "../utils/DigitalPixelOverlay";
import { VignetteOverlay } from "../utils/VignetteOverlay";

export interface AnimatedImageProps {
  src: string;
  format: ImageAspectRatio;
  cssStyle?: CSSProperties;
  style: ImageStyle;
  usedAsBackground?: boolean;
  credits?: string;
  alignment: ImageAlignment;
}

export const AnimatedImage = ({
  src,
  format,
  style,
  cssStyle,
  usedAsBackground,
  credits,
  alignment,
}: AnimatedImageProps) => {
  const aspectMap = {
    "1:1": 1,
    "4:5": 7 / 9,
    "5:4": 9 / 7,
  };

  const aspect = aspectMap[format];

  const alignmentMap: Record<ImageAlignment, string> = {
    Left: "left center",
    "Center-left": "25% center",
    Center: "center center",
    "Center-right": "75% center",
    Right: "right center",
  };

  const STYLE_PRESETS: Record<ImageStyle, CSSProperties> = {
    Analog: {
      filter:
        "sepia(0.05) hue-rotate(-1deg) saturate(0.92) brightness(1.02) contrast(1)",
    },
    Digital: {
      filter: "saturate(1.1) contrast(1.05) brightness(1.01)",
    },
    Clean: {
      filter: "none",
    },
  };

  const stylePreset = STYLE_PRESETS[style];

  const blurFilter = usedAsBackground ? "blur(25px)" : "none";
  const filterChain = stylePreset.filter
    ? `${stylePreset.filter} ${blurFilter}`
    : blurFilter;

  const containerStyle: CSSProperties = {
    ...stylePreset,
    ...cssStyle,
    maxHeight: "100%",
    aspectRatio: `${aspect}`,
    position: "relative",
    overflow: "hidden",
    borderRadius:
      style === "Analog" ? "4px" : style === "Digital" ? "25px" : "0px",
  };

  const imageStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: alignmentMap[alignment],
    filter: filterChain,
  };

  const imageSrc =
    typeof src === "string" && src.startsWith("images/")
      ? staticFile(src)
      : src;

  const CreditsOverlay = () => {
    return (
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 10,
          height: "100%",
          display: "flex",
          alignItems: "flex-start",
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        <div
          style={{
            writingMode: "vertical-rl",

            fontSize: "20px",
            fontWeight: "500",
            letterSpacing: "2px",
            color: "rgba(255, 255, 255, 0.8)",
            fontFamily: "VG Sans Variable",
          }}
        >
          {credits}
        </div>
      </div>
    );
  };

  return (
    <div style={containerStyle}>
      <Img src={imageSrc} style={imageStyle} />
      {style === "Analog" && (
        <>
          <NoiseOverlay />
          <VignetteOverlay />
        </>
      )}
      {style === "Digital" && (
        <>
          <DigitalPixelOverlay />
        </>
      )}
      {credits && !usedAsBackground && <CreditsOverlay />}
    </div>
  );
};
