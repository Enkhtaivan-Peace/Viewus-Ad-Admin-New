import { useSelector } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import {
  apiFetchPpsa,
  apiAddPpsa,
  apiDeletePpsa,
  apiEditPpsa,
  apiSearchPpsa,
} from "./ppsaR";
import { IResPPsa, IResPPsaPagination } from "./ppsaVo";
export interface IPPsaReturn {
  pplist: IResPPsa[];
  ppSwitchedList: IResPPsa[];
  fetchPPsa: (page?: number, length?: number) => Promise<any>;
  addedPPsa: (
    name: string,
    domain: string,
    scrap_time: number
  ) => Promise<number>;
  editedPPsa: (
    id: number,
    name: string,
    domain: string,
    scrap_time: number
  ) => Promise<number>;
  deletePPsa: (id: number) => Promise<number>;
  searchPp: (name: string) => Promise<number>;
  runSearch: (inputTextValue?: string) => Promise<number>;
  total_count: number;
}

const usePPsa = (): IPPsaReturn => {
  const { apiResult } = useApi();
  const { pplist, ppSwitchedList, total_count } = useSelector(
    (state: State) => state.ppsaReducer
  );
  const fetchPPsa = async (page?: number, length?: number) => {
    const param: IResPPsaPagination = {};
    if (length) param.length = length;
    if (page) param.page = page;
    const res = await apiResult(apiFetchPpsa, param);
    if (res) {
      switch (res.code) {
        case 200:
          return res.content;
        default:
          return res.code;
      }
    } else {
      return 999;
    }
  };
  const addedPPsa = async (
    name: string,
    domain: string,
    scrap_time: number
  ) => {
    const res = await apiResult(apiAddPpsa, {
      name,
      domain,
      scrap_time,
    });
    if (res) {
      switch (res.code) {
        case 200:
          return res.code;
        default:
          return res.code;
      }
    } else {
      return 999;
    }
  };
  const editedPPsa = async (
    id: number,
    name: string,
    domain: string,
    scrap_time: number
  ) => {
    const res = await apiResult(apiEditPpsa, {
      id,
      name,
      domain,
      scrap_time,
    });
    if (res) {
      switch (res.code) {
        case 200:
          return res.code;
        default:
          return res.code;
      }
    } else {
      return 999;
    }
  };
  const deletePPsa = async (id: number) => {
    const res = await apiResult(apiDeletePpsa);
    if (res) {
      switch (res.code) {
        case 200:
          return res.code;
        default:
          return res.code;
      }
    } else {
      return 999;
    }
  };
  const searchPp = async (
    name: string,
    searchKind: string
  ): Promise<number> => {
    const res = await apiResult(apiSearchPpsa, { name, searchKind });
    return res?.code as number;
  };

  const runSearch = async (inputTextValue?: string, searchKind?: string) => {
    const resCode = await searchPp(inputTextValue!, searchKind!);
    switch (resCode) {
      case 200:
        return;
      case 204:
        return;
      default:
        alert(`error Code: ${resCode} during search operation`);
    }
  };
  return {
    pplist,
    ppSwitchedList,
    fetchPPsa,
    addedPPsa,
    deletePPsa,
    editedPPsa,
    searchPp,
    runSearch,
    total_count,
  } as unknown as IPPsaReturn;
};
export default usePPsa;
