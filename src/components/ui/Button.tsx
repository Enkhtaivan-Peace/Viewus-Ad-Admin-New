import React, { forwardRef, useCallback, useState } from "react";
import styled, { css, useTheme } from "styled-components";
import { Theme } from "styles/theme";
import {
  ButtonType,
  ButtonColor,
  ButtonSize,
  ButtonIcon,
  ButtonShape,
} from "../ComponentsType";
import SVG from "styles/svgIcon";

const BtnCommon = css<{
  thin?: boolean;
  maxWidth?: string;
  width?: string;
}>`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border-width: ${props => (props.thin ? "1px" : "2px")};
  border-style: solid;
  border-radius: 4px;
  letter-spacing: -0.2px;
  transition: border 0.1s;
  max-width: ${props => (props.maxWidth ? props.maxWidth : "auto")};
  width: ${props => {
    return props.width ? props.width + " !important" : "auto";
  }};

  &:hover {
    cursor: pointer;
  }

  &:disabled,
  &.is-disabled {
    cursor: not-allowed;
  }
`;

const BtnColor = (color?: ButtonColor) => {
  const theme = useTheme() as Theme;
  switch (color) {
    case ButtonColor.PRIMARY:
      return {
        bg: theme.colors.btnPrimary,
        hover: theme.colors.btnPrimaryHover,
        disabled: theme.colors.btnPrimaryDisabled,
      };
    case ButtonColor.DARK:
      return {
        bg: theme.colors.pinkishGrey,
        color: theme.colors.btnDark,
        hover: theme.colors.btnDarkHover,
        disabled: theme.colors.btnDarkDisabled,
      };
    case ButtonColor.BLACK:
      return {
        bg: theme.colors.btnBlack,
        color: theme.colors.btnBlack,
        hover: theme.colors.btnDarkHover,
        disabled: theme.colors.btnDarkDisabled,
      };
    case ButtonColor.NEGATIVE:
      return {
        bg: theme.colors.btnNegative,
        hover: theme.colors.btnNegativeHover,
        disabled: theme.colors.btnNegativeDisabled,
      };
    case ButtonColor.WARNING:
      return {
        bg: theme.colors.btnWarning,
        hover: theme.colors.btnWarningHover,
        disabled: theme.colors.btnWarningDisabled,
      };
    case ButtonColor.POSITIVE:
      return {
        bg: theme.colors.btnPositive,
        hover: theme.colors.btnPositiveHover,
        disabled: theme.colors.btnPositiveDisabled,
      };
    case ButtonColor.WHITE:
      return {
        bg: theme.colors.btnWhite,
        hover: theme.colors.btnWhiteHover,
        disabled: theme.colors.btnWhiteDisabled,
      };
    case ButtonColor.CUSTOMER:
      return {
        bg: theme.colors.btnBlack,
        hover: theme.colors.btnBlackHover,
        disabled: theme.colors.btnBlackDisabled,
      };
    case ButtonColor.LOGIN:
      return {
        bg: theme.colors.btnRed,
        hover: theme.colors.btnRedHover,
        disabled: theme.colors.btnRedDisabled,
      };
    case ButtonColor.CONTENT_1:
      return {
        bg: theme.colors.btnGreen,
        hover: theme.colors.btnGreenHover,
        disabled: theme.colors.btnGreenDisabled,
      };
    case ButtonColor.CONTENT_2:
      return {
        bg: theme.colors.btnBlue,
        hover: theme.colors.btnBlueHover,
        disabled: theme.colors.btnBlueDisabled,
      };
    case ButtonColor.SEARCH:
      return {
        bg: theme.colors.btnDark,
        hover: theme.colors.btnDark,
        disabled: theme.colors.btnDark,
      };
    case ButtonColor.SUCCESS:
      return {
        bg: theme.colors.btnSuccess,
        hover: theme.colors.btnSuccess,
        disabled: theme.colors.btnSuccess,
      };
  }
};

