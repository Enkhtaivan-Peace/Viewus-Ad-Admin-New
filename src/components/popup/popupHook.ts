import React from "react";
import { rdxPopupOpen } from "commons/popup/store/popupR";
import {
  ButtonState,
  IButton,
  PopupCallBackParam,
} from "commons/popup/store/absPopupVo";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import { useDispatch } from "react-redux";
import { PopupType } from "./PopupType";
import { useAbsAlert, useAbsConfirm } from "commons/popup/store/absPopupHook";
import Button, { IButtonProps } from "components/ui/Button";
import { Wrapper } from "../../styles/components";
const commonButton = {
  color: ButtonColor.PRIMARY,
  btnSize: ButtonSize.MD,
  ellipsis: true,
  maxWidth: "125px",
};
const iconButton = {
  kinds: ButtonType.BORDER,
  btnSize: ButtonSize.POPUP,
  // color: ButtonColor.BLACK,
};
const copyButton = {
  kinds: ButtonType.BORDER,
  btnSize: ButtonSize.COPY_POPUP_2,
  iconName: ButtonIcon.COPY,
  // IconPosition: "center",
  // IconName: ButtonIcon.COPY,
};

export function useAlert() {
  const { alert } = useAbsAlert(Button);
  return { alert };
}

export function useConfirm() {
  const { confirm } = useAbsConfirm(Button);
  return { confirm };
}

export function usePostCodePopup() {
  const dispatch = useDispatch();
  const postcode = async <T>(data?: T, callBack?: () => void) => {
    dispatch(
      rdxPopupOpen({
        type: PopupType.POSTCODE,
        title: "주소검색",
        data,
        isClose: true,
        buttons: [],
        callBack: callBack,
      })
    );
  };
  return { postcode };
}

export function useIconPopup() {
  const dispatch = useDispatch();
  const showIconPopup = async (
    type: string,
    icon: string,
    message: string,
    buttons?: IButton[],
    callBack?: (state: PopupCallBackParam) => void,
    title?: string,
    isCloseBtn?: boolean
  ) => {
    dispatch(
      rdxPopupOpen({
        type: PopupType.ICON,
        width: 400,
        data: {
          title,
          icon,
          message,
          buttons: buttons || [
            {
              ...iconButton,
              text: "확인",
              state: ButtonState.OK,
            },
          ],
          isCloseBtn,
        },
        buttonWrapper: Wrapper,
        isClose: false,
        callBack: callBack,
      })
    );
  };
  return { showIconPopup };
}

export function useCopyPopup() {
  const dispatch = useDispatch();
  const showCopyPopup = async (
    title: string,
    pp_name: string[],
    script: string,
    callBack?: (state: PopupCallBackParam) => void
  ) => {
    dispatch(
      rdxPopupOpen({
        type: PopupType.COPY,
        width: 600,
        data: {
          title,
          pp_name,
          script,
        },
        buttonComponent: Button,
        buttons: [
          {
            ...copyButton,
            iconPosition: "center",
            state: ButtonState.OK,
          },
        ],
        isClose: false,
        callBack: callBack,
      })
    );
  };
  return { showCopyPopup };
}

export function useImagePopup(buttonComponent: any) {
  const dispatch = useDispatch();
  const image = async <T>(data?: T, callBack?: () => void) => {
    dispatch(
      rdxPopupOpen({
        type: PopupType.IMAGE,
        title: "이미지 미리보기",
        data,
        buttonComponent,
        isClose: true,
        callBack: callBack,
      })
    );
  };
  return { image };
}

export function useGridPopup() {
  const dispatch = useDispatch();
  const GridPopup = async <T>(
    data?: T,
    title?: string,
    callBack?: (state: PopupCallBackParam) => void
  ) => {
    dispatch(
      rdxPopupOpen({
        width: 540,
        type: PopupType.GRID,
        title: title,
        data,
        isClose: true,
        callBack: callBack,
        buttonComponent: Button,
        buttons: [{ ...commonButton, text: "확인", state: ButtonState.OK }],
      })
    );
  };

  return { GridPopup };
}

export function useDeletePopup() {
  const dispatch = useDispatch();
  const openDeletePopup = async (
    title?: string,
    icon?: string,
    message?: string,
    callBack?: (state: PopupCallBackParam) => void
  ) => {
    dispatch(
      dispatch(
        rdxPopupOpen({
          type: PopupType.DELETEPOPUP,
          width: 400,
          data: {
            title,
            icon,
            message,
            buttons: [
              { ...commonButton, text: "취소", state: ButtonState.NO },
              { ...commonButton, text: "삭제", state: ButtonState.OK },
            ],
          },
          buttonWrapper: Wrapper,
          isClose: false,
          callBack: callBack,
        })
      )
    );
  };

  return { openDeletePopup };
}

export function useScriptPopup() {
  const dispatch = useDispatch();
  const ScriptPopup = async <T>(
    data?: T,
    title?: string,
    callBack?: (state: PopupCallBackParam) => void
  ) => {
    dispatch(
      rdxPopupOpen({
        width: 600,
        type: PopupType.SCRIPT_POPUP,
        title: title,
        data,
        isClose: true,
        callBack: callBack,
        buttons: [{ ...commonButton, text: "확인", state: ButtonState.OK }],
      })
    );
  };

  return { ScriptPopup };
}

export function useShowPopup() {
  const dispatch = useDispatch();
  const showPopup = async <T>(
    data?: T,
    title?: string,
    callBack?: (state: PopupCallBackParam) => void
  ) => {
    dispatch(
      rdxPopupOpen({
        width: 800,
        type: PopupType.SHOW_POPUP,
        title: title,
        data,
        isClose: true,
        callBack: callBack,
        buttons: [{ ...commonButton, text: "확인", state: ButtonState.OK }],
      })
    );
  };

  return { showPopup };
}
