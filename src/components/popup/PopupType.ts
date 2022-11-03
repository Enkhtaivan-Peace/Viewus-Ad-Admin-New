import { addPopup } from "commons/popup/AbsPopupType";
import { lazy } from "react";
import { IButton } from "../../commons/popup/store/absPopupVo";

export enum PopupType {
  POSTCODE = "postCode",
  IMAGE = "image",
  GRID = "Grid",
  DELETEPOPUP = "delete",
  ICON = "icon",
  COPY = "copy",
  SCRIPT_POPUP = "script_popup",
  SHOW_POPUP = "show_popup",
}

export interface IIconPopupData {
  title?: string;
  icon: string;
  message: string;
  buttons?: IButton[];
  isCloseBtn?: boolean;
}

export interface ICopyPopupData {
  title: string;
  script: string;
  pp_name: string[];
}

const Postcode = lazy(() => import("./display/DaumPostCode"));
const Image = lazy(() => import("./display/ImagePopup"));
const Grid = lazy(() => import("./display/GridPopup"));
const IconPopup = lazy(() => import("./display/IconPopup"));
const CopyPopup = lazy(() => import("./display/CopyPopup"));
const ShowPopup = lazy(() => import("./display/ShowPopup"));

addPopup(PopupType.POSTCODE, Postcode);
addPopup(PopupType.IMAGE, Image);
addPopup(PopupType.GRID, Grid);
addPopup(PopupType.ICON, IconPopup);
addPopup(PopupType.COPY, CopyPopup);
addPopup(PopupType.SHOW_POPUP, ShowPopup);
