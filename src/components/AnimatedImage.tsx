// src/components/AnimatedImage.tsx
import { Img, staticFile } from "remotion";
import { CSSProperties } from "react";

export type ImageAspectRatio = "1:1" | "7:9" | "9:7";

export interface AnimatedImageProps {
  src: string;
  aspectRatio: ImageAspectRatio;
  style?: CSSProperties;
}

export const AnimatedImage: React.FC<AnimatedImageProps> = ({
  src,
  aspectRatio,
  style,
}) => {
  const aspectMap = {
    "1:1": 1,
    "7:9": 7 / 9,
    "9:7": 9 / 7,
  };

  const aspect = aspectMap[aspectRatio];

  const containerStyle: CSSProperties = {
    ...style,
    width: "100%",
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
