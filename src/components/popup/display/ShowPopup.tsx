import React, { FC, useEffect } from "react";
import AbsPopup from "commons/popup/display/AbsPopup";
import { usePopupData } from "commons/popup/store/absPopupHook";
import { PopupType } from "../PopupType";
import styled from "styled-components";
import { useScriptPopup } from "../popupHook";
import { CusText } from "components/ui/typography";
import { ButtonGroup, Position, Wrapper } from "styles/components";
import Button from "components/ui/Button";
import {
  ButtonColor,
  ButtonShape,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import useActivity from "pages/ContentActivityPage/store/activityHook";
import Grid from "../../../commons/ui/grid/Grid";
import { IGridSetting } from "../../../commons/ui/grid/GridVo";
import { ISlotList } from "../../../pages/ContentActivityPage/store/activityVo";
import { useDispatch } from "react-redux";
import { rdxPopupClose } from "../../../commons/popup/store/popupR";
const ScriptPopupWrapper = styled.div`
  width: 1200px;
  padding: 50px 10px;
  background-color: #fff;
  button {
    margin-top: 30px;
  }
`;

const setting: IGridSetting<ISlotList>[] = [
  {
    header: "서브슬롯 아이디",
    id: ["subslot_id"],
  },
  {
    header: "서브슬롯명",
    id: ["subslot_name"],
  },
  {
    header: "링크형 API Url",
    id: ["endpoint_api"],
  },
  {
    header: "컨텐츠형 API Url",
    id: ["endpoint_content"],
  },
];
const ShowPopup: FC = (): JSX.Element => {
  const { popupDo } = usePopupData<string>(PopupType.SHOW_POPUP);
  const { getEndpoint, slotList } = useActivity();
  const dispatch = useDispatch();
  const seeEndpoint = async () => {
    await getEndpoint(Number(popupDo.data));
  };
  const closeCpPopup = () => {
    dispatch(rdxPopupClose(PopupType.SHOW_POPUP));
  };
  useEffect(() => {
    seeEndpoint();
  }, []);

  return (
    <ScriptPopupWrapper>
      {Grid({
        setting: setting,
        data: slotList,
      })}
      <ButtonGroup.Row flexContent="center">
        <Button text="닫기" onClick={closeCpPopup} />
      </ButtonGroup.Row>
    </ScriptPopupWrapper>
  );
};

export default React.memo(ShowPopup);
