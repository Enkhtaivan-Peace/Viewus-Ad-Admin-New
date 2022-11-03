import { CardTextSize } from "components/ComponentsType";
import useLayout from "components/layouts/hooks/useLayout";
import React, { FC, useState, useEffect } from "react";
import styled from "styled-components";
import { Text } from "styles/components";
import { CusText } from "./typography";
interface ILoadMore {
  text: string;
  perFetch: number;
}
const OutlineBtn = styled.button`
  outline: none;
  border: none;
  background: none;
  padding: 0;
  margin: 0;
`;
const LoadMoreButton: FC<ILoadMore> = ({ text, perFetch }): JSX.Element => {
  const { pagenameUrl } = useLayout();
  const handleClick = (): void => {};
  return (
    <OutlineBtn onClick={handleClick}>
      <CusText text={text} color="#b4b4b4" size={CardTextSize.XL} />
    </OutlineBtn>
  );
};
export default LoadMoreButton;