const BtnShape = (shape?: ButtonShape) => {
  switch (shape) {
    case ButtonShape.Round:
      return css`
        border-radius: 100px;
      `;
    case ButtonShape.NORMAL:
      return css`
        border-radius: 0px;
      `;
    default:
      return css`
        border-radius: 2px;
      `;
  }
};

const BtnSize = (btnSize?: ButtonSize, thin?: boolean, ellipsis?: boolean) => {
  const theme = useTheme() as Theme;

  switch (btnSize) {
    case ButtonSize.LG:
      return css`
        padding: 0 25px;
        border-radius: ${ellipsis ? "48px" : "10px"};
        line-height: ${thin ? "58px" : "56px"};
        font-size: ${theme.fontSize.text.lg};
        font-weight: ${theme.fontWeight.bold};
      `;
    case ButtonSize.MD:
      return css`
        padding: 0 25px;
        border-radius: ${ellipsis && "48px"};
        line-height: ${thin ? "48px" : "46px"};
        font-size: ${theme.fontSize.text.lg};
        font-weight: ${theme.fontWeight.bold};
      `;
    case ButtonSize.NORMAL:
      return css`
        padding: 0 20px;
        border-radius: ${ellipsis && "18px"};
        line-height: ${thin ? "38px" : "36px"};
        font-size: ${theme.fontSize.text.lg};
      `;
    case ButtonSize.SM:
      return css`
        padding: 0px 15px;
        border-radius: ${ellipsis && "18px"};
        line-height: ${thin ? "36px" : "34px"};
        font-size: ${theme.fontSize.text.lg};
      `;
    case ButtonSize.XSM:
      return css`
        padding: 0 15px;
        border-radius: ${ellipsis && "18px"};
        line-height: ${thin ? "34px" : "32px"};
        font-size: ${theme.fontSize.text.md};
      `;
    case ButtonSize.XS:
      return css`
        padding: 0 5px;
        border-radius: ${ellipsis && "14px"};
        line-height: ${thin ? "20px" : "20px"};
        font-size: ${theme.fontSize.text.sm};
      `;
    case ButtonSize.XXS:
      return css`
        padding: 0 3px;
        border-radius: ${ellipsis && "12px"};
        line-height: ${thin ? "18px" : "18px"};
        font-size: ${theme.fontSize.text.xs};
      `;
    case ButtonSize.CUSTOMER:
      return css`
        width: auto;
        min-width: 70px;
        padding: 4px 0;
        font-size: 10px;
        border-radius: 2px;
        text-align: center;
        color: #ffff;
      `;
    case ButtonSize.CUSTCARD:
      return css`
        height: 25px;
        padding: 7px 22px 7px 21px;
        border-radius: 100px;
        font-family: Inter;
        font-size: 9px;
        font-weight: 500;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        text-align: center;
        color: #8d8d8d;
        border: solid 0.5px #a7a7a7;
        background-color: #ffff;
      `;
    case ButtonSize.CUSTCARD_1:
      return css`
        height: 25px;
        padding: 7px 22px 7px 21px;
        border-radius: 100px;
        font-family: Inter;
        font-size: 9px;
        font-weight: 500;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        text-align: center;
        color: #363636;
        border: solid 0.5px #363636;
      `;
    case ButtonSize.LOGIN:
      return css`
        width: 300px;
        height: 50px;
        border-radius: 2px;
        background-color: #cd1133;
        font-family: Inter;
        font-size: 18px;
        font-weight: bold;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        letter-spacing: normal;
        text-align: center;
        color: #fff;
        margin-top: 41px;
      `;
    case ButtonSize.CONTENT:
      return css`
        width: auto;
        min-width: 70px;
        padding: 4px 0;
        border-radius: 2px;
        font-size: 10px;
        font-weight: 500;
        line-height: normal;
        text-align: center;
        // color: #363636;
        // background-color: #ffff;
      `;
    case ButtonSize.CONTENT_1:
      return css`
        width: 70px;
        height: 23px;
        border-radius: 2px;
        border: solid 1px #2dc38d;
        background-color: #2dc38d;
        font-family: Inter;
        font-size: 8px;
        font-weight: 500;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        letter-spacing: normal;
        text-align: center;
        color: #ffff;
      `;
    case ButtonSize.CONTENT_2:
      return css`
        width: 70px;
        height: 23px;
        border-radius: 2px;
        border: solid 1px #1ea3c0;
        background-color: #1ea3c0;
        font-family: Inter;
        font-size: 8px;
        font-weight: 500;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        letter-spacing: normal;
        text-align: center;
        color: #ffff;
      `;
    case ButtonSize.CONTENT_PP:
      return css`
        width: 70px;
        height: 20px;
        /* padding: 4px 6px 5px; */
        border-radius: 100px;
        border: solid 0.5px #a7a7a7;
        background-color: var(--white);
        font-family: Inter;
        font-size: 9px;
        font-weight: 500;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        text-align: center;
        color: #8d8d8d;
      `;
    case ButtonSize.PP_Add:
      return css`
        width: 100%;
        height: 26px;
        margin-top: 3px;
        /* padding: 7px 307px; */
        border-radius: 2px;
        border: solid 0.5px #e9e9e9;
        background-color: var(--white);
        font-family: Inter;
        font-size: 10px;
        font-weight: 500;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        text-align: center;
        color: #acacac;
      `;
    case ButtonSize.POPUP:
      return css`
        width: 392px;
        height: 51px;
        border: 0px;
        margin: 3px 4px 0;
        border-top: 1px solid;
        background-color: var(--white);
        font-family: Roboto;
        font-size: 16px;
        font-weight: 500;
        font-stretch: normal;
        font-style: normal;
        line-height: normal;
        text-align: center;
        color: #a1a1a1;
      `;
    case ButtonSize.COPY_POPUP_2:
      return css`
        border: 0px;
        width: 18px;
        height: 18px;
        margin: -20px 0 -20px 0;
      `;
    case ButtonSize.COPY_POPUP:
      return css`
        width: 8px;
        height: 8px;
        margin-bottom: 3px;
        /* opacity: 0.5; */
      `;
    case ButtonSize.ACTIVITY_WHITE:
      return css`
        width: 45px;
        height: 18px;
        background: #ffffff;
        border: 1px solid #efefef;
        font-family: "Inter";
        font-style: normal;
        font-weight: 400;
        font-size: 10px;
        line-height: 12px;
        text-align: center;
        color: #000;
      `;
    case ButtonSize.ACTIVITY_BLACK:
      return css`
        width: 64px;
        height: 18px;
        border-radius: 0px;
        background: #363636;
        font-family: "Inter";
        font-style: normal;
        font-weight: 400;
        font-size: 10px;
        line-height: 12px;
        text-align: center;
        color: #fff;
      `;
    case ButtonSize.ACT_CONTENT:
      return css`
        width: 47px;
        height: 18px;
        background: #d9d9d9;
        border: 0.5px solid #aaaaaa;
        border-radius: 13px;
        font-family: "Inter";
        font-style: normal;
        font-weight: 700;
        font-size: 9px;
        line-height: 11px;
        text-align: center;
        color: #000000;
      `;
  }
};

