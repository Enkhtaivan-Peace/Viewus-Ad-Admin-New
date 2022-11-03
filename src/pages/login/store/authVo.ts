/**
 * 서버와 통신할때 필요한 정보
 */
export interface ILoginFetch {
  email: string;
  password: string;
}

export type IResLogin = string;
export type IGetUserInfo = {
  id?: number;
  user_name?: string;
  email?: string;
  created_at?: string;
  updated_at?: string;
};
