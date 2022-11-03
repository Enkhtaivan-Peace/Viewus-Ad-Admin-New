import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";
import {
  IFetchSlotSettings,
  IReqPostSlotContent,
  IResSaveSlotContent,
  IResSlotContent,
  ISlotContentFetch,
  ISlotContentSearch,
  ICopyContentSlot,
  IBindedPPs,
  SortDirection,
  PanelState,
} from "./contentVo";
import { createAppThunk } from "../../../store/common";
import { API_CONTENT, API_SLOT } from "../../../config/api";

const name = "content";
export interface IContentState {
  clickedPpId: number;
  slotContentList: IResSlotContent[];
  allContentList: IResSlotContent[];
  slotSettings: IFetchSlotSettings[];
  selectedSlot?: IFetchSlotSettings;
  clickedSlotType?: string;
  switchedList: IBindedPPs[];
  addedPPList?: string | number[];
  importedPP?: string | number;
  copySlotContent?: ICopyContentSlot;
  panelState?: PanelState;
  slot_id?: number;
  importedSlotSettings: IFetchSlotSettings[];
  isRed: boolean;
}

export const apiFetchSlotSettings = createAppThunk<
  IFetchSlotSettings[],
  number
>(`${name}/apiFetchSlotSettings`, async (params, thunkApi) => {
  const res = await Http.get<IRes<IFetchSlotSettings[]>>(`/slot/${params}`);
  thunkApi.dispatch(rdxSetSlotSettings(res.data?.content || []));
  return res.data;
});
export const apiImportContentSlot = createAppThunk<
  IFetchSlotSettings[],
  number
>(`${name}/apiImportContentSlot`, async (params, thunkApi) => {
  const res = await Http.get<IRes<IFetchSlotSettings[]>>(`/slot/${params}`);
  thunkApi.dispatch(rdxSetImportSlotSettings(res.data?.content || []));
  return res.data;
});

export const apiGSlotContentList = createAppThunk<
  IResSlotContent[],
  ISlotContentFetch
>(`${name}/apiGSlotContentList`, async (params, thunkApi) => {
  const res = await Http.get<IRes<IResSlotContent[]>>(
    `${API_SLOT}${API_CONTENT}`,
    {
      params,
    }
  );
  thunkApi.dispatch(rdxSetContentList(res.data.content || []));
  return res.data;
});

export const apiPostSlotContentList = createAppThunk<
  IReqPostSlotContent,
  IReqPostSlotContent
>(`${name}/apiSortSlotContent`, async (params, thunkApi) => {
  const res = await Http.post<IRes<IReqPostSlotContent>>(
    `${API_SLOT}${API_CONTENT}`,
    params
  );
  return res.data;
});

export const apiSearchSlotContentList = createAppThunk<
  IResSlotContent[],
  ISlotContentSearch
>(`${name}/apiGSlotContentList`, async (params, thunkApi) => {
  const res = await Http.get<IRes<any>>(API_CONTENT, {
    params,
  });
  if (params.page) {
    thunkApi.dispatch(
      rdxSetAllContentList({
        data: res.data.content.current || [],
        page: `${params.page}`,
      })
    );
  } else {
    thunkApi.dispatch(
      rdxSetAllContentList({ data: res.data.content.current || [] })
    );
  }
  return res.data;
});
export const apiSaveSlotSettings = createAppThunk<
  IResSaveSlotContent,
  IFetchSlotSettings[]
>(`${name}/apiSaveSlotContent`, async (params, thunkApi) => {
  const res = await Http.post<IRes<IResSaveSlotContent>>(`/slot`, params);
  thunkApi.dispatch(rdxSaveSlotContent());
  console.log("apiSaveSlotSettings", res, params);
  return res.data;
});

export const apiSlotCopy = createAppThunk<ICopyContentSlot, number>(
  `${name}/apiSlotCopy`,
  async (params, thunkApi) => {
    const res = await Http.get<IRes<ICopyContentSlot>>(
      `/slot/copy?slot_id=${params}`
    );
    return res.data;
  }
);

