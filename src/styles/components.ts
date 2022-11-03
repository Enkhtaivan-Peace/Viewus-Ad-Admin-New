import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
import {
  TitleSize,
  TextSize,
  FontWeight,
  FontFamily,
  TextAlign,
  FlexWrap,
  FlexAlighItem,
  FlexJustifyContent,
  Padding,
  InputPadding,
  InputFontSize,
  InputBorder,
  InputBorderRadius,
} from "styles/styleds";
import { DirectionType } from "components/ComponentsType";

/**
 * 컴포넌트 단위(width html tag) 스타일 정의 파일
 */

/**
 * h3외의 태그로 만들어야 할 경우 component as="태그명" 사용
 * 다른 컴포넌트도 태그가 바뀔경우 마찬가지 사용
 */
export const Title = styled.h3<{
  inline?: boolean;
  mgBottom?: number;
  mgTop?: number;
  size?: string;
  weight?: string;
  align?: string;
  mgRight?: number;
  mgLeft?: number;
  color?: string;
  width?: string;
}>`
  ${TitleSize};
  ${FontWeight};
  ${TextAlign}
  width: ${props => props.inline && "200px"};
  color: ${props => (props.color ? props.color : "")};
  width: ${props => (props.width ? props.width : "auto")};
  margin-bottom: ${props =>
    props.mgBottom === undefined
      ? 0
      : props.mgBottom === 0
      ? 0
      : props.mgBottom}px;
  font-family: ${props => props.theme.fontFamily.title};
  letter-spacing: 0.2px;
  margin-right: ${props =>
    props.mgRight === undefined
      ? 0
      : props.mgRight === 0
      ? 0
      : props.mgRight}px;
  margin-left: ${props =>
    props.mgLeft === undefined ? 0 : props.mgTop === 0 ? 0 : props.mgLeft}px;
`;

export const Text = styled.p<{
  size?: string;
  font?: string;
  weight?: string;
  align?: string;
  color?: string;
  mgBottom?: number;
  mgTop?: number;
  mgRight?: number;
  mgLeft?: number;
  truncate?: boolean;
  width?: string;
}>`
  ${FontFamily};
  ${TextSize};
  ${TextAlign}
  white-space: ${props =>
    props.truncate ? "nowrap" + " !important" : "pre-line"};
  color: ${props => {
    switch (props.color) {
      case "positive":
        return `var(--positive)`;
      case "error":
        return `var(--negative)`;
      case "success":
        return `var(--success)`;
      case "disabled":
        return `var(--font-disabled)`;
      case "description":
        return `var(--font-grey)`;
      default:
        return `${props.color ? props.color : "var(--font-primary)"};`;
    }
  }};
  font-weight: ${props => (props.weight ? props.weight : "500")};
  margin-bottom: ${props =>
    props.mgBottom === undefined
      ? 0
      : props.mgBottom === 0
      ? 0
      : props.mgBottom}px;
  margin-top: ${props =>
    props.mgTop === undefined ? 0 : props.mgTop === 0 ? 0 : props.mgTop}px;
  margin-right: ${props =>
    props.mgRight === undefined
      ? 0
      : props.mgRight === 0
      ? 0
      : props.mgRight}px;
  margin-left: ${props =>
    props.mgLeft === undefined ? 0 : props.mgTop === 0 ? 0 : props.mgLeft}px;
  width: ${props => (props.width ? props.width : "auto")};
`;

/**
 * input, select 등의 요소가 연속으로 배치될때 사용
 * 바로 아래 자식 요소들을 정렬시킴
 * Row(가로 방향으로 자식 엘리먼트 배치), Col(세로방향으로 배치) <InputGroup.Row></InputGroup.Row>
 */
interface IElementGroup {
  flexAlign?: "start" | "center" | "end" | "strech";
  flexWrap?: boolean;
  flexContent?: "start" | "center" | "end" | "between" | "around";
}

