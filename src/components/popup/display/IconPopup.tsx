import AbsPopup from "commons/popup/display/AbsPopup";
import {
  useAbsPopupTitle,
  usePopupData,
} from "commons/popup/store/absPopupHook";
import React from "react";
import { IIconPopupData, PopupType } from "../PopupType";
import styled from "styled-components";
import { Text } from "styles/components";
import Button from "../../ui/Button";
import { IButton } from "../../../commons/popup/store/absPopupVo";
import { CusText } from "components/ui/typography";
import { ButtonType } from "components/ComponentsType";
import { PopupHeader, PopupWrapper, PopupBody } from "styles/layout";

const IconComponent = styled.img<{
  iconName?: string;
  isCloseBtn?: boolean;
}>`
  width: 80px;
  height: 80px;
  margin-top: ${({ isCloseBtn }) => (isCloseBtn ? "0" : "20")}px;
  margin-left: 160px;
  margin-right: 160px;
`;

const CloseButton = styled.button`
  color: #e3e3e3;
  font-size: 18px;
  outline: none;
  border: none;
  background: transparent;
  float: right;
`;
const IconPopup = (): JSX.Element => {
  const { popupDo } = usePopupData<IIconPopupData>(PopupType.ICON);
  const { close } = useAbsPopupTitle(PopupType.ICON);
  const checkBorder = (buttons: any): boolean => {
    let border = buttons.length > 1 ? true : false;
    return border;
  };
  return (
    // <AbsPopup type={PopupType.ICON}>
    <PopupWrapper>pop</PopupWrapper>
    // </AbsPopup>
  );
};

export default IconPopup;
