import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";
import { createAppThunk } from "store/common";
import {
  IPanelStateActivity,
  IApiContent,
  IPpOptionList,
  IGetPpSlots,
  IGetSubSlotParams,
  IPpSlotSubslot,
  ISubslotContent,
  IPpOption,
  ISearchState,
  ISlotList,
} from "./activityVo";

const name = "activity";
export interface IActivityState {
  [x: string]: any;
  clickedId: number;
  PanelState?: IPanelStateActivity;
  SubSlotContents: ISubslotContent[];
  PpOptionList: IPpOptionList[];
  SlotContents: IApiContent[];
  PpSlots: IGetPpSlots[];
  subslot_id: number;
  slot_id: number;
  subslot_name: any;
  optionPPsa: IPpOption[];
  searchState: ISearchState;
  slotList: Array<ISlotList>;
}

export const apiGetSlotContents = createAppThunk<any, IGetSubSlotParams>(
  `${name}/apiGetSlotContents`,
  async (params, thunkApi) => {
    const res = await Http.get<IRes<any>>(`/plus/contents`, {
      params,
    });
    if (params) {
      thunkApi.dispatch(
        rdxGetSlotContents({ data: res?.data?.content, params: params })
      );
    } else {
      thunkApi.dispatch(rdxGetSlotContents(res?.data?.content));
    }
    return res.data;
  }
);

export const apiPpOptionList = createAppThunk<IPpOptionList[], any>(
  `${name}/apiPpOptionList`,
  async (params, thunkApi) => {
    const res = await Http.get<IRes<IPpOptionList[]>>(`/plus/pp`, {
      params,
    });
    thunkApi.dispatch(rdxGetPpOption(res.data?.content || []));
    return res.data;
  }
);
export const apiGetSubSlotContents = createAppThunk<
  ISubslotContent[],
  IGetSubSlotParams
>(`${name}/apiGetSubSlotContents`, async (params, thunkApi) => {
  const res = await Http.get(`/plus/subslot/contents`, { params });
  thunkApi.dispatch(rdxGetSubSlots(res.data?.content));
  return res.data;
});
export const apiGetSlots = createAppThunk<IGetPpSlots[], any>(
  `${name}/apiGetSlots`,
  async (params, thunkApi) => {
    const res = await Http.get<IRes<IGetPpSlots[]>>(`/plus/slot`, { params });
    thunkApi.dispatch(rdxPpSlots(res.data?.content));
    return res.data;
  }
);
export const apiOptionPP = createAppThunk<{ name: string; id: number }>(
  `${name}/apiOptionPP`,
  async (params, thunkApi) => {
    const res = await Http.get(`/plus/option/pp`);
    thunkApi.dispatch(rdxGetOptionPp(res.data.content));
    return res.data;
  }
);
export const apiOptionCategory = createAppThunk<any, number>(
  `${name}/apiOptionCategory`,
  async params => {
    const res = await Http.get(`/plus/option/categories/${params}`);
    return res.data;
  }
);
export const apiEditSubSlotContents = createAppThunk<any, any>(
  `${name}/apiEditSubSlotContents`,
  async (params, thunkApi) => {
    const res = await Http.put(`/plus/subslot`, params);
    return res.data;
  }
);

