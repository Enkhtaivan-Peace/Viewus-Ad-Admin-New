import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Http, { IRes } from "commons/Http";

import { IGetUserInfo, ILoginFetch, IResLogin } from "./authVo";
import { createAppThunk } from "store/common";
import { LocalName } from "../../../store/storageVo";
import { API_USER } from "../../../config/api";
import { removeLocal, setLocal } from "../../../commons/storage/storageHook";

// 이름 설정
const name = "login";
/**
 * 저장될 유저 정보 인터페이스 설정
 */
export interface IAuth extends IGetUserInfo {
  isLogin: boolean;
  token?: string;
}

/**
 * CSR 에서 로그인을 위한 서버통신 액션 함수
 * 비동기 함수를 생성 pending, fulfilled, rejected 를 실행되게
 */
export const apiPlogin = createAppThunk<IResLogin, ILoginFetch>(
  `${name}/apiPlogin`,
  async (params, thunkApi) => {
    const res = await Http.post<IRes<IResLogin>>(`/login`, params);
    removeLocal(LocalName.TOKEN);
    if (res.data.content) {
      setLocal(LocalName.TOKEN, res.data.content as string);
      thunkApi.dispatch(
        rdxSetToken({
          value: res.data.content as string,
        })
      );
    }
    return res.data;
  }
);

export const apiGUserInfo = createAppThunk<IGetUserInfo>(
  `${name}/apiGUserInfo`,
  async (_, thunkApi) => {
    const res = await Http.get<IRes<IGetUserInfo>>(`${API_USER}/self`);
    if (res.data.content) {
      thunkApi.dispatch(rdxSetUser(res.data.content));
    }
    return res.data;
  }
);

const loginSlice = createSlice({
  name,
  initialState: { isLogin: false, token: undefined, user_name: undefined },
  reducers: {
    rdxSetToken(state: IAuth, action: PayloadAction<{ value: string }>) {
      state.isLogin = true;
      state.token = action.payload.value;
    },
    rdxSetUser(state: IAuth, action: PayloadAction<IGetUserInfo>) {
      const { user_name, updated_at, created_at, email, id } = action.payload;
      state.user_name = user_name;
      state.email = email;
      state.id = id;
      state.updated_at = updated_at;
      state.created_at = created_at;
    },
    rdxSetLogin(state: IAuth, action: PayloadAction<boolean>) {
      state.isLogin = action.payload;
      state.user_name = undefined;
      state.email = undefined;
      state.id = undefined;
      state.updated_at = undefined;
      state.created_at = undefined;
      if (!action.payload) {
        removeLocal(LocalName.TOKEN);
      }
    },
  },
  extraReducers: builder => {
    // fulfilled 액션을 통해 상태를 변화 시키기 위한 등록
    // 서버 통신후 성공 하면 호출되는 함수
    builder.addCase(apiPlogin.fulfilled, (state: IAuth, { payload }) => {
      switch (payload.code) {
        case 200:
          if (payload.content) {
            state.isLogin = true;
          } else {
            state.isLogin = false;
          }
          break;
        default:
          // 통신 실패?
          break;
      }
    });
  },
});
export const { rdxSetToken, rdxSetUser, rdxSetLogin } = loginSlice.actions;
// data 를 관리하는 reducer 기본 반환 설정
export default loginSlice.reducer;