export const ElementGroup = {
  Row: styled.div<IElementGroup>`
    ${FlexWrap};
    ${FlexAlighItem};
    ${FlexJustifyContent};

    display: flex;
    flex-direction: row;

    & > * {
      margin: 3px 6px 3px 0;
    }

    & > label {
      margin-right: 10px;
    }

    & > *:last-child {
      margin-right: 0;
    }
  `,
  Col: styled.div<IElementGroup>`
    ${FlexWrap};
    ${FlexAlighItem};
    display: flex;
    flex-direction: column;

    & > * {
      margin-top: 6px;
    }

    & > *:first-child {
      margin-top: 0;
    }
  `,
};

/**
 * InputDate 여러개 쓸때 사용
 */
export const DateGroup = styled.div`
  display: flex;
  align-items: center;

  & > span {
    margin: 0 6px;
  }
`;

/**
 * table
 */

export const TableContainer = styled.div<{
  direction: DirectionType;
  over?: boolean;
  height?: number;
}>`
  border-bottom: 1px solid var(--border-dark);
  & table {
    table-layout: fixed;
    min-width: 100%;
    border-top: none;
    background-color: transparent;
    & thead {
      border-bottom: 1px solid var(--border-primary);
      & th {
        height: 50px;
      }
    }
    & tr {
      border-top: 1px solid var(--border-primary);
      &:first-child {
        border-top: 0;
      }
    }
    & th,
    & td {
      height: 67px;
      padding: 10px;
      vertical-align: middle;
      white-space: nowrap;
      text-align: center;
      &.space-normal {
        white-space: normal;
      }
    }
    & th {
      //background-color: var(--bg-table-head);
      font-weight: 500;
      font-size: 12px;

      word-break: keep-all;
      & em {
        margin-left: 2px;
        color: var(--negative);
      }
    }
    & td {
      color: var(--font-primary);
    }
  }
  ${props => (props.over ? "overflow: auto;" : "")}
  ${props => (props.height ? `max-height: ${props.height}px;` : "")}
  ${props => {
    switch (props.direction) {
      case DirectionType.ROW:
        return css`
          & th,
          & td {
            text-align: left;
          }
          & tbody table thead th {
            background-color: var(--bg-table-head);
          }
        `;
      case DirectionType.COLUMN:
        return css`
          & th,
          & td {
            padding: 15px 10px;
            height: 57px;
            font-size: 13px;
          }
          & th {
            border-left: 1px solid var(--border-primary);
            text-align: center;
          }
          & tr > th:first-child,
          & tr > td:first-child {
            border-left: 0;
          }
          & thead th {
            padding: 15px 10px;
          }
          & tbody th {
            border-left: 1px solid var(--border-primary);
            font-size: 14px;
            background-color: #fff;
            font-weight: 400;
          }
          & tbody table thead th {
            background-color: var(--bg-table-head);
          }
          & td {
            border-left: 1px solid var(--border-primary);
            text-align: center;
          }
        `;
    }
  }}
`;

export const ScrollTable = styled.div<{ height?: number }>`
  ${props => {
    if (props.height) {
      return css`
        display: block;
        max-height: ${props.height}px;
        overflow: auto;
        overscroll-behavior: contain;

        &::-webkit-scrollbar {
          display: none;
        }

        table {
          border-top: 0;
          thead {
            display: none;
          }
        }
      `;
    }
  }}
`;

/**
 *
 */

export const VerticalMiddle = styled.span`
  line-height: 32px;
  vertical-align: middle !important;
`;

export const Input = styled.input<{
  inputSize?: string;
  padding?: string;
  borderR?: number;
  fontSize?: number;
  styleType?: string;
  shape?: string;
}>`
  width: ${props =>
    props.inputSize ? props.inputSize + " !important" : "100%"};
  ${InputPadding}
  ${InputFontSize}
  ${InputBorder}
  ${InputBorderRadius}
  color: var(--font-primary);
`;

export const ListWrapper = styled.section`
  position: relative;
  margin-top: 80px;
`;

export const SelectWrapper = styled.div`
  min-width: 120px;
  text-align: left;
`;

export const SelectBox = styled.select`
  width: 150px;
  font-weight: 400;
  font-size: 1rem;
  color: var(--font-primary);
  text-align: center;
  padding: 16px 10px;
  border-radius: 3px;
  cursor: pointer;
  z-index: 99;
  border: 1px solid var(--border-primary);
  & option {
  }
`;

