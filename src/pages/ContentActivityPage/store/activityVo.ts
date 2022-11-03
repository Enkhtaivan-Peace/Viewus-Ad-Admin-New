export enum IPanelStateActivity {
  panel1 = "panel1",
  panel2 = "panel2",
  panel3 = "panel3",
}
export interface IApiContent {
  pp_id: number;
  pp_name: string;
  content_id: number;
  wp_content_id: number;
  title: string;
  link: string;
  thumbnail: string;
  excerpt: string;
  content_date: string;
  wp_category_id: string;
  wp_page_view: 0;
  wp_category_name: string;
  page_view: number;
  use_flag: boolean;
}

export interface ISubslotContent extends IApiContent {
  subslot_group_id: number;
  subslot_content_id: number;
  subslot_id: number;
  sort: number;
  is_live: number;
  getin_time: number;
  live_time: number;
  live_page_view: number;
}
export interface IGetSubSlotParams {
  subslot_id?: number;
  pp_id?: number;
  page?: number;
  length?: number;
  keyword?: string;
  wp_category_id?: number;
  order?: string;
}
export interface IPpOptionList {
  pp_id?: number;
  pp_name?: string;
  pp_endpoint?: string;
  pp_domain?: string;
}

export interface IPPOptionListParams {
  pp_name?: string;
}
export interface IGetPpSlots {
  slot_id: number;
  pp_id: number;
  pp_endpoint: string;
  slot_name: string;
  slot_endpoint: string;
  slot_subslots: IPpSlotSubslot[];
}

export interface IPpSlotSubslot {
  subslot_id?: number;
  slot_id?: number;
  subslot_name?: string;
  subslot_endpoint?: string;
  live_rotate_time?: number;
  live_content_count?: number;
  subslot_content_count?: number;
  subslot_total_endpoint?: string;
}
export interface ISlot {
  pp_id?: number;
  slot_id?: number;
}

export interface IPpOption {
  id: number;
  name: string;
}
export interface ISearchState {
  pp_id?: number;
  wp_category_id?: number;
  keyword?: string;
  order?: string;
}
export interface ISlotList {
  subslot_name: string;
  subslot_id: number;
  endpoint_api: string;
  endpoint_content: string;
}
