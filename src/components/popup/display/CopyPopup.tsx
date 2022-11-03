import React from "react";
import AbsPopup from "commons/popup/display/AbsPopup";
import {
  useAbsPopupButton,
  usePopupData,
} from "commons/popup/store/absPopupHook";
import { ICopyPopupData, PopupType } from "../PopupType";
import styled from "styled-components";
import Button from "../../ui/Button";
import { IconBtn, Text } from "styles/components";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import { ButtonState } from "../../../commons/popup/store/absPopupVo";
const TitleDiv = styled.div`
  border-bottom: 1px solid #f5f5f5;
`;
const TitleBody = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
  button {
    border: 0px;
    margin-right: 5px;
  }
`;
const PpBody = styled.div`
  width: max-content;
  padding: 3px 8px 3px 7px;
  border-radius: 100px;
  border: solid 0.5px #a7a7a7;
  margin: 9px 5px 9px 0;
`;
const ScriptBody = styled.div`
  background-color: #f5f5f5;
  padding: 18px 0px 22px 12px;
`;
const PpMapBody = styled.div`
  display: flex;
  align-items: center;
  margin-left: 4px;
`;
const CopyBody = styled.div`
  margin: -13px -15px -20px -15px;
`;

const CopyPopup = (): JSX.Element => {
  const { popupDo } = usePopupData<ICopyPopupData>(PopupType.COPY);
  const { close } = useAbsPopupButton(PopupType.COPY);
  const ppName = popupDo.data?.pp_name as any;
  return (
    <AbsPopup type={PopupType.COPY}>
      <CopyBody>
        <TitleDiv>
          <TitleBody>
            <Text mgLeft={6} size="xl" color="#909090" weight="300">
              {popupDo.data?.title}
            </Text>
            <Button
              kinds={ButtonType.BORDER}
              color={ButtonColor.BLACK}
              btnSize={ButtonSize.COPY_POPUP}
              iconPosition="center"
              iconName={ButtonIcon.CLOSED}
              onClick={close.bind(null, undefined)}
            />
          </TitleBody>
        </TitleDiv>
        <PpMapBody>
          {ppName?.map((pp: string, idx: number) => (
            <PpBody key={`pp-${idx}`}>
              <Text color="#8d8d8d" size="xs">
                {pp}
              </Text>
            </PpBody>
          ))}
        </PpMapBody>
        <ScriptBody>
          <Text>{popupDo.data?.script}</Text>
        </ScriptBody>
      </CopyBody>
    </AbsPopup>
  );
};

export default CopyPopup;