export const ListTitleBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
`;

/**
 * button list group
 */
interface IButtonList extends IElementGroup {
  position?: "top" | "bottom";
  minWidth?: number;
}

const ButtonGroupCommon = css<IButtonList>`
  display: flex;
  ${FlexWrap};
  ${FlexAlighItem};
  ${FlexJustifyContent};
  margin-left: -3px;
  margin-right: -3px;

  ${props => {
    switch (props.position) {
      case "top":
        return css`
          margin-bottom: 27px;
        `;
      case "bottom":
        return css`
          margin-top: 27px;
        `;
    }
  }}

  button {
    min-width: ${props => (props.minWidth && props.minWidth) || 100}px;
  }
`;

export const ButtonGroup = {
  Row: styled.div<IButtonList>`
    ${ButtonGroupCommon}
    flex-direction: row;

    button {
      margin: 0 3px;
    }
  `,
  Col: styled.div<IButtonList>`
    ${ButtonGroupCommon}
    flex-direction: column;

    button {
      margin-top: 6px;

      &:first-child {
        margin-top: 0;
      }
    }
  `,
};

export const SearchCounting = styled.p`
  margin-bottom: 10px;
  text-align: right;
  letter-spacing: -0.3px;
  & span {
    color: #3e66fb;
  }
`;

export const CellLink = styled(Link)`
  display: inline-block;
  width: 160px;
  color: #064cff;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: all 0.3s;

  &:hover {
    text-decoration: underline;
  }
`;

export const StaffCellLink = styled(Link)`
  display: inline-block;
  width: auto;
  color: #064cff;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: all 0.3s;

  &:hover {
    text-decoration: underline;
  }
`;

export const Wrapper = styled.div<{
  column?: boolean;
  gap?: string;
  padding?: string;
  margin?: string;
  grid?: boolean;
  col?: number;
  bg?: string;
  borderB?: boolean;
  borderT?: boolean;
  width?: string;
  minWidth?: string;
  heightFull?: boolean;
  resMt?: boolean;
  calcHeight?: boolean;
  overflow?: "visible" | "hidden" | "auto" | "scroll";
  heightScreen?: boolean;
  minus?: number;
}>`
  display: ${props => (props.grid ? "grid" : "flex")};
  position: relative;
  flex-wrap: ${props => props.grid && "wrap"};
  flex-basis: ${props => props.grid && "auto"};
  flex-direction: ${props => (!props.grid && props.column ? "column" : "row")};
  width: ${props => (props.width ? props.width : "100%")};
  min-width: ${props => (props.minWidth ? props.minWidth : props.width)};
  height: ${props =>
    props.heightScreen
      ? `calc(100vh - ${props.minus ? 47 + props.minus + "px" : "47px"})`
      : props.heightFull
      ? "100%"
      : "auto"};
  grid-template-columns: ${props =>
    props.grid && `repeat(${props.col ? props.col : "3"}, 1fr)`};
  gap: ${props => (props.gap ? props.gap : "0px")};
  padding: ${props => (props.padding ? props.padding : "0")};
  margin: ${props => (props.margin ? props.margin : "0")};
  margin-top: ${props => (props.resMt ? "5" : "0")}px;
  background: ${props => (props.bg ? props.bg : "transparent")};
  border-top: ${props => (props.borderT ? "1px solid #C1C1C1" : "none")};
  border-bottom: ${props => (props.borderB ? "1px solid #C1C1C1" : "none")};
  overflow: ${props => (props.overflow ? props.overflow : "")};

  @media (max-width: 1430px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 920px) {
    width: 100%;
  }
  @media (min-width: 920px) {
    margin-top: 0;
  }
`;

export const Responsive = styled.div<{
  column?: boolean;
  mr?: boolean;
  ml?: boolean;
  width?: string;
}>`
  display: flex;
  width: ${props => (props.width ? props.width : "100%")};
  flex-direction: row;
  flex-basis: auto;
  padding: "0";
  margin-right: ${props => (props.mr ? "5px" : "0")};
  margin-left: ${props => (props.ml ? "5px" : "0")};

  @media (max-width: 920px) {
    flex-direction: column;
    width: 100%;
    color: green;
  }
