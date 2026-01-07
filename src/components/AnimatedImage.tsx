import { Img, staticFile } from "remotion";
import { CSSProperties } from "react";

export type ImageAspectRatio = "1:1" | "4:5" | "5:4";
export type ImageStyle = "Analog" | "Digital" | "Clean";
export type ImageAlignment =
  | "Left"
  | "Center-left"
  | "Center"
  | "Center-right"
  | "Right"; // TODO

export interface AnimatedImageProps {
  src: string;
  format: ImageAspectRatio;
  cssStyle?: CSSProperties;
  style?: ImageStyle;
}

export const AnimatedImage = ({
  src,
  format,
  cssStyle,
}: AnimatedImageProps) => {
  const aspectMap = {
    "1:1": 1,
    "4:5": 7 / 9,
    "5:4": 9 / 7,
  };

  const aspect = aspectMap[format];

  const containerStyle: CSSProperties = {
    ...cssStyle,
    maxHeight: "100%",
    aspectRatio: `${aspect}`,
    position: "relative",
    overflow: "hidden",
  };

  const imageStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center center",
  };

  return (
    <div style={containerStyle}>
      <Img src={staticFile(src)} style={imageStyle} />
    </div>
  );
};
