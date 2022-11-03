import baseStyled, { ThemedStyledInterface } from "styled-components";
/**
 * 테마 설정을위한 생성
 */
const fonts = {
  family: {
    light: `NanumSquareLight`,
    normal: `NanumSquareRegular`,
    bold: `NanumSquareBold`,
    extraBold: `NanumSquareExtraBold`,
  },
  size: {
    convert: "14px", //기준 픽셀값을 바꾸면 전체 폰트 사이즈가 변경됨
    default: "1rem",
    text: {
      xs: "0.5rem", //8px
      sm: "0.7rem", //10px
      md: "0.85rem", // 12px
      lg: "1rem", // 14px
      xl: "1.14rem", // 16px
      xxl: "1.285rem", // 18px
    },
    title: {
      xs: "1.143rem", //16
      sm: "1.286rem", //18
      md: "1.429rem", //20
      lg: "1.571rem", //22
      xl: "1.857rem", //26
    },
  },
  weight: {
    thin: "200",
    light: "300",
    regular: "400",
    medium: "500",
    bold: "700",
    exBold: "800", //title폰트 적용시만 사용
  },
};

const colors = {
  bodyBackground: "#f6f6f6",
  // төсөлдөө зориулж шинээр тодорхойлсон өнгөнүүд -эхлэл
  primary: "#fff",
  secondary: "#363636",
  default: "#f6f6f6;",
  pinkishGrey: "#c6c6c6;",
  success: "#2dc38d",
  successExtra: " #29baa9",
  info: "#00b5dd",
  warning: "#ffa800",
  // төсөлдөө зориулж шинээр тодорхойлсон өнгөнүүд -төгсгөл
  successLight: "#eaf7ef",
  positive: "#3e66fb",
  positiveLight: "#e2e8fe",
  negative: "#ff6263",
  negativeLight: "#ffe0e0",
  wait: "#f6a609",
  waitLight: "#fff0d9",
  dealsHightLight: "#ff0000",
  fontPrimary: "#363636",
  fontContrast: "#f6a609",
  fontGrey: "#515355",
  fontDisabled: "#a8a9aa",
  error: "#FF0000",

  borderPrimary: "#ccc",
  borderFocus: "#3e3f40",
  borderDark: "#a8a9aa",
  borderDisabled: "#f4f4f4",

  bgTableHead: "#f7f7f7",
  bgForm: "#f7f7f7",

  btnPrimary: "#f5c74c",
  btnDark: "#515355",
  btnNegative: "#ff6263",
  btnWarning: "#f6a609",
  btnPositive: "#3e66fb",
  btnWhite: "#f4f4f4",
  btnBlack: "#363636",
  btnRed: "#cd1133",
  btnGreen: "#A2D1C0",
  btnBlue: "#1ea3c0",
  btnSuccess: "#2dc38d",
};

const hoverColors = {
  borderHover: `${colors.borderPrimary}85`,
  btnPrimaryHover: `${colors.btnPrimary}99`,
  btnDarkHover: `${colors.btnDark}99`,
  btnNegativeHover: `${colors.btnNegative}99`,
  btnWarningHover: `${colors.btnWarning}99`,
  btnPositiveHover: `${colors.btnPositive}99`,
  btnWhiteHover: `${colors.btnWhite}99`,
  btnBlackHover: `${colors.btnBlack}99`,
  btnRedHover: `${colors.btnRed}99`,
  btnGreenHover: `${colors.btnWhite}99`,
  btnBlueHover: `${colors.btnWhite}99`,
};

const disabledColors = {
  btnPrimaryDisabled: `${colors.btnPrimary}40`,
  btnDarkDisabled: `${colors.btnDark}40`,
  btnNegativeDisabled: `${colors.btnNegative}40`,
  btnWarningDisabled: `${colors.btnWarning}40`,
  btnPositiveDisabled: `${colors.btnPositive}40`,
  btnWhiteDisabled: `${colors.btnWhite}40`,
  btnBlackDisabled: `${colors.btnBlack}40`,
  btnRedDisabled: `${colors.btnRed}40`,
  btnGreenDisabled: `${colors.btnWhite}40`,
  btnBlueDisabled: `${colors.btnWhite}40`,
};

const lightColors = {
  ...colors,
  ...hoverColors,
  ...disabledColors,
};

const darkColors = {
  ...colors,
  bodyBackground: "#121212",
  fontPrimary: "#fff",
  ...hoverColors,
  ...disabledColors,
};

/**
 * 테마 반환
 */

const defaultTheme = {
  fontFamily: fonts.family,
  fontSize: fonts.size,
  fontWeight: fonts.weight,
};

export const lightTheme = {
  ...defaultTheme,
  colors: lightColors,
};

export const darkTheme: Theme = {
  ...defaultTheme,
  colors: darkColors,
};

/**
 * 테마 타입 설정
 */
export type Theme = typeof lightTheme;
export const styled = baseStyled as ThemedStyledInterface<Theme>;
