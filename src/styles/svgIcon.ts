import { ButtonIcon, CommmonSVGType } from "../components/ComponentsType";

const Delete = (): string => {
  return "/images/icon/icon_delete.svg";
};

const Plus = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' viewBox='0 0 14 14'%3E%3Cpath stroke='%23${color}' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.8' d='M.9 7.1L13.1 7.1M6.9.9L6.9 13.1'/%3E%3C/svg%3E"`;
};

const Setting = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 16 16'%3E%3Cpath fill='%23${color}' d='M14.815 10.274l-1.081-.925c.051-.313.078-.633.078-.954 0-.32-.027-.64-.078-.954l1.081-.924c.082-.07.14-.163.168-.267.027-.103.022-.213-.014-.314l-.015-.043c-.298-.832-.744-1.603-1.316-2.276l-.03-.035c-.069-.081-.161-.14-.265-.168-.103-.028-.213-.024-.314.011l-1.342.478c-.495-.407-1.048-.727-1.645-.951l-.26-1.403c-.019-.106-.07-.203-.146-.279-.076-.075-.174-.126-.28-.145l-.044-.009c-.86-.155-1.764-.155-2.624 0l-.045.009c-.105.019-.203.07-.279.145-.076.076-.127.173-.147.279l-.26 1.41c-.593.224-1.145.544-1.634.947l-1.352-.48c-.101-.036-.21-.04-.314-.012-.104.028-.196.086-.266.168l-.03.035c-.57.674-1.016 1.445-1.315 2.276l-.015.043c-.074.206-.013.437.154.581l1.094.934c-.051.31-.076.627-.076.943 0 .317.025.633.076.942l-1.094.934c-.082.07-.14.163-.167.267-.028.104-.023.213.013.314l.015.043c.299.832.741 1.6 1.316 2.276l.03.035c.069.082.161.14.265.168.103.028.213.024.314-.011l1.352-.48c.491.404 1.041.724 1.634.947l.26 1.41c.02.105.071.202.147.278.076.076.174.127.28.146l.044.008c.868.156 1.756.156 2.624 0l.045-.008c.105-.02.203-.07.279-.146.076-.076.127-.173.147-.278l.259-1.404c.597-.223 1.153-.545 1.645-.95l1.342.477c.101.036.21.04.314.012.104-.028.196-.087.266-.169l.03-.035c.574-.678 1.016-1.444 1.315-2.276l.015-.043c.074-.203.013-.434-.154-.577zm-2.253-2.638c.041.25.063.505.063.761s-.022.512-.063.76l-.109.663 1.233 1.054c-.187.431-.423.839-.703 1.215l-1.532-.543-.518.426c-.394.324-.833.578-1.309.756l-.629.236-.295 1.601c-.466.053-.937.053-1.403 0L7 12.961l-.623-.24c-.47-.178-.908-.432-1.3-.754l-.518-.427-1.541.548c-.281-.378-.515-.786-.704-1.215l1.247-1.065-.108-.66c-.04-.246-.06-.5-.06-.751 0-.253.02-.505.06-.751l.108-.66L2.315 5.92c.187-.43.423-.837.704-1.215l1.541.548.519-.427c.39-.322.828-.576 1.299-.754l.625-.237.296-1.604c.463-.053.937-.053 1.402 0l.296 1.601.629.236c.474.178.914.433 1.309.756l.518.426 1.532-.543c.28.378.515.786.703 1.215l-1.233 1.054.107.659zm-4.56-2.31c-1.605 0-2.905 1.302-2.905 2.906s1.3 2.905 2.905 2.905c1.604 0 2.905-1.3 2.905-2.905 0-1.604-1.301-2.905-2.905-2.905zM9.309 9.54c-.172.172-.375.308-.6.401-.224.093-.465.14-.707.14-.494 0-.958-.193-1.308-.54-.172-.172-.308-.376-.4-.6-.094-.225-.141-.465-.141-.708 0-.494.193-.957.541-1.307.35-.35.814-.542 1.308-.542.493 0 .957.192 1.307.542.172.171.308.375.401.6.093.224.14.464.14.707 0 .493-.193.957-.541 1.307z'/%3E%3C/svg%3E"`;
};

