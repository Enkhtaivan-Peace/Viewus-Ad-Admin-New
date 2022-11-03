import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  width: 100%;
`;
export const HeaderStyled = styled.header`
  display: flex;
  align-items: center;
  height: 50px;
  padding: 10px;
  background: teal;
`;
export const MainWrapper = styled.div<{ isFullWidth?: boolean }>`
  margin-top: 10px;
  margin-left: ${({ isFullWidth }) => (isFullWidth ? 0 : 200)}px;
  height: 100vh;
  background: teal;
  transition: 0.3s ease-in-out;
`;
export const Main = styled.main`
  position: relative;
  padding: 10px;
`;

export const SidebarStyled = styled.aside<{ isHidden?: boolean }>`
  padding: 10px;
  position: absolute;
  top: 60px;
  left: 0;
  width: ${({ isHidden }) => (isHidden ? "0" : "190")}px;
  height: 100vh;
  opacity: ${({ isHidden }) => (isHidden ? 0 : 1)};
  background: teal;
  transition: 0.3s ease-in-out;
`;

export const FooterStyled = styled.footer<{ isFullWidth: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 30px;
  padding: 10px;
  position: absolute;
  bottom: 0;
  width: calc(100% - ${({ isFullWidth }) => (isFullWidth ? 0 : 200)}px);
  background: saddlebrown;
  transition: 0.3s ease-in-out;
`;
