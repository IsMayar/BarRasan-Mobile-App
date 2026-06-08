// src/shared/ui/components/BackgroundSvg.tsx
import React from "react";
import { Dimensions } from "react-native";
import Svg, { Defs, ClipPath, Rect, Path } from "react-native-svg";
import { tokens } from "../../../theme/tokens";

export default function BackgroundSvg(): React.JSX.Element {
  const { width } = Dimensions.get("window");
  const height = (868 / 400) * width;

  return (
    <Svg width={width} height={height} viewBox="0 0 400 868">
      <Defs>
        <ClipPath id="clip">
          <Path d="M15 0H385C393.284 0 400 6.71573 400 15V853C400 861.284 393.284 868 385 868H15C6.71573 868 0 861.284 0 853V15C0 6.71573 6.71573 0 15 0Z" />
        </ClipPath>
      </Defs>
      <Rect
        x="0"
        y="0"
        width="400"
        height="868"
        fill={tokens.colors.neutral.background}
        clipPath="url(#clip)"
      />
    </Svg>
  );
}
