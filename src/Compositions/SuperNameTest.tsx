import { AbsoluteFill } from "remotion";
import { SuperNameA } from "../components/SuperName/SuperNameA";
import { vgTheme } from "../config/theme";

export const SuperNameTest = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: vgTheme.black }}>
      <SuperNameA
        name="Kristoffer Stokkerud"
        title="Grafisk designer"
        placement="bottom"
        animation="Animate in and out"
      />
    </AbsoluteFill>
  );
};
