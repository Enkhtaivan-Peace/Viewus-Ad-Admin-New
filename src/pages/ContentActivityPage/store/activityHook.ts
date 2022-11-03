import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import {
  apiGetSubSlotContents,
  IActivityState,
  rdxClickedPp,
  rdxClickMain,
  apiPpOptionList,
  apiGetSlotContents,
  apiGetSlots,
  apiOptionPP,
  apiOptionCategory,
  rdxSetSubSlot,
  rdxHeartFull,
  apiEditSubSlotContents,
  apiGetEndPoint,
  rdxRemoveItemSubSlot,
  rdxSetSubslotName,
  rdxSetSearchState,
  rdxCheckUseflag,
} from "./activityR";
import { IGetSubSlotParams, IPPOptionListParams, ISlot } from "./activityVo";
import { useSelectorEq } from "../../../commons/store/common";

export interface IUActivityReturn extends IActivityState {
  clickedPp: (id: number) => Promise<void>;
  clickedId: number;
  clickMain: () => Promise<void>;
  getSubSlot: (params: IGetSubSlotParams) => Promise<void>;
  getPpOptionList: () => Promise<void>;
  getSlot: (params: IGetSubSlotParams) => Promise<void>;
  getSlotSubSlot: (params: ISlot) => Promise<void>;
  optionPP: () => Promise<void>;
  categoryList: (id: number) => Promise<void>;
  setSubslot: (id: number) => any;
  fullHeart: (data: any) => any;
  toSubslot: (params: any) => Promise<any>;
  getEndpoint: (slot_id: number) => Promise<any>;
  removeItemSubSlot: (id: number) => any;
  setSubslotName: (name: any) => any;
  total_count: number;
  refreshFlag: boolean;
  setSearchState: (data: any) => void;
  checkUseflag: (id: number) => void;
}

const useActivity = () => {
  const dispatch = useDispatch();
  const { apiResult } = useApi();
  const {
    slotList,
    clickedId,
    SubSlotContents,
    PpOptionList,
    SlotContents,
    PpSlots,
    slot_id,
    subslot_id,
    subslot_name,
    optionPPsa,
    total_count,
    searchState,
  } = useSelector((state: State) => state.activity);
  const { refreshFlag } = useSelectorEq((state: State) => ({
    refreshFlag: state.ui.checkBox.refreshTitle?.refresh,
  }));
  const clickedPp = (id: number) => {
    dispatch(rdxClickedPp({ id: id }));
  };
  const clickMain = () => {
    dispatch(rdxClickMain());
  };
  const getSlot = async (params: IGetSubSlotParams) => {
    const res = await apiResult(apiGetSlotContents, params);
    return res;
  };
  const getSubSlot = async (params: IGetSubSlotParams) => {
    const res = await apiResult(apiGetSubSlotContents, params);
    return res;
  };
  const getPpOptionList = async (params?: IPPOptionListParams) => {
    const res = await apiResult(apiPpOptionList, params);
    return res;
  };
  const getSlotSubSlot = async (params: ISlot) => {
    const res = await apiResult(apiGetSlots, params);
    return res;
  };
  const optionPP = async () => {
    const res = await apiResult(apiOptionPP);
    if (res?.code === 200) {
      return res;
    } else {
      return;
    }
  };
  const categoryList = async (id: number) => {
    const res = apiResult(apiOptionCategory, id);
    return res;
  };
  const setSubslot = (id: number, name: string) => {
    dispatch(rdxSetSubSlot(id));
  };
  const fullHeart = (id: any, data: any) => {
    dispatch(rdxHeartFull(id));
  };
  const toSubslot = async (params: any) => {
    const res = await apiResult(apiEditSubSlotContents, params);
    return res;
  };
  const getEndpoint = async (slot_id: number) => {
    const res = await apiResult(apiGetEndPoint, { slot_id: slot_id });
    return res;
  };
  const removeItemSubSlot = async (id: number) => {
    dispatch(rdxRemoveItemSubSlot(id));
  };
  const setSubslotName = (name: string) => {
    dispatch(rdxSetSubslotName(name));
  };
  const setSearchState = (data: any) => {
    dispatch(rdxSetSearchState(data));
  };
  const checkUseflag = (id: number) => {
    dispatch(rdxCheckUseflag(id));
  };
  return {
    slotList,
    clickedPp,
    clickedId,
    clickMain,
    SubSlotContents,
    getSlot,
    getPpOptionList,
    PpOptionList,
    SlotContents,
    getSubSlot,
    getSlotSubSlot,
    PpSlots,
    optionPP,
    categoryList,
    setSubslot,
    fullHeart,
    toSubslot,
    getEndpoint,
    removeItemSubSlot,
    slot_id,
    subslot_id,
    setSubslotName,
    subslot_name,
    optionPPsa,
    total_count,
    setSearchState,
    searchState,
    checkUseflag,
    refreshFlag,
  } as unknown as IUActivityReturn;
};
export default useActivity;
