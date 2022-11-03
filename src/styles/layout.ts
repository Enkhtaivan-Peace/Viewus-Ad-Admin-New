import styled from "styled-components";

/**
 * 화면 레이아웃을 구성하는 큰 골격에 대한 정의 파일
 * className 혼용
 */

// 윈도우 팝업 스타일
export const PopupWrapper = styled.div`
  overflow-y: auto;
  background: #fff;
  .content {
    position: relative;
    padding-top: 15px;
  }

  .list-wrapper {
    margin-top: 50px;
  }
`;

export const PopupHeader = styled.section`
  width: 100%;
  position: relative;
  background-color: #fff;
  z-index: 99;
  padding-right: 5px;
  &.is-scroll {
    top: -100%;
  }

  & .is-fixed {
    position: fixed;
    top: 0;
    left: 0;
    height: auto;
    padding: 15px;
    border-bottom: 1px solid $border-primary;
    box-shadow: 0 3px 3px rgba(0, 0, 0, 0.1);
    transition: all 0.5s ease-in-out;
  }
`;
export const PopupBody = styled.div`
  margin: 0 auto;
  padding: 40px;
`;

export const Center = styled.div``;
