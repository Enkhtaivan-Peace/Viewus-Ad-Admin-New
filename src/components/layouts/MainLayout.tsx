import React, { FC } from "react";
import styled from "styled-components";
import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Container, Main, MainWrapper } from "./_style";
import { useWindowSize } from "usehooks-ts";

interface MainLayoutProps {
  children: JSX.Element;
}
const MainLayout: FC<MainLayoutProps> = ({ children }) => {
  const { width } = useWindowSize();
  const hidden: boolean = width < 720 ? true : false;
  return (
    <Container>
      <Header />
      <Sidebar hidden={hidden} />
      <MainWrapper isFullWidth={width < 720 ? true : false}>
        <Main>{children}</Main>
        <Footer isFullWidth={width < 720 ? true : false} />
      </MainWrapper>
    </Container>
  );
};

export default React.memo(MainLayout);
