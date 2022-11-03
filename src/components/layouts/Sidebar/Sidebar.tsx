import React, { FC } from "react";
import Menu from "components/menu/Menu";
import { Item, Wrapper, WhiteLayer } from "styles/components";
import SidebarHeader from "./SidebarHeader";
import styled from "styled-components";
const SideContainer = styled.div`
  position: fixed;
  width: 200px;
  min-height: calc(100vh - 47px);
  margin: 5px 0 0 0;
  z-index: 1;
`;
const Sidebar: FC = (): JSX.Element => {
  return (
    <SideContainer>
      <WhiteLayer>
        <Wrapper column heightScreen overflow="auto">
          <SidebarHeader />
          <Menu />
        </Wrapper>
      </WhiteLayer>
    </SideContainer>
  );
};

export default React.memo(Sidebar);
