// src/compositions/AnimatedImageTest.tsx
import { AbsoluteFill } from "remotion";
import { AnimatedImage } from "../components/AnimatedImage";

export const AnimatedImageTest: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a0f0f", padding: 50 }}>
      {/* Test 1: Kvadratisk 1:1 */}
      <div style={{ position: "absolute", top: 50, left: 50 }}>
        <div style={{ width: 300, border: "2px solid white", padding: 10 }}>
          <div style={{ color: "white", marginBottom: 10 }}>1:1 (Kvadrat)</div>
          <AnimatedImage src="images/Photo_02.png" aspectRatio="1:1" />
        </div>
      </div>

      {/* Test 2: Portrett 7:9 */}
      <div style={{ position: "absolute", top: 50, left: 400 }}>
        <div style={{ width: 300, border: "2px solid yellow", padding: 10 }}>
          <div style={{ color: "yellow", marginBottom: 10 }}>
            7:9 (Portrett)
          </div>
          <AnimatedImage src="images/Photo_05.png" aspectRatio="7:9" />
        </div>
      </div>

      {/* Test 3: Landskap 9:7 */}
      <div style={{ position: "absolute", top: 50, left: 750 }}>
        <div style={{ width: 300, border: "2px solid lime", padding: 10 }}>
          <div style={{ color: "lime", marginBottom: 10 }}>9:7 (Landskap)</div>
          <AnimatedImage src="images/Photo_05.png" aspectRatio="9:7" />
        </div>
      </div>

      {/* Test 4: objectFit="contain" */}
      <div style={{ position: "absolute", top: 450, left: 50 }}>
        <div style={{ width: 300, border: "2px solid cyan", padding: 10 }}>
          <div style={{ color: "cyan", marginBottom: 10 }}>
            1:1 - Contain (ingen crop)
          </div>
          <AnimatedImage src="images/Photo_05.png" aspectRatio="1:1" />
        </div>
      </div>

      {/* Test 5: objectFit="cover" (default) */}
      <div style={{ position: "absolute", top: 450, left: 400 }}>
        <div style={{ width: 300, border: "2px solid magenta", padding: 10 }}>
          <div style={{ color: "magenta", marginBottom: 10 }}>
            1:1 - Cover (cropped)
          </div>
          <AnimatedImage src="images/Photo_05.png" aspectRatio="1:1" />
        </div>
      </div>
    </AbsoluteFill>
  );
};
