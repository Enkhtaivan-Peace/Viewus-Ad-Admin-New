import { css } from "styled-components";
import { ListType } from "components/ComponentsType";
/**
 * 상속시킬 스타일(css) 정의 파일
 */

// 일반 text font 사이즈
export const TextSize = css<{
  size?: string;
}>`
  font-size: ${props => {
    switch (props.size) {
      case "xs":
        return props.theme.fontSize.text.xs;
      case "sm":
        return props.theme.fontSize.text.sm;
      case "md":
        return props.theme.fontSize.text.md;
      case "lg":
        return props.theme.fontSize.text.lg;
      case "xl":
        return props.theme.fontSize.text.xl;
      case "xxl":
        return props.theme.fontSize.text.xxl;
      default:
        return props.theme.fontSize.default;
    }
  }};
`;

// 타이틀 font  사이즈
export const TitleSize = css<{
  size?: string;
}>`
  font-size: ${props => {
    switch (props.size) {
      case "xs":
        return props.theme.fontSize.title.xs;
      case "sm":
        return props.theme.fontSize.title.sm;
      case "md":
        return props.theme.fontSize.title.md;
      case "lg":
        return props.theme.fontSize.title.lg;
      case "xl":
        return props.theme.fontSize.title.xl;
      default:
        return props.theme.fontSize.default;
    }
  }};
`;

// 폰트 두께
export const FontWeight = css<{ weight?: string }>`
  font-weight: ${props => {
    switch (props.weight) {
      case "thin":
        return props.theme.fontWeight.thin;
      case "light":
        return props.theme.fontWeight.light;
      case "medium":
        return props.theme.fontWeight.medium;
      case "regular":
        return props.theme.fontWeight.regular;
      case "exBold":
        return props.theme.fontWeight.exBold;
      default:
        return props.theme.fontWeight.bold;
    }
  }};
`;
export const FontFamily = css<{ font?: string }>`
  font-family: ${props => {
    switch (props.font) {
      case "light":
        return props.theme.fontFamily.light;
      case "normal":
        return props.theme.fontFamily.normal;
      case "bold":
        return props.theme.fontFamily.bold;
      case "extrabold":
        return props.theme.fontFamily.extraBold;
      default:
        return props.theme.fontWeight.bold;
    }
  }};
`;

// 폰트 정렬
export const TextAlign = css<{ align?: string }>`
  text-align: ${props => {
    switch (props.align) {
      case "center":
        return "center";
      case "right":
        return "right";
      default:
        return "left";
    }
  }};
`;

// flex 교차축에서 items의 정렬 방법 설정
export const FlexAlighItem = css<{ flexAlign?: string }>`
  align-items: ${props => {
    switch (props.flexAlign) {
      case "start":
        return "flex-start";
      case "center":
        return "center";
      case "end":
        return "flex-end";
      case "strech":
        return "strech";
      default:
        return "center";
    }
  }};
`;

// flex items의 줄바꿈 설정
export const FlexWrap = css<{ flexWrap?: boolean }>`
  flex-wrap: ${props => (props.flexWrap === true ? "wrap" : "nowrap")};
`;

// flex 메인축 방향 정렬
export const FlexJustifyContent = css<{
  flexContent?: "start" | "center" | "end" | "between" | "around";
}>`
  justify-content: ${props => {
    switch (props.flexContent) {
      case "start":
        return "flex-start";
      case "center":
        return "center";
      case "end":
        return "flex-end";
      case "between":
        return "space-between";
      case "around":
        return "space-around";
      default:
        return "flex-start";
    }
  }};
`;

export const Padding = css<{
  padding?: string;
  customPad?: string;
}>`
  padding: ${props => {
    switch (props.padding) {
      case "xs":
        return "8px";
      case "sm":
        return "12px";
      case "md":
        return "16px";
      case "lg":
        return "25px ";
      case "xl":
        return "35px";
      case "custom":
        return props.customPad;
      default:
        return "0";
    }
  }};
`;

export const InputPadding = css<{
  styleType?: string;
}>`
  padding: ${props => {
    switch (props.styleType) {
      case ListType.NORMAL:
        return "6px";
      case ListType.ACTIVITY_PP:
        return "5px";
      case ListType.ACTIVITY:
        return "5px 5px 5px 10px";
      case ListType.SWITCHED:
        return "8px 12px";
      case ListType.SINGLECLICKED:
        return "8px 12px";
      case ListType.LOGIN:
        return "16px 12px";
      case ListType.CONTENTLIST:
        return "8px 12px";
      default:
        return "10px";
    }
  }};
`;

export const InputFontSize = css<{
  styleType?: string;
}>`
  font-size: ${props => {
    switch (props.styleType) {
      case ListType.LOGIN:
        return "14px";
      case ListType.SWITCHED:
        return "8px";
      case ListType.CONTENTLIST:
        return "8px";
      case ListType.ACTIVITY:
        return "10px";
      case ListType.ACTIVITY_PP:
        return "10px";
      default:
        return "14px";
    }
  }};
`;
export const InputBorder = css<{
  styleType?: string;
}>`
  border: ${props => {
    switch (props.styleType) {
      case ListType.LOGIN:
        return "1px solid #E0E0E0";
      case ListType.CONTENTLIST:
        return "1px solid #E0E0E0";
      case ListType.ACTIVITY:
        return css`
          border: 1px solid #e0e0e0;
          border-left: none;
          border-top: 1px solid #e0e0e0;
          border-right: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
        `;
      default:
        return "1px solid #E0E0E0";
    }
  }};
`;
export const InputBorderRadius = css<{
  styleType?: string;
}>`
  border-radius: ${props => {
    switch (props.styleType) {
      case ListType.SWITCHED:
        return `100px`;
      case ListType.CONTENTLIST:
        return "100px";
      case ListType.ACTIVITY:
        return "0px";
      case ListType.ACTIVITY_PP:
        return "0px";
      default:
        return `3px`;
    }
  }};
`;

export enum Size {
  XS = "xs",
  XSM = "xsm",
  SM = "sm",
  XMD = "xmd",
  MD = "md",
  LMD = "lmd",
  LG = "lg",
  XL = "xl",
  XXL = "xxl",
}

// form 관련 넓이
export const WFrom = css<{ size: Size }>`
  width: ${props => {
    switch (props.size) {
      case "xs":
        return "56";
      case "xsm":
        return "75";
      case "sm":
        return "100";
      case "xmd":
        return "150";
      case "md":
        return "240";
      case "lmd":
        return "300";
      case "lg":
        return "500";
      case "xl":
        return "600";
      case "xxl":
        return "700";
    }
  }}px !important;
`;