const BtnIconCommon = css<{ btnSize?: ButtonSize }>`
  content: "";
  display: inline-block;
  background-position: center center;
  background-repeat: no-repeat;
  background-size: 100%;

  ${props => {
    switch (props.btnSize) {
      case ButtonSize.XXS:
        return css`
          width: 8px;
          height: 8px;
        `;
      case ButtonSize.XS:
        return css`
          width: 12px;
          height: 12px;
        `;
      case ButtonSize.XSM:
        return css`
          width: 14px;
          height: 14px;
        `;
      case ButtonSize.SM:
        return css`
          width: 15px;
          height: 15px;
        `;
      case ButtonSize.CONTENT:
        return css`
          width: 70px;
          height: 23px;
        `;
      default:
        return css`
          width: 15px;
          height: 15px;
        `;
    }
  }}
`;

const BtnIcon = (
  iconName?: ButtonIcon,
  color?: ButtonColor,
  kinds?: ButtonType,
  disabled?: boolean,
  isHover?: boolean,
  db?: boolean
) => {
  let iconColor;

  if (kinds === ButtonType.BORDER) {
    if (disabled) {
      iconColor = BtnColor(color)?.disabled;
    } else if (isHover) {
      iconColor = BtnColor(color)?.hover;
    } else {
      iconColor = BtnColor(color)?.bg;
    }
  } else {
    iconColor = "#fff";
  }

  switch (iconName) {
    case ButtonIcon.DEL:
      return css`
        background-image: url(${SVG.Delete()});
      `;
    case ButtonIcon.EXCEL:
      return css`
        background-image: url(${SVG.Excel(iconColor)});
      `;
    case ButtonIcon.PLUS:
      return css`
        background-image: url(${SVG.Plus(iconColor)});
      `;
    case ButtonIcon.SETTING:
      return css`
        background-image: url(${SVG.Setting(iconColor)});
      `;
    case ButtonIcon.MEMO:
      return css`
        background-image: url(${SVG.Memo(iconColor)});
      `;
    case ButtonIcon.CLOSED:
      return css`
        background-image: url(${SVG.Closed(iconColor)});
      `;
    case ButtonIcon.NEXTARROW:
      return css`
        background-image: url(${SVG.NextArrow(iconColor)});
      `;
    case ButtonIcon.PREVARROW:
      return css`
        background-image: url(${SVG.NextArrow(iconColor)});
        transform: rotate(180deg);
      `;
    case ButtonIcon.DOWNARROW:
      return css`
        background-image: url(${SVG.DownArrow(iconColor)});
      `;
    case ButtonIcon.UPARROW:
      return css`
        background-image: url(${SVG.DownArrow(iconColor)});
        transform: rotate(180deg);
      `;
    case ButtonIcon.SEARCH:
      return css`
        background-image: url(${SVG.Search(iconColor)});
      `;
    case ButtonIcon.TV:
      return css`
        background-image: url(${SVG.TV(iconColor)});
      `;
    case ButtonIcon.SHARE:
      return css`
        background-image: url(${SVG.Share(disabled)});
      `;
    case ButtonIcon.LIST:
      return css`
        background-image: url(${SVG.List(disabled)});
      `;
    case ButtonIcon.COPY:
      return css`
        background-image: url(${SVG.copy(iconColor)});
      `;
    case ButtonIcon.HEART:
      return css`
        background-image: url(${SVG.Heart(db)});
      `;
    case ButtonIcon.X:
      return css`
        background-image: url(${SVG.X()});
      `;
  }
};

