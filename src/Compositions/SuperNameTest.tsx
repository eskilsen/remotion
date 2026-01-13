import { AbsoluteFill } from "remotion";
import { SuperNameA } from "../components/SuperName/SuperNameA";
import { vgTheme } from "../config/theme";
import { SuperNameB } from "../components/SuperName/SuperNameB";

export const SuperNameTest = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: vgTheme.gray }}>
      <SuperNameA
        name="Kristoffer Stokkerud"
        title="Grafisk designer"
        placement="top"
        animation="Animate in and out"
      />
      <SuperNameB
        name="Even Høibråten Hognestad"
        title="Sønn av Eskil"
        placement="bottom"
        animation="None"
      />
    </AbsoluteFill>
  );
};