`;

export const WhiteLayer = styled.div<{
  padding?: string;
  width?: string;
}>`
  height: 100%;
  min-height: calc(100vh - 47px);
  width: ${props => (props.width ? props.width : "100%")};
  padding: ${props => (props.padding ? props.padding : "0")};
  background-color: var(--primary);
  overflow: hidden;
`;

export const Position = styled.div<{
  xAxis?: string;
  yAxis?: string;
  gap?: string;
  margin?: string;
  widthFull?: boolean;
  heightFull?: boolean;
}>`
  display: flex;
  justify-content: ${props => (props.yAxis ? props.yAxis : "center")};
  align-items: ${props => (props.xAxis ? props.xAxis : "center")};
  width: ${props => (props.widthFull ? "100%" : "auto")};
  gap: ${props => (props.gap ? props.gap : "0px")};
  margin: ${props => (props.margin ? props.margin : "0")};
  height: ${props => (props.heightFull ? "100%" : "auto")};
`;

export const Item = styled.div<{
  padding?: string;
  customPad?: string;
  margin?: string;
  width?: string;
  bg?: string;
  border?: string;
  borderRadius?: string;
}>`
  display: block;
  ${Padding};
  margin: ${props => (props.margin ? props.margin : "0")};
  width: ${props => (props.width ? props.width : "auto")};
  border-radius: ${props => (props.borderRadius ? props.borderRadius : "0")};
  border: ${props => (props.border ? props.border : "0")};
  background: ${props => (props.bg ? props.bg : "transparent")};
`;

export const Border = styled.div<{
  full?: boolean;
  bottom?: boolean;
  top?: boolean;
  left?: boolean;
  right?: boolean;
  padding?: string;
  margin?: string;
  borderWidth?: number;
}>`
  border: ${props =>
    props.full
      ? `${props.borderWidth ? `${props.borderWidth}` : "1"}px solid #f6f6f6;`
      : "none"};
  border-bottom: ${props =>
    props.bottom
      ? `${props.borderWidth ? `${props.borderWidth}` : "1"}px solid #f6f6f6;`
      : "none"};
  border-top: ${props =>
    props.top
      ? `${props.borderWidth ? `${props.borderWidth}` : "1"}px solid #f6f6f6;`
      : "none"};
  border-left: ${props =>
    props.left
      ? `${props.borderWidth ? `${props.borderWidth}` : "1"}px solid #f6f6f6;`
      : "none"};
  border-right: ${props =>
    props.right
      ? `${props.borderWidth ? `${props.borderWidth}` : "1"}px solid #f6f6f6;`
      : "none"};
  padding: ${props => (props.padding ? props.padding : "0")};
  margin: ${props => (props.margin ? props.margin : "0")};
  width: -webkit-fill-available;
  height: 5px; // ????
  background: grey;
`;
export const IconBtn = styled.div<{
  ml?: string;
  mr?: string;
  padding?: string;
  width?: string;
  small?: boolean;
}>`
  width: ${props => (props.width ? props.width : "0px")};
  margin-left: ${props => (props.ml ? props.ml : "0")};
  margin-right: ${props => (props.mr ? props.mr : "0")};
  margin-bottom: ${props => (props.small ? "-5" : "0")}px;
  cursor: pointer;
  button {
    margin: 0;
    padding: ${props => (props.padding ? props.padding : "0")};
    border: none;
    outline: none;
    background: none;
  }
`;
export const PanelContainer = styled.div<{
  mr?: boolean;
  ml?: boolean;
  first?: boolean;
}>`
  width: 100%;
  height: 100%;
  margin-left: 0;
  margin-right: 0;
  overflow: auto;
  @media (min-width: 920px) {
    margin-left: ${props => (props.ml ? "5" : "0")}px;
    margin-right: ${props => (props.mr ? "5" : "0")}px;
  }
`;
