import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { start } from "repl";
import { State } from "store";
import { useApi } from "store/common";
import {
  rdxClickPp,
  apiFetchSlotSettings,
  apiGSlotContentList,
  apiSearchSlotContentList,
  rdxToggleSwitch,
  rdxDeleteSlotBindedPp,
  rdxRefreshTimeChange,
  rdxCountChange,
  rdxSlotPpCountChange,
  rdxAddPP2Slot,
  rdxEditSlotContents,
  rdxShowSlotContents,
  rdxClearPanel2,
  rdxImportPP2Slot,
  rdxShowImportPP,
  rdxShowAddPP,
  rdxShareContent,
  rdxClearContentEditState,
  IContentState,
  apiSaveSlotSettings,
  apiSlotCopy,
  rdxSwitchedList,
  rdxDeleteContent,
  rdxChangeContentSort,
  apiPostSlotContentList,
  rdxSwitchedListToPPlist,
  apiImportContentSlot,
  rdxImportSlotSettings,
  rdxIsRedChange,
  rdxDragHandleChange,
  rdxBindedPPDaD,
} from "./contentR";
import {
  IResSlotContent,
  ISlotContentSearch,
  IFetchSlotSettings,
  IBindedPPs,
  SortDirection,
  IReqPostSlotContent,
  ICopyContentSlot,
} from "./contentVo";

export interface IUseContentReturn extends IContentState {
  clickPpsa: (id: number) => Promise<void>;
  fetchSlotSettings: (pp_id: number) => Promise<number>;
  getSlotContentList: (slot_id?: string | number) => Promise<number>;
  toggleSwitch: (id: number) => Promise<void>;
  deleteSlotBindedPP: (id1: number, id2: number) => Promise<void>;
  searchContentList: (
    slot_id?: string | number,
    keyword?: string,
    pp_id?: string,
    length?: number | string,
    page?: number | string
  ) => Promise<any>;
  saveSlotSettings: (data: IFetchSlotSettings[]) => Promise<number>;
  saveSlotContentList: (data: IReqPostSlotContent) => Promise<number>;
  refreshTimeChange: (id: number, time: number) => Promise<void>;
  countChange: (id: number, count: number) => Promise<void>;
  switchChange: (event: boolean, data: IBindedPPs) => Promise<void>;
  slotPpCountChange: (
    id: number,
    pp_id: number,
    count: number
  ) => Promise<void>;
  addPPToSlot: (pplist: string | number[]) => Promise<void>;
  importPPToSlot: (pp: string | number) => Promise<void>;
  editSlotContents: () => Promise<void>;
  clearPanel2: () => Promise<void>;
  clearContentEditState: () => Promise<void>;
  showPPSwitchToP2: (data: IBindedPPs[], id: number) => Promise<void>;
  showPPToP2: () => Promise<void>;
  showSlotContents: (slot: IFetchSlotSettings) => Promise<void>;
  shareContent: (id: number) => Promise<void>;
  copyContentSlot: (slot_id: number) => Promise<ICopyContentSlot>;
  deleteContent: (id: number) => Promise<void>;
  changeContentSort: (id: number, direction: SortDirection) => Promise<void>;
  switchedListToPPList: () => Promise<void>;
  importContentSlot: (id: number) => Promise<number>;
  idSwitchChange: () => Promise<void>;
  getSlotContent: (id: number) => Array<IBindedPPs>;
  changeValueIsRed: (val: boolean) => Promise<void>;
  dragHandleChange: (
    list: IResSlotContent[],
    startIndex: number,
    endIndex: number
  ) => Promise<void>;
  dragDropBindedPP: (
    list: IBindedPPs[],
    startIndex: number,
    endIndex: number,
    slotIndex: number
  ) => Promise<void>;
}

