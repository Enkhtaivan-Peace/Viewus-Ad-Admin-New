import { TabType } from "components/ComponentsType";
export interface ITabListProps {
  id: string;
  text: string;
}

export interface ITabProps {
  kinds?: TabType;
  list: Array<ITabListProps>;
  subText?: string; // TabType이 BUTTON일때만 사용
  active?: string;
  click?: (id: string) => void;
}
