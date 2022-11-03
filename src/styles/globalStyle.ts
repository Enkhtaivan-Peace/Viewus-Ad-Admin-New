import { createGlobalStyle } from "styled-components";
import { ResetStyle } from "./reset";
import { Theme } from "./theme";
import "./font-face.css";
export const GlobalStyle = createGlobalStyle<{ theme: Theme }>`
${ResetStyle};
:root {
  --background-body: ${props => props.theme.colors.bodyBackground};
  
  --primary: ${props => props.theme.colors.primary};
  --default: ${props => props.theme.colors.default};
  --positive: ${props => props.theme.colors.positive};
  --positive-light: ${props => props.theme.colors.successLight};
  --request: ${props => props.theme.colors.positive};
  --request-light: ${props => props.theme.colors.positiveLight};
  --success: ${props => props.theme.colors.success};
  --negative: ${props => props.theme.colors.negative};
  --negative-light: ${props => props.theme.colors.negativeLight};
  --wait: ${props => props.theme.colors.wait};
  --wait-light: ${props => props.theme.colors.waitLight};
  --font-deals-hightLight : ${props => props.theme.colors.dealsHightLight};
  --font-primary: ${props => props.theme.colors.fontPrimary};
  --font-contrast: ${props => props.theme.colors.fontContrast};
  --font-grey: ${props => props.theme.colors.fontGrey};
  --font-disabled: ${props => props.theme.colors.fontDisabled};

  --border-primary: ${props => props.theme.colors.borderPrimary};
  --border-focus: ${props => props.theme.colors.borderFocus};
  --border-hover: ${props => props.theme.colors.borderHover};
  --border-disabled: ${props => props.theme.colors.borderDisabled};
  --border-dark: ${props => props.theme.colors.borderDark};

  --bg-table-head: ${props => props.theme.colors.bgTableHead};
  --bg-form: ${props => props.theme.colors.bgForm};

  --btn-primary: ${props => props.theme.colors.btnPrimary};
  --btn-primary-hover: ${props => props.theme.colors.btnPrimaryHover};
  --btn-dark: ${props => props.theme.colors.btnDark};
  --btn-dark-hover: ${props => props.theme.colors.btnDarkHover};
  --btn-negative: ${props => props.theme.colors.btnNegative};
  --btn-negative-hover: ${props => props.theme.colors.btnNegativeHover};
  --btn-warning: ${props => props.theme.colors.btnWarning};
  --btn-warning-hover: ${props => props.theme.colors.btnWarningHover};
  --btn-positive: ${props => props.theme.colors.btnPositive};
  --btn-positive-hover: ${props => props.theme.colors.btnPositiveHover};
  
  --font-family-title: ${props => props.theme.fontFamily.bold};
  --font-family-normal: ${props => props.theme.fontFamily.normal};
  --font-family-light: ${props => props.theme.fontFamily.light};
  

  --font-size-sm: ${props => props.theme.fontSize.text.sm}
  --font-size-md: ${props => props.theme.fontSize.text.md}
  --font-size-lg: ${props => props.theme.fontSize.text.lg}
  --font-size-default: ${props => props.theme.fontSize.default}
  --transition: 0.3s ease;
}


html {
  height: 100%;
  font-size: ${props => props.theme.fontSize.convert};
  transition: var(--transition);
}
body {
  position: relative;
  height: 100%;
  background-color: var(--background-body);
  font-family: var(--font-family-normal);
  font-size: var(--font-size-default);
  line-height: 1.5;
}

.active-menu{
  background-color:  var(--default);
}

.wrapper {
  height: 100%;
}
`;
