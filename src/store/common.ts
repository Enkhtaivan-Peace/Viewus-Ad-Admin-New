import { AsyncThunk, AsyncThunkPayloadCreator } from "@reduxjs/toolkit";
import { IRes } from "commons/Http";
import { AsyncThunkConfig, createThunk, useAbsApi } from "commons/store/common";
import Button from "components/ui/Button";
import { State } from ".";

export interface IList {
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  pageable: IPageable;
  size: number;
  sort: ISort;
  totalElements: number;
  totalPages: number;
}

export interface IPageable {
  offset: number;
  pageNumber: number;
  pageSize: number;
  paged: boolean;
  sort: ISort;
  unpaged: boolean;
}

export interface ISort {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

/**
 *
 * @param type
 * @param thunk
 * @returns
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createAppThunk = <Returned, ThunkArg = undefined>(
  type: string,
  thunk: AsyncThunkPayloadCreator<
    IRes<Returned>,
    ThunkArg,
    AsyncThunkConfig<State>
  >
): AsyncThunk<IRes<Returned>, ThunkArg, AsyncThunkConfig<State>> => {
  return createThunk<State, Returned, ThunkArg>(type, thunk);
};

export const useApi = () => {
  const { apiResult } = useAbsApi(Button);
  return { apiResult };
};