const useContent = () => {
  const dispatch = useDispatch();
  const { apiResult } = useApi();
  const {
    clickedPpId,
    slotContentList,
    panelState,
    selectedSlot,
    importedPP,
    addedPPList,
    allContentList,
    slotSettings,
    switchedList,
    slot_id,
    isRed,
  } = useSelector((state: State) => state.content);

  const getSlotContentList = async (
    slot_id: string | number
  ): Promise<number> => {
    const res = await apiResult(apiGSlotContentList, { slot_id });
    if (res) {
      return res.code;
    } else {
      return 999;
    }
  };

  const searchContentList = async (
    slot_id: string | number,
    keyword?: string,
    pp_id?: string,
    length?: number | string,
    page?: number | string
  ): Promise<IResSlotContent[]> => {
    const param: ISlotContentSearch = { slot_id };
    if (keyword) param.keyword = keyword;
    if (pp_id) param.pp_id = pp_id;
    if (length) param.length = length;
    if (page) param.page = page;
    const res = await apiResult(apiSearchSlotContentList, param);
    if (res && res.content) {
      return res.content;
    } else {
      return [];
    }
  };
  const importPPToSlot = (pp: string | number) => {
    dispatch(rdxImportPP2Slot(pp));
  };

  const addPPToSlot = (ppList: string | number[]) => {
    dispatch(rdxAddPP2Slot(ppList));
  };

  const showPPSwitchToP2 = (value: IBindedPPs[], id: number) => {
    dispatch(rdxShowAddPP({ value: value, id: id }));
  };
  const copyContentSlot = async (slot_id: number) => {
    const resCode = await apiResult(apiSlotCopy, slot_id);
    return resCode?.content;
  };

  const deleteContent = (id: number) => {
    dispatch(rdxDeleteContent({ id }));
  };

  const changeContentSort = (id: number, direction: SortDirection) => {
    dispatch(rdxChangeContentSort({ id, direction }));
  };

  const showPPToP2 = () => {
    dispatch(rdxShowImportPP());
  };

  const editSlotContents = () => {
    dispatch(rdxEditSlotContents());
  };

  const clearPanel2 = () => {
    dispatch(rdxClearPanel2());
  };

  const clearContentEditState = () => {
    dispatch(rdxClearContentEditState());
  };

  const showSlotContents = (slot: IFetchSlotSettings) => {
    dispatch(rdxShowSlotContents(slot));
  };

  const clickPpsa = async (id: number) => {
    dispatch(rdxClickPp({ value: id }));
  };

  const fetchSlotSettings = async (id: number) => {
    const resCode = await apiResult(apiFetchSlotSettings, id);
    return resCode?.code as number;
  };
  const toggleSwitch = async (id: number) => {
    dispatch(rdxToggleSwitch({ value: id }));
  };
  const deleteSlotBindedPP = async (id1: number, id2: number) => {
    dispatch(rdxDeleteSlotBindedPp({ slot_id: id1, pp_id: id2 }));
  };
  const saveSlotSettings = async (data: IFetchSlotSettings[]) => {
    const res = await apiResult(apiSaveSlotSettings, data);
    if (res) {
      return res.code;
    } else {
      return 999;
    }
  };
  const saveSlotContentList = async (
    data: IReqPostSlotContent
  ): Promise<number> => {
    const res = await apiResult(apiPostSlotContentList, data);
    if (res) {
      return res.code;
    } else {
      return 999;
    }
  };
  const refreshTimeChange = async (id: number, time: number) => {
    dispatch(rdxRefreshTimeChange({ slot_id: id, newRefreshTime: time }));
  };
  const countChange = async (id: number, count: number) => {
    dispatch(rdxCountChange({ slot_id: id, newSlotCount: count }));
  };
  const shareContent = async (id: number) => {
    dispatch(rdxShareContent({ id }));
  };

  const slotPpCountChange = async (
    id: number,
    pp_id: number,
    count: number
  ) => {
    dispatch(
      rdxSlotPpCountChange({
        slot_id: id,
        slot_pp_id: pp_id,
        newSlotPpCount: count,
      })
    );
  };
  const switchChange = async (event: boolean, data: IBindedPPs) => {
    dispatch(rdxSwitchedList({ event: event, data: data }));
  };
  const switchedListToPPList = async () => {
    dispatch(rdxSwitchedListToPPlist());
  };
  const importContentSlot = async (id: number) => {
    const res = apiResult(apiImportContentSlot, id);
  };
  const idSwitchChange = async () => {
    dispatch(rdxImportSlotSettings());
  };

  const getSlotContent = (id: number): Array<IBindedPPs> => {
    const bindedList = slotSettings.find(el => el.slot_id === id);
    return bindedList ? bindedList.binded_pps : [];
  };
  const changeValueIsRed = (val: boolean) => {
    dispatch(rdxIsRedChange({ value: val }));
  };
  const dragHandleChange = (
    list: IResSlotContent[],
    startIndex: number,
    endIndex: number
  ) => {
    dispatch(
      rdxDragHandleChange({
        list: list,
        startIndex: startIndex,
        endIndex: endIndex,
      })
    );
  };
  const dragDropBindedPP = (
    list: IBindedPPs[],
    startIndex: number,
    endIndex: number,
    slotIndex: number
  ) => {
    dispatch(
      rdxBindedPPDaD({
        list: list,
        startIndex: startIndex,
        endIndex: endIndex,
        slotIndex: slotIndex,
      })
    );
  };
  return {
    allContentList,
    clickPpsa,
    addedPPList,
    importedPP,
    clickedPpId,
    slotSettings,
    slotContentList,
    panelState,
    selectedSlot,
    fetchSlotSettings,
    getSlotContentList,
    searchContentList,
    getSlotContent,
    toggleSwitch,
    deleteSlotBindedPP,
    saveSlotSettings,
    refreshTimeChange,
    countChange,
    slotPpCountChange,
    addPPToSlot,
    showSlotContents,
    editSlotContents,
    clearPanel2,
    importPPToSlot,
    showPPToP2,
    copyContentSlot,
    showPPSwitchToP2,
    shareContent,
    clearContentEditState,
    switchChange,
    deleteContent,
    changeContentSort,
    saveSlotContentList,
    switchedListToPPList,
    importContentSlot,
    idSwitchChange,
    switchedList,
    slot_id,
    isRed,
    changeValueIsRed,
    dragHandleChange,
    dragDropBindedPP,
  } as unknown as IUseContentReturn;
};
export default useContent;
