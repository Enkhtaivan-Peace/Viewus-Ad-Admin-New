import AbsPopup from "commons/popup/display/AbsPopup";
import {
  useAbsPopupTitle,
  usePopupData,
} from "commons/popup/store/absPopupHook";
import React from "react";
import { IIconPopupData, PopupType } from "../PopupType";
import styled from "styled-components";
import { Item, Position, Text, Wrapper } from "styles/components";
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
    <PopupWrapper>
      <Wrapper column>
        {popupDo.data?.isCloseBtn && (
          <PopupHeader>
            <CloseButton onClick={() => close()}>x</CloseButton>
          </PopupHeader>
        )}
        <IconComponent
          isCloseBtn={popupDo.data?.isCloseBtn}
          src={popupDo.data?.icon}
        />
        <PopupBody>
          <Position>
            <CusText text={popupDo.data?.title} />
          </Position>
          <Position>
            <CusText text={popupDo.data?.message} color="#363636" />
          </Position>
        </PopupBody>
      </Wrapper>
      <Wrapper
        column
        padding="10px 0 0 0"
        borderT={checkBorder(popupDo.data?.buttons)}
      >
        <Position yAxis="space-around">
          {popupDo.data?.buttons?.map((item: IButton, idx: number) => (
            <Button
              key={"btn-" + idx}
              {...item}
              kinds={ButtonType.NONE}
              onClick={close.bind(null, item?.state, undefined)}
            />
          ))}
        </Position>
      </Wrapper>
    </PopupWrapper>
    // </AbsPopup>
  );
};

export default IconPopup;
