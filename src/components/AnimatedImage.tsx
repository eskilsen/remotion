import { Img, staticFile } from "remotion";
import { CSSProperties } from "react";
import { ImageAspectRatio, ImageStyle } from "../types/imageTypes";
import { NoiseOverlay } from "../utils/NoiseOverlay";
import { DigitalPixelOverlay } from "../utils/DigitalPixelOverlay";

export interface AnimatedImageProps {
  src: string;
  format: ImageAspectRatio;
  cssStyle?: CSSProperties;
  style: ImageStyle;
  usedAsBackground?: boolean;
}

export const AnimatedImage = ({
  src,
  format,
  style,
  cssStyle,
  usedAsBackground,
}: AnimatedImageProps) => {
  const aspectMap = {
    "1:1": 1,
    "4:5": 7 / 9,
    "5:4": 9 / 7,
  };

  const aspect = aspectMap[format];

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
    objectPosition: "center center",
    filter: filterChain,
  };

  const VignetteOverlay = () => {
    return (
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `
          radial-gradient(
            ellipse at center,
            transparent 50%,
            rgba(101, 67, 33, 0.5) 100%
          )
        `,
          pointerEvents: "none",
        }}
      />
    );
  };

  const imageSrc =
    typeof src === "string" && src.startsWith("images/")
      ? staticFile(src)
      : src;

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
    </div>
  );
};