export const apiGetEndPoint = createAppThunk<IPpSlotSubslot[], any>(
  `${name}/apiGetEndPoint`,
  async (params, thunkApi) => {
    const res = await Http.get(`/plus/slot/endpoint`, { params });
    thunkApi.dispatch(rdxSetSlotId(params.slot_id));
    thunkApi.dispatch(rdxSetEndPoint(res.data?.content));
    return res.data;
  }
);
const activitySlice = createSlice({
  name,
  initialState: {
    clickedId: 0,
    SubSlotContents: [],
    PpOptionList: [],
    SlotContents: [],
    PpSlots: [],
    subslot_id: 0,
    slot_id: 0,
    subslot_name: "",
    subslotName: "",
    total_count: 0,
    optionPPsa: [],
    searchState: {},
    slotList: [],
  } as IActivityState,
  reducers: {
    rdxClickedPp(state: IActivityState, action: PayloadAction<{ id: number }>) {
      state.clickedId = action.payload.id;
      state.PanelState = IPanelStateActivity.panel1;
    },
    rdxClickMain(state: IActivityState) {
      state.PanelState = IPanelStateActivity.panel2;
    },
    rdxGetSlotContents(
      state: IActivityState,
      action: PayloadAction<{
        data: any;
        params?: IGetSubSlotParams;
      }>
    ) {
      /**
       * TODO: 스크롤한 후 다른 슬롯 편집을 누를 경우 API 를 두 번 불러 리스트가 중복되는 문제가 있음. 핫픽스로 page 가 0 일 때 Slot 을 비워놓음 추후 수정해야 함.
       */
      if (action.payload.params?.page === 0) {
        state.SlotContents = [];
      }
      if (action.payload.params?.subslot_id) {
        state.total_count = action.payload.data.total_count;
        state.SlotContents = action.payload.data.current || [];
      } else {
        state.total_count = action.payload.data.total_count;
        state.SlotContents =
          [...state.SlotContents, ...action.payload.data.current] || [];
      }
    },
    rdxGetPpOption(
      state: IActivityState,
      action: PayloadAction<IPpOptionList[]>
    ) {
      state.PpOptionList = action.payload;
    },
    rdxGetSubSlots(
      state: IActivityState,
      action: PayloadAction<ISubslotContent[]>
    ) {
      state.SubSlotContents = action.payload || [];
    },
    rdxPpSlots(state: IActivityState, action: PayloadAction<any>) {
      state.PpSlots = action.payload;
    },
    rdxSetSubSlot(state: IActivityState, action: PayloadAction<number>) {
      state.subslot_id = action.payload;
    },
    rdxHeartFull(
      state: IActivityState,
      action: PayloadAction<ISubslotContent>
    ) {
      state.SubSlotContents.push(action.payload);
    },
    rdxRemoveItemSubSlot(state: IActivityState, action: PayloadAction<number>) {
      state.SubSlotContents = state.SubSlotContents.filter(
        e => e.wp_content_id !== action.payload
      );
      state.SlotContents.map(e => {
        if (e.wp_content_id === action.payload) {
          e.use_flag = !e.use_flag;
        }
      });
    },
    rdxSetSlotId(state: IActivityState, action: PayloadAction<number>) {
      state.slot_id = action.payload;
    },
    rdxSetSubslotName(state: IActivityState, action: PayloadAction<any>) {
      state.subslot_name = action.payload;
    },
    rdxGetOptionPp(state: IActivityState, action: PayloadAction<IPpOption[]>) {
      state.optionPPsa = action.payload;
    },
    rdxSetSearchState(
      state: IActivityState,
      action: PayloadAction<ISearchState>
    ) {
      state.searchState = action.payload;
    },
    rdxCheckUseflag(state: IActivityState, action: PayloadAction<any>) {
      state.SlotContents.map(e => {
        if (e.wp_content_id === action.payload) {
          e.use_flag = true;
        }
      });
    },
    rdxSetEndPoint(
      state: IActivityState,
      action: PayloadAction<Array<ISlotList>>
    ) {
      state.slotList = action.payload;
    },
    rdxClearSearchList(state: IActivityState) {
      state.SlotContents = [];
    },
  },
});
export const {
  rdxClickedPp,
  rdxClickMain,
  rdxGetSlotContents,
  rdxGetPpOption,
  rdxGetSubSlots,
  rdxPpSlots,
  rdxSetSubSlot,
  rdxHeartFull,
  rdxRemoveItemSubSlot,
  rdxSetSlotId,
  rdxSetSubslotName,
  rdxGetOptionPp,
  rdxSetSearchState,
  rdxSetEndPoint,
  rdxCheckUseflag,
  rdxClearSearchList,
} = activitySlice.actions;

export default activitySlice.reducer;
