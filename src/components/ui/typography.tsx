import React, { FC } from "react";
import { Text, Title } from "styles/components";
interface TypoProps {
  text?: string;
  title?: boolean;
  font?: string;
  color?: string;
  size?: string;
  weight?: string;
}

export const CusText: FC<TypoProps> = ({
  text,
  font,
  size,
  color,
  title,
}): JSX.Element => {
  if (title) {
    return (
      <Title color={color} size={size}>
        {text}
      </Title>
    );
  }
  return (
    <Text size={size} font={font} color={color}>
      {text}
    </Text>
  );
};
