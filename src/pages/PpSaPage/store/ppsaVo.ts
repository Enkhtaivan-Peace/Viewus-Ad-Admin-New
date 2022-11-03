export interface IPPsaAdd {
  name: string;
  domain: string;
  scrap_time: number;
}
export interface IResPPsaAdd {
  status: boolean;
  message: string;
}
export interface IResPPsa {
  id: number;
  name: string;
  domain: string;
  scrap_time: number;
  binded_pp_count: number;
  create_at: Date;
  update_at: Date;
}
export interface IEditPPsa {
  id: number;
  name: string;
  domain: string;
  scrap_time: number;
}
export interface IResEditPPsa {
  message: string;
  status: boolean;
}
export interface IDeletePPsa {
  id?: number;
}

export enum SearchKind {
  NORMAL = "normal",
  SWITCHED = "switched",
  SINGLECLICKED = "singleClicked",
}

export type IResPPsaPagination = {
  page?: number;
  length?: number;
};
