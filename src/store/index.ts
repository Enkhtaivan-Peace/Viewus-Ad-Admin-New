import { AnyAction, ReducersMapObject } from "@reduxjs/toolkit";
import { combineReducers } from "redux";

import commons, { ICommonsStore } from "commons";
import auth, { IAuth } from "pages/login/store/authR";
import ppsaReducer from "pages/PpSaPage/store/ppsaR";
import { IPPsa } from "pages/PpSaPage/store/ppsaR";

import customers, {
  ICustomerState,
} from "../pages/CustomersPage/store/customersR";
import content, { IContentState } from "pages/contentPage/store/contentR";
import activity, {
  IActivityState,
} from "pages/ContentActivityPage/store/activityR";

/**
 * state interface 설정
 */
// customers: any;
export interface State extends ICommonsStore {
  [x: string]: any;
  auth: IAuth;
  customers: ICustomerState;
  content: IContentState;
  ppsa: IPPsa;
  activity: IActivityState;
}

/**
 * 베이스 reducer 설정
 * @param state 상태를 담고있는 변수
 * @param action 행동에 의해 변화되는 값들
 * @returns
 */
// 리턴 타입이 무었인지 확인하여야 함
// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const rootReducer = (state: State | undefined, action: AnyAction) => {
  switch (action.type) {
    default:
      return combineReducers({
        ...commons,
        auth,
        customers,
        ppsaReducer,
        content,
        activity,
      } as ReducersMapObject)(state, action);
  }
};

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