const ButtonComponent = styled.button<{
  kinds?: ButtonType;
  color?: ButtonColor;
  btnSize?: ButtonSize;
  btnShape?: ButtonShape;
  thin?: boolean;
  ellipsis?: boolean;
  iconPosition?: "before" | "after" | "center";
  iconName?: ButtonIcon;
  disabled?: boolean;
  isHover?: boolean;
  maxWidth?: string;
  width?: string;
  db?: boolean;
}>`
  ${BtnCommon};

  ${props => {
    switch (props.kinds) {
      case ButtonType.NORMAL:
        return css`
          border-color: ${BtnColor(props.color)?.bg};
          background-color: ${BtnColor(props.color)?.bg};
          color: #fff;

          &:hover,
          &:focus {
            border-color: ${BtnColor(props.color)?.bg}00;
            background-color: ${BtnColor(props.color)?.hover};
          }

          &:disabled,
          &.is-disabled {
            border-color: ${BtnColor(props.color)?.disabled};
            background-color: ${BtnColor(props.color)?.disabled};
          }
        `;
      case ButtonType.BORDER:
        return css`
          border-color: ${BtnColor(props.color)?.bg};
          background-color: #fff;
          color: ${BtnColor(props.color)?.color || BtnColor(props.color)?.bg};

          &:hover,
          &:focus {
            border-color: ${BtnColor(props.color)?.hover};
            color: ${BtnColor(props.color)?.hover};
          }

          &:disabled,
          &.is-disabled {
            border-color: ${BtnColor(props.color)?.disabled};
            color: ${BtnColor(props.color)?.disabled};
          }
        `;
      case ButtonType.NONE:
        return css`
          color: #a1a1a1;
          border: none;
          outline: none;
          background: transparent;
        `;
    }
  }};

  ${props => {
    return BtnSize(props.btnSize, props.thin, props.ellipsis);
  }}

  ${props => {
    return BtnShape(props.btnShape);
  }}

  ${props => {
    switch (props.iconPosition) {
      case "after":
        return css`
          &::after {
            ${BtnIconCommon}
            margin-left: 5px;
            ${BtnIcon(
              props.iconName,
              props.color,
              props.kinds,
              props.disabled,
              props.isHover,
              props.db
            )}
          }
        `;
      case "before":
        return css`
          &::before {
            ${BtnIconCommon}
            margin-right: 5px;
            ${BtnIcon(
              props.iconName,
              props.color,
              props.kinds,
              props.disabled,
              props.isHover,
              props.db
            )}
          }
        `;
      case "center":
        return css`
          &::before {
            margin: 5px 0;
            ${BtnIconCommon}
            ${BtnIcon(
              props.iconName,
              props.color,
              props.kinds,
              props.disabled,
              props.isHover,
              props.db
            )};
          }
        `;
    }
  }}
`;

