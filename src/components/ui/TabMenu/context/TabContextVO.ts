export interface ITab {
  id: string;
  isActive: boolean;
}

export interface ITabContextType {
  clickedTabId: string;
  setClickedTabId?: (id: string) => void;
  activeTabId: string;
  handleClick?: (id: string) => void;
}
