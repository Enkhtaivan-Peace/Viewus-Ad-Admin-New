import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";

import {
  ICustomer,
  IResCustomer,
  IReqAddCustomer,
  IReqEditCustomer,
  IResDeleteCustomer,
} from "./customerVO";
import { createAppThunk } from "store/common";
const name = "customer";
export interface ICustomerState {
  data: ICustomer[];
  customer: ICustomer;
  isSuccess: boolean;
}
export const apiFetchCustomers = createAppThunk<ICustomer[], string>(
  `${name}/apiCustomerList`,
  async (params, thunkApi) => {
    const res = await Http.get(`/user/list?${params}`);
    thunkApi.dispatch(
      rdxFetchCustomers({
        value: res.data.content?.current as ICustomer[],
      })
    );
    return res.data;
  }
);
export const apiFetchCustomerById = createAppThunk<ICustomer, number>(
  `${name}/apiFetchCustomerById`,
  async (params, thunkApi) => {
    const res = await Http.get(`/user/${params}`);
    thunkApi.dispatch(
      rdxFetchCustomerById({
        value: res.data.content,
      })
    );
    return res.data;
  }
);
export const apiAddCustomer = createAppThunk<IResCustomer, IReqAddCustomer>(
  `${name}/apiAddCustomer`,
  async (params, thunkApi) => {
    const res = await Http.post<IRes<IResCustomer>>(`/user`, params);
    thunkApi.dispatch(
      rdxAddCustomer({
        value: res.data.content as any,
      })
    );
    return res.data;
  }
);
export const apiEditCustomer = createAppThunk<IResCustomer, IReqEditCustomer>(
  `${name}/apiEditCustomer`,
  async (params, thunkApi) => {
    const res = await Http.put<IRes<IResCustomer>>(`/user/`, params);
    thunkApi.dispatch(
      rdxEditCustomer({
        value: res.data as any,
      })
    );
    return res.data;
  }
);
export const apiDeleteCustomer = createAppThunk<IResCustomer, number>(
  `${name}/apiDeleteCustomer`,
  async (params, thunkApi) => {
    const res = await Http.delete<IRes<IResCustomer>>(`/user/${params}`);
    thunkApi.dispatch(
      rdxDeleteCustomer({
        value: res.data as any,
      })
    );
    return res.data;
  }
);

const customerSlice = createSlice({
  name,
  initialState: {
    data: [] as Array<ICustomer>,
    customer: {} as ICustomer,
    isSuccess: false,
  } as ICustomerState,
  reducers: {
    rdxFetchCustomers(
      state: { data: ICustomer[] },
      action: PayloadAction<{ value: Array<ICustomer> }>
    ) {
      state.data = action.payload.value;
    },
    rdxFetchCustomerById(
      state: { customer: ICustomer },
      action: PayloadAction<{ value: ICustomer }>
    ) {
      state.customer = action.payload.value;
    },
    rdxAddCustomer(
      state: ICustomerState,
      action: PayloadAction<{ value: any }>
    ) {
      state.isSuccess = true;
    },
    rdxEditCustomer(
      state: ICustomerState,
      action: PayloadAction<{ value: any }>
    ) {
      state.isSuccess = true;
    },
    rdxDeleteCustomer(
      state: ICustomerState,
      action: PayloadAction<{ value: any }>
    ) {
      state.isSuccess = true;
    },
  },
});

export const {
  rdxFetchCustomers,
  rdxFetchCustomerById,
  rdxAddCustomer,
  rdxEditCustomer,
  rdxDeleteCustomer,
} = customerSlice.actions;
export default customerSlice.reducer;
