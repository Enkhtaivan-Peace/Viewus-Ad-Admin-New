import { useSelector } from "react-redux";
import { State } from "store";
import { useApi } from "store/common";
import {
  apiAddCustomer,
  apiEditCustomer,
  apiDeleteCustomer,
  apiFetchCustomers,
  apiFetchCustomerById,
} from "./customersR";
import { ICustomer, IReqAddCustomer, IReqEditCustomer } from "./customerVO";

export interface IUseCustomersReturn {
  isSuccess: boolean;
  data: ICustomer[];
  customer: ICustomer;
  fetchCustomers: (url: string) => Promise<number>;
  fetchCustomerById: (id: number) => Promise<number>;
  addCustomer: (addedCustomer: IReqAddCustomer) => Promise<number>;
  editCustomer: (editedCustomer: IReqEditCustomer) => Promise<number>;
  deleteCustomer: (id: number) => Promise<number>;
}
const useCustomers = () => {
  const { data, customer, isSuccess } = useSelector(
    (state: State) => state.customers
  );
  const { apiResult } = useApi();

  const fetchCustomers = async (url: string): Promise<number> => {
    const res = await apiResult(apiFetchCustomers, url);
    return res?.code as number;
  };

  const fetchCustomerById = async (id: number): Promise<number> => {
    const res = await apiResult(apiFetchCustomerById, id);
    return res?.code as number;
  };

  const addCustomer = async (data: IReqAddCustomer): Promise<number> => {
    const res = await apiResult(apiAddCustomer, data);
    return res?.code as number;
  };

  const editCustomer = async (data: IReqEditCustomer): Promise<number> => {
    const res = await apiResult(apiEditCustomer, data);
    return res?.code as number;
  };

  const deleteCustomer = async (id: number): Promise<number> => {
    const res = await apiResult(apiDeleteCustomer, id);
    return res?.code as number;
  };

  return {
    fetchCustomers,
    fetchCustomerById,
    addCustomer,
    editCustomer,
    deleteCustomer,
    isSuccess,
    data,
    customer,
  } as unknown as IUseCustomersReturn;
};

export default useCustomers;
