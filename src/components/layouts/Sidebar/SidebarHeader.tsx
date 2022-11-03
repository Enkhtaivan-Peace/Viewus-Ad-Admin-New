import React, { FC } from "react";
import { CusText } from "components/ui/typography";
import { FontFamilyKIND } from "components/ComponentsType";
import styled from "styled-components";
import useAuth from "../../../pages/login/store/authHook";
import { Position, Wrapper } from "styles/components";

const Centered = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
`;
const SibebarHeaderWrapper = styled.div`
  width: 100%;
  padding: 20px 5px;
  border-bottom: 1px solid #e0e0e0;
`;

const SidebarHeader: FC = (): JSX.Element => {
  const { user_name } = useAuth();
  return (
    <Wrapper width={"200px"} padding="0 10px">
      <SibebarHeaderWrapper>
        <Centered>
          <CusText text="콘텐츠 AD 관리" font={FontFamilyKIND.BOLD} size="xl" />
          <CusText text={`${user_name} 관리자`} size="sm" />
        </Centered>
      </SibebarHeaderWrapper>
    </Wrapper>
  );
};

export default SidebarHeader;
