import { useDispatch, useSelector } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import { apiGUserInfo, apiPlogin, rdxSetLogin } from "./authR";
import { removeLocal } from "../../../commons/storage/storageHook";
import { useNavigate } from "react-router-dom";
import { LocalName } from "../../../store/storageVo";
import { IGetUserInfo } from "./authVo";

export interface IUseAuthReturn extends IGetUserInfo {
  isLogin: boolean;
  login: (id: string, pwd: string) => Promise<number>;
  getUserInfo: () => Promise<number>;
}

/**
 * user 정보 통신 훅 설정
 * @returns {id, uname, login, logout} as IUseLoginReturn;
 */
const useAuth = (): IUseAuthReturn => {
  const navigate = useNavigate();
  // 화면상에 표시될 값 설정
  const { isLogin, user_name, email, created_at, updated_at } = useSelector(
    (state: State) => state.auth
  );
  const { apiResult } = useApi();

  /**
   * 로그인 Hook : apiPlogin 를 호출해서 pending, fulfilled, rejected 가 실행되게 처리
   */
  const login = async (email: string, password: string): Promise<number> => {
    const res = await apiResult(apiPlogin, {
      email,
      password,
    });
    if (res) {
      switch (res.code) {
        case 200:
          const resultCode = await getUserInfo();
          if (resultCode === 200) navigate("/content"); //temporary solution until token verification
          return res.code;
        default:
          return res.code;
      }
    } else {
      return 999;
    }
  };

  const getUserInfo = async (): Promise<number> => {
    const res = await apiResult(apiGUserInfo);
    if (res) {
      switch (res.code) {
        case 200:
          return res.code;
        case 401:
          navigate("/login");
          return res.code;
        default:
          navigate("/login");
          return res.code;
      }
    } else {
      return 999;
    }
  };

  return {
    isLogin,
    user_name,
    email,
    updated_at,
    created_at,
    login,
    getUserInfo,
  } as IUseAuthReturn;
};

export function useLogout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logout = () => {
    dispatch(rdxSetLogin(false));
    removeLocal(LocalName.TOKEN);
    navigate("/login");
  };
  return { logout };
}

export default useAuth;
