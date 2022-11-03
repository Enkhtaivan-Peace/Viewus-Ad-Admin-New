import Http from "commons/Http";
import { LocalName } from "../store/storageVo";
import { getLocal } from "../commons/storage/storageHook";

Http.interceptors.request.use(
  async axiosconfig => {
    const token = await getLocal(LocalName.TOKEN);
    if (axiosconfig.headers && !!token) {
      axiosconfig.headers.Authorization = token;
    }

    return axiosconfig;
  },
  error => {
    return Promise.reject(error);
  }
);
Http.interceptors.response.use(async response => {
  const isAllowPath = ["/"].includes(location.pathname);
  if (response.data.code === 401 && !isAllowPath) {
    throw Error;
  }
  return response;
});