const contentSlice = createSlice({
  name,
  initialState: {
    isOpenLayout: false,
    panel1Content: undefined,
    panel2Content: undefined,
    clickedPpId: 0,
    selectedSlot: undefined,
    slotSettings: [],
    slotContentList: [],
    allContentList: [],
    switchedList: [],
    slot_id: 0,
    importedSlotSettings: [],
    isRed: false,
  } as IContentState,
  reducers: {
    rdxClickPp(state: IContentState, action: PayloadAction<{ value: number }>) {
      state.clickedPpId = action.payload.value;
      state.panelState = PanelState.slot;
    },
    rdxImportPP2Slot(
      state: IContentState,
      action: PayloadAction<string | number>
    ) {
      state.importedPP = action.payload;
    },
    rdxAddPP2Slot(
      state: IContentState,
      action: PayloadAction<string | number[]>
    ) {
      state.addedPPList = action.payload;
      state.panelState = PanelState.addPP;
    },
    rdxShowSlotContents(
      state: IContentState,
      action: PayloadAction<IFetchSlotSettings>
    ) {
      state.selectedSlot = action.payload;
      state.panelState = PanelState.contents;
    },
    rdxEditSlotContents(state: IContentState) {
      state.panelState = PanelState.editContents;
    },
    rdxShowImportPP(state: IContentState) {
      state.panelState = PanelState.importPP;
    },
    rdxShowAddPP(
      state: IContentState,
      action: PayloadAction<{ value: IBindedPPs[]; id: number }>
    ) {
      state.panelState = PanelState.addPP;
      state.switchedList = action.payload.value;
      state.slot_id = action.payload.id;
    },
    rdxClearPanel2(state: IContentState) {
      state.panelState = PanelState.slot;
    },
    rdxClearContentEditState(state: IContentState) {
      state.panelState = PanelState.contents;
    },
    rdxSetSlotSettings(
      state: IContentState,
      action: PayloadAction<IFetchSlotSettings[]>
    ) {
      state.slotSettings = action.payload;
    },
    rdxSetContentList(
      state: IContentState,
      action: PayloadAction<IResSlotContent[]>
    ) {
      action.payload.sort((a, b) => a.sort - b.sort);
      state.slotContentList = action.payload;
    },
    rdxSetAllContentList(
      state: IContentState,
      action: PayloadAction<{ data: IResSlotContent[]; page?: string }>
    ) {
      if (action.payload.page) {
        if (action.payload.data.length > 0) {
          state.allContentList = state.allContentList.concat(
            action.payload.data
          );
        }
      } else {
        state.allContentList = action.payload.data;
      }
    },
    rdxToggleSwitch(
      state: IContentState,
      action: PayloadAction<{ value: number }>
    ) {
      state.slotSettings.map(slot => {
        if (slot.slot_id === action.payload.value) {
          if (slot.use_flag === 1) {
            slot.use_flag = 0;
          } else {
            slot.use_flag = 1;
          }
        }
      });
    },
    rdxDeleteSlotBindedPp(
      state: IContentState,
      action: PayloadAction<{ slot_id: number; pp_id: number }>
    ) {
      state.slotSettings.map(el => {
        if (el.slot_id === action.payload.slot_id) {
          el.binded_pps = el.binded_pps.filter(sl => {
            if (sl.bind_id && sl.pp_id === action.payload.pp_id)
              return (sl.bind_crud = "delete");
            return sl.pp_id !== action.payload.pp_id;
          });
        }
      });
    },
    rdxSaveSlotContent(state: IContentState, action: PayloadAction) {
      state.slotSettings;
    },
    rdxRefreshTimeChange(
      state: IContentState,
      action: PayloadAction<{ slot_id: number; newRefreshTime: number }>
    ) {
      state.slotSettings.map(slot => {
        if (slot.slot_id === action.payload.slot_id) {
          slot.refresh_time = action.payload.newRefreshTime;
        }
      });
    },
    rdxCountChange(
      state: IContentState,
      action: PayloadAction<{ slot_id: number; newSlotCount: number }>
    ) {
      state.slotSettings.map(slot => {
        if (slot.slot_id === action.payload.slot_id) {
          slot.slot_count = action.payload.newSlotCount;
        }
      });
    },
    rdxShareContent(
      state: IContentState,
      action: PayloadAction<{ id: number }>
    ) {
      for (let i in state.allContentList) {
        let content = state.allContentList[i];
        if (content.content_id === action.payload.id) {
          content.use_flag = true;
          state.slotContentList.push(content);
          break;
        }
      }
    },
    rdxDeleteContent(
      state: IContentState,
      action: PayloadAction<{ id: number }>
    ) {
      for (let i = 0; i < state.slotContentList.length; i++) {
        let content = state.slotContentList[i];
        if (content.content_id === action.payload.id) {
          state.slotContentList.splice(i, 1);
          break;
        }
      }
      for (let i in state.allContentList) {
        let content = state.allContentList[i];
        if (content.content_id === action.payload.id) {
          content.use_flag = false;
          break;
        }
      }
    },
    rdxChangeContentSort(
      state: IContentState,
      action: PayloadAction<{ id: number; direction: SortDirection }>
    ) {
      for (let i = 0; i < state.slotContentList.length; i++) {
        let content = state.slotContentList[i];
        if (content.content_id === action.payload.id) {
          const sort = (content.sort += action.payload.direction);
          const neightborIdx = (i += action.payload.direction);
          if (sort >= 0) {
            state.slotContentList[i].sort = sort;
          }
          if (
            neightborIdx >= 0 &&
            neightborIdx < state.slotContentList.length
          ) {
            state.slotContentList[neightborIdx].sort -=
              action.payload.direction;
          }
          break;
        }
      }

      state.slotContentList.sort((a, b) => a.sort - b.sort);
    },
    rdxSlotPpCountChange(
      state: IContentState,
      action: PayloadAction<{
        slot_id: number;
        slot_pp_id: number;
        newSlotPpCount: number;
      }>
    ) {
      state.slotSettings.map(slot => {
        if (slot.slot_id === action.payload.slot_id) {
          slot.binded_pps.map(sl => {
            if (
              sl.pp_id === action.payload.slot_pp_id &&
              sl.bind_crud !== "delete"
            ) {
              sl.slot_pp_count = action.payload.newSlotPpCount;
              if (sl.bind_id) sl.bind_crud = "update";
            }
          });
        }
      });
    },
    rdxSwitchedList(
      state: IContentState,
      action: PayloadAction<{ event: boolean; data: IBindedPPs }>
    ) {
      if (action.payload.event === true) {
        let hi = false;
        state.switchedList.map(el => {
          if (el.pp_id === action.payload.data.pp_id) {
            el.bind_crud = "update";
            hi = true;
          }
        });
        if (!hi) {
          state.switchedList.push(action.payload.data);
        }
        hi = false;
      } else {
        if (!action.payload.data.bind_id) {
          state.switchedList = state.switchedList.filter(
            el => el.pp_id !== action.payload.data.pp_id
          );
        } else {
          state.switchedList.map(el => {
            if (el.bind_id === action.payload.data.bind_id) {
              el.bind_crud = "delete";
            }
          });
        }
      }
    },
    rdxSwitchedListToPPlist(state: IContentState, action: PayloadAction) {
      state.slotSettings.map(el => {
        if (el.slot_id === state.slot_id) {
          el.binded_pps = state.switchedList;
        }
      });
    },
    rdxSetImportSlotSettings(
      state: IContentState,
      action: PayloadAction<IFetchSlotSettings[]>
    ) {
      state.importedSlotSettings = action.payload;
    },
    rdxImportSlotSettings(state: IContentState, action: PayloadAction) {
      state.importedSlotSettings.map((importedSlot, index) => {
        const slot = state.slotSettings[index];
        slot.slot_type = importedSlot.slot_type;
        slot.slot_count = importedSlot.slot_count;
        slot.use_flag = importedSlot.use_flag;
        slot.refresh_time = importedSlot.refresh_time;
        const binded_pps = slot.binded_pps;
        importedSlot.binded_pps.map(ipp => {
          let updatePp;
          for (let i = 0; i < binded_pps.length; i++) {
            if (binded_pps[i].pp_id === ipp.pp_id) {
              updatePp = binded_pps[i];
              break;
            }
          }
          if (updatePp) {
            updatePp.slot_pp_count = ipp.slot_pp_count;
            updatePp.bind_crud = "update";
          } else {
            updatePp = ipp;
            updatePp.bind_crud = "insert";
            updatePp.bind_id = undefined;
            binded_pps.push(updatePp);
          }
        });
      });
    },
    rdxIsRedChange(
      state: IContentState,
      action: PayloadAction<{ value: boolean }>
    ) {
      state.isRed = action.payload.value;
    },
    rdxDragHandleChange(
      state: IContentState,
      action: PayloadAction<{
        list: IResSlotContent[];
        startIndex: number;
        endIndex: number;
      }>
    ) {
      const result = Array.from(action.payload.list);
      const [moved] = result.splice(action.payload.startIndex, 1);
      result.splice(action.payload.endIndex, 0, moved);

      for (let i = 0; i < result.length; i++) {
        if (result[i].sort !== i) {
          state.slotContentList[i].sort = i;
        }
      }
      state.slotContentList = result;
    },
    rdxBindedPPDaD(
      state: IContentState,
      action: PayloadAction<{
        list: IBindedPPs[];
        startIndex: number;
        endIndex: number;
        slotIndex: number;
      }>
    ) {
      const result = Array.from(action.payload.list);
      const [moved] = result.splice(action.payload.startIndex, 1);
      result.splice(action.payload.endIndex, 0, moved);
      let newData = result.map(e => ({ ...e, bind_crud: "update" }));
      state.slotSettings.map(el => {
        if (action.payload.slotIndex === el.slot_id) {
          el.binded_pps = newData;
        }
      });
    },
  },
});

export const {
  rdxClickPp,
  rdxAddPP2Slot,
  rdxImportPP2Slot,
  rdxEditSlotContents,
  rdxShowSlotContents,
  rdxSetSlotSettings,
  rdxSetContentList,
  rdxToggleSwitch,
  rdxDeleteSlotBindedPp,
  rdxSaveSlotContent,
  rdxRefreshTimeChange,
  rdxCountChange,
  rdxSlotPpCountChange,
  rdxClearPanel2,
  rdxClearContentEditState,
  rdxShowImportPP,
  rdxShowAddPP,
  rdxSetAllContentList,
  rdxShareContent,
  rdxSwitchedList,
  rdxDeleteContent,
  rdxChangeContentSort,
  rdxSwitchedListToPPlist,
  rdxSetImportSlotSettings,
  rdxImportSlotSettings,
  rdxIsRedChange,
  rdxDragHandleChange,
  rdxBindedPPDaD,
} = contentSlice.actions;
export default contentSlice.reducer;
