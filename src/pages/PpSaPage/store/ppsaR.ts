import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";
import { createAppThunk } from "store/common";

import {
  IEditPPsa,
  IPPsaAdd,
  IResEditPPsa,
  IResPPsa,
  IResPPsaAdd,
  IDeletePPsa,
  SearchKind,
} from "./ppsaVo";
const name = "ppsa";

export interface IPPsa {
  pplist: IResPPsa[];
  ppSwitchedList: IResPPsa[];
  isSuccess: boolean;
  total_count: number;
}

export const apiFetchPpsa = createAppThunk<IResPPsa, any>(
  `${name}/apiFetchPpsa`,
  async (params, thunkapi) => {
    const res = await Http.get<IRes<IResPPsa>>(`/pp/list`, {
      params,
    });
    if (params.page) {
      thunkapi.dispatch(
        rdxFetchPpsa({
          value: res.data?.content,
          page: params.page,
        })
      );
    } else {
      thunkapi.dispatch(
        rdxFetchPpsa({
          value: res.data?.content,
        })
      );
    }
    return res.data;
  }
);
export const apiAddPpsa = createAppThunk<IResPPsaAdd, IPPsaAdd>(
  `${name}/apiAddPpsa`,
  async (params, thunkapi) => {
    const res = await Http.post<IRes<IResEditPPsa>>(`/pp`, params);
    thunkapi.dispatch(
      rdxAddPPsa({
        value: res.data.content?.message as string,
      })
    );
    return res.data;
  }
);
export const apiEditPpsa = createAppThunk<IEditPPsa, any>(
  `${name}/apiEditPpsa`,
  async (params, thunkapi) => {
    const res = await Http.put<IRes<IEditPPsa>>(`/pp/`, params);
    thunkapi.dispatch(
      rdxEditPPsa({
        value: res.data as any,
      })
    );
    return res.data;
  }
);
export const apiDeletePpsa = createAppThunk<IDeletePPsa>(
  `${name}/apiDeletePpsa`,
  async (params, thunkapi) => {
    const res = await Http.delete<IRes<IDeletePPsa>>(`/pp/${params}`, params);
    thunkapi.dispatch(
      rdxDeletePpsa({
        value: res.data as any,
      })
    );
    return res.data;
  }
);

export const apiSearchPpsa = createAppThunk<IResPPsa, any>(
  `${name}/apiSearchPpsa`,
  async (params, thunkapi) => {
    console.log("search params: ", params);
    const res = await Http.get<IRes<IResPPsa>>(
      `/pp/search?keyword=${params.name}&page=0&length=30`,
      params.name
    );
    thunkapi.dispatch(
      rdxSearchPpsa({
        value: res.data as unknown as IResPPsa[],
        searchKind: params.searchKind,
      })
    );
    return res.data;
  }
);

const ppsaSlice = createSlice({
  name,
  initialState: {
    pplist: [] as IResPPsa[],
    ppSwitchedList: [],
    isSuccess: false,
    total_count: 0,
  } as IPPsa,
  reducers: {
    rdxFetchPpsa(
      state: IPPsa,
      action: PayloadAction<{ value: any; page?: number }>
    ) {
      if (action.payload.page) {
        state.pplist = state.pplist.concat(action.payload.value.current);
      } else {
        state.pplist = action.payload.value.current;
      }
      state.total_count = action.payload.value.total_count;
      state.isSuccess = true;
    },
    rdxAddPPsa(state: IPPsa, action: PayloadAction<{ value: any }>) {
      state.isSuccess = true;
      [...state.pplist, action.payload.value];
    },
    rdxEditPPsa(
      state: IPPsa,
      action: PayloadAction<{
        value: any;
      }>
    ) {
      state.isSuccess = true;
      state.pplist.map(tutorial => {
        if (tutorial.id === action.payload.value.id) {
          return {
            ...tutorial,
            ...action.payload,
          };
        }
      });
    },
    rdxDeletePpsa(state: IPPsa, action: PayloadAction<{ value: any }>) {
      state.isSuccess = true;
      state.pplist.filter(({ id }) => id !== action.payload.value.id);
    },
    rdxSearchPpsa(
      state: IPPsa,
      action: PayloadAction<{ value: any; searchKind?: string }>
    ) {
      if (action.payload.searchKind === SearchKind.SWITCHED) {
        state.ppSwitchedList = action?.payload?.value?.content;
      } else if (action.payload.searchKind === SearchKind.NORMAL) {
        state.pplist = action?.payload.value.content;
      }
    },
  },
});

export const {
  rdxFetchPpsa,
  rdxAddPPsa,
  rdxEditPPsa,
  rdxDeletePpsa,
  rdxSearchPpsa,
} = ppsaSlice.actions;

export default ppsaSlice.reducer;
