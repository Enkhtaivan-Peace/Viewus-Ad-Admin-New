import React from "react";
import styled from "styled-components";
import { IconBtn } from "../../styles/components";

export interface SortButtonProps {
  onSortAsc: () => void;
  onSortDesc: () => void;
}

const SortWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 14px;
`;

const SortUp = styled.div`
  margin-bottom: 1px;
  width: 8px;
  height: 8px;
  background: url("/images/icon/icon_above.svg") no-repeat;
`;

const SortDown = styled.div`
  margin-top: 1px;
  width: 8px;
  height: 8px;
  background: url("/images/icon/icon_below.svg") no-repeat;
`;

const SortButton = ({
  onSortAsc,
  onSortDesc,
}: SortButtonProps): JSX.Element => {
  return (
    <SortWrapper>
      <IconBtn>
        <SortUp onClick={onSortAsc} />
      </IconBtn>
      <IconBtn>
        <SortDown onClick={onSortDesc} />
      </IconBtn>
    </SortWrapper>
  );
};

export default SortButton;
