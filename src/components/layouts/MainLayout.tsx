import React, { FC } from "react";
import styled from "styled-components";
import { Wrapper } from "styles/components";
import { Header, Sidebar } from "./index";
interface MainLayoutProps {
  children: JSX.Element;
}

const AppWrapper = styled.div`
  background-color: var(--default);
`;
const PageWrapper = styled.div`
  /* width: calc(100% - 220px); */
  width: 100%;
  height: inherit;
  margin: 5px 0 0 0;
  padding-left: 205px;
`;

const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  return (
    <AppWrapper>
      <Wrapper column>
        <Header />
        <Wrapper width="100%" style={{ marginTop: "42px", zIndex: "0" }}>
          <Sidebar />
          <PageWrapper>{children}</PageWrapper>
        </Wrapper>
      </Wrapper>
    </AppWrapper>
  );
};

export default React.memo(MainLayout);
