import React, { FC } from "react";
import AbsPopup from "commons/popup/display/AbsPopup";
import { usePopupData } from "commons/popup/store/absPopupHook";
import { PopupType } from "../PopupType";
import styled from "styled-components";
import { useScriptPopup } from "../popupHook";
import { CusText } from "components/ui/typography";
import Button from "components/ui/Button";
import {
  ButtonColor,
  ButtonShape,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
const ScriptPopupWrapper = styled.div`
  width: 600px;
  padding: 7px 5px;
  background-color: #fff;
`;
const ButtonWrapper = styled.div`
  float: left;
`;
const Body = styled.div`
  margin: 10px 5px;
  padding: 20px 12px;
  background-color: #f5f5f5;
`;
const CloseButton = styled.button`
  color: #e0e0e0;
  outline: none;
  border: none;
  background: none;
`;
const ScriptPopup: FC = (): JSX.Element => {
  const { popupDo } = usePopupData<string>(PopupType.SCRIPT_POPUP);
  const prepareData = popupDo.data?.split(",");
  return (
    <ScriptPopupWrapper>
      <Body>{popupDo.data}</Body>
    </ScriptPopupWrapper>
  );
};

export default React.memo(ScriptPopup);