export interface IButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  width?: string;
  maxWidth?: string;
  text?: string;
  kinds?: ButtonType;
  btnSize?: ButtonSize;
  btnShape?: ButtonShape;
  color?: ButtonColor;
  thin?: boolean;
  ellipsis?: boolean;
  iconPosition?: "before" | "after" | "center";
  iconName?: ButtonIcon;
  isHover?: boolean;
  disabled?: boolean;
  db?: boolean;
}

function Button(
  props: IButtonProps,
  ref?: React.ForwardedRef<HTMLButtonElement>
): JSX.Element {
  // 마우스 hover시 아이콘 컬러도 같이 변경되기 위한 state
  const [hover, setHover] = useState<boolean | undefined>(false);
  const hoverHandler = () => {
    setHover(true);
  };
  const leaveHandler = () => {
    setHover(false);
  };

  const clickHandler = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (e: any) => {
      (document.activeElement as HTMLElement).blur();
      if (props.onClick) props.onClick(e);
    },
    [props]
  );
  return (
    <ButtonComponent
      kinds={props.kinds ? props.kinds : ButtonType.NORMAL}
      btnSize={props.btnSize ? props.btnSize : ButtonSize.NORMAL}
      btnShape={props.btnShape}
      color={props.color ? props.color : ButtonColor.DARK}
      thin={props.thin && props.thin}
      ellipsis={props.ellipsis && props.ellipsis}
      iconPosition={props.iconPosition && props.iconPosition}
      iconName={props.iconName && props.iconName}
      onMouseEnter={hoverHandler}
      onMouseLeave={leaveHandler}
      onClick={clickHandler}
      isHover={hover}
      disabled={props.disabled && props.disabled}
      ref={ref}
      onMouseUp={props.onMouseUp}
      onMouseDown={props.onMouseDown}
      maxWidth={props.maxWidth}
      width={props.width}
      type={props.type && props.type}
      db={props.db}
    >
      {props.text}
    </ButtonComponent>
  );
}

export default forwardRef<HTMLButtonElement, IButtonProps>(Button);
