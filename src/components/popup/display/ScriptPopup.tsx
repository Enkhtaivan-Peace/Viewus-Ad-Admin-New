import React, { FC } from "react";
import AbsPopup from "commons/popup/display/AbsPopup";
import { usePopupData } from "commons/popup/store/absPopupHook";
import { PopupType } from "../PopupType";
import styled from "styled-components";
import { useScriptPopup } from "../popupHook";
import { CusText } from "components/ui/typography";
import { Position, Wrapper } from "styles/components";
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
      <Wrapper column borderB padding="7px 11px">
        <Position yAxis="space-between">
          <CusText text="HeaderText" />
          <CloseButton>x</CloseButton>
        </Position>
      </Wrapper>
      <Wrapper padding="10px">
        <ButtonWrapper>
          <Position gap="5px">
            <Button
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CUSTCARD}
              btnShape={ButtonShape.Round}
              color={ButtonColor.WHITE}
              thin={false}
              ellipsis={true}
              text="PP사 이름"
              onClick={() => console.log("clicked...")}
            />
            <Button
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CUSTCARD}
              btnShape={ButtonShape.Round}
              color={ButtonColor.WHITE}
              thin={false}
              ellipsis={true}
              text="PP사 이름"
              onClick={() => console.log("clicked...")}
            />
            <Button
              kinds={ButtonType.NORMAL}
              btnSize={ButtonSize.CUSTCARD}
              btnShape={ButtonShape.Round}
              color={ButtonColor.WHITE}
              thin={false}
              ellipsis={true}
              text="PP사 이름"
              onClick={() => console.log("clicked...")}
            />
          </Position>
        </ButtonWrapper>
      </Wrapper>
      <Body>{popupDo.data}</Body>
    </ScriptPopupWrapper>
  );
};

export default React.memo(ScriptPopup);