const Excel = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 16 16'%3E%3Cpath fill='%23${color}' d='M15.333 1c.183 0 .338.067.467.2.133.129.2.284.2.467v12.666c0 .183-.067.338-.2.467-.129.133-.284.2-.467.2H4.667c-.183 0-.338-.067-.467-.2-.133-.129-.2-.284-.2-.467V12H.667c-.183 0-.338-.067-.467-.2-.133-.129-.2-.284-.2-.467V4.667c0-.183.067-.338.2-.467.124-.133.28-.2.467-.2H4V1.667c0-.183.067-.338.2-.467.129-.133.284-.2.467-.2h10.666zM4 8.853l.947 1.774h1.426l-1.586-2.58 1.56-2.534H4.973l-.866 1.6-.034.054-.026.06-.427-.854-.44-.86H1.727L3.24 8.06l-1.653 2.567h1.44L4 8.853zM9.5 14v-2H5v2h4.5zm0-3V8.5H8V11h1.5zm0-3.5V5H8v2.5h1.5zm0-3.5V2H5v2h4.5zM15 14v-2h-4.5v2H15zm0-3V8.5h-4.5V11H15zm0-3.5V5h-4.5v2.5H15zM15 4V2h-4.5v2H15z'/%3E%3C/svg%3E"`;
};

const Memo = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' viewBox='0 0 16 16'%3E%3Cmask id='wnqqhr0m4a' width='16' height='16' x='0' y='0' maskUnits='userSpaceOnUse'%3E%3Cpath fill='%23C4C4C4' d='M0 0H16V16H0z'/%3E%3C/mask%3E%3Cg mask='url(%23wnqqhr0m4a)'%3E%3Cpath stroke='%23${color}' stroke-width='1.2' d='M.8 5.15L5.992.8H14.3c.552 0 1 .448 1 1v12.5c0 .552-.448 1-1 1H1.8c-.552 0-1-.448-1-1V5.15z'/%3E%3Cpath fill='%23${color}' d='M.5 5.625L6.563.5v5.125H.5z'/%3E%3Cpath stroke='%23${color}' stroke-width='1.2' d='M8.438 5.156h4.687M2.813 7.969h10.312M2.813 11.25h10.312'/%3E%3C/g%3E%3C/svg%3E"`;
};

const Closed = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='21' height='23' fill='none' viewBox='0 0 21 23'%3E%3Cpath stroke='%23${color}' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M1 -1L27.427 -1' transform='scale(.99497 1.005) rotate(45 -2.427 1.005)'/%3E%3Cpath stroke='%23${color}' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M1 -1L27.427 -1' transform='matrix(-.70355 .71064 -.70355 -.71064 20 0)'/%3E%3C/svg%3E"`;
};

const NextArrow = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' viewBox='0 0 20 20'%3E,%3Cpath stroke='%23${color}' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M7.5 15l5-5-5-5'/%3E,%3C/svg%3E"`;
};

const DropDownArrow = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23${color}' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M5 7.5l5 5 5-5'/%3E%3C/svg%3E"`;
};

const Search = (color?: string): string => {
  color =
    color?.indexOf("#") === -1 ? color : color?.substring(1, color.length);
  return `"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' fill='none' viewBox='0 0 18 18'%3E%3Cpath stroke='%23${color}' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M8.156 14.063c3.262 0 5.906-2.645 5.906-5.907S11.418 2.25 8.157 2.25c-3.262 0-5.906 2.644-5.906 5.906 0 3.262 2.644 5.906 5.906 5.906zM12.332 12.333l3.417 3.417'/%3E%3C/svg%3E"`;
};

const TV = (color?: string): string => {
  return "/images/icon/icon_pc.svg";
};
const Copy = (color?: string): string => {
  return "/images/icon/copy.svg";
};
const List = (disabled?: boolean): string => {
  if (disabled) return "/images/icon/ico_list_disable.png";
  return "/images/icon/ico_list_normal.png";
};

const Share = (disabled?: boolean): string => {
  if (disabled) return "/images/icon/icon_share_disabled.svg";
  return "/images/icon/icon_share.svg";
};
const Heart = (db?: boolean) => {
  if (db) return "/images/icon/heart_red.svg";
  return "/images/icon/heart.svg";
};
const X = () => {
  return "/images/icon/x.svg";
};
const SVG = {
  [ButtonIcon.DEL]: Delete,
  [ButtonIcon.PLUS]: Plus,
  [ButtonIcon.SETTING]: Setting,
  [ButtonIcon.EXCEL]: Excel,
  [ButtonIcon.MEMO]: Memo,
  [ButtonIcon.CLOSED]: Closed,
  [ButtonIcon.NEXTARROW]: NextArrow,
  [ButtonIcon.DOWNARROW]: DropDownArrow,
  [ButtonIcon.SEARCH]: Search,
  [ButtonIcon.TV]: TV,
  [ButtonIcon.SHARE]: Share,
  [ButtonIcon.LIST]: List,
  [ButtonIcon.COPY]: Copy,
  [ButtonIcon.HEART]: Heart,
  [ButtonIcon.X]: X,
};

export const commonSVG = {
  [CommmonSVGType.CLOSE]: Closed,
};

export default SVG;
