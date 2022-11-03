import React, {
  createContext,
  useState,
  useContext,
  FC,
  ReactNode,
} from "react";
import { ITabContextType } from "./TabContextVO";

interface TabProviderProps {
  children: ReactNode;
}

const defaultStates: ITabContextType = {
  clickedTabId: "1",
  activeTabId: "1",
};

const TabContext = createContext<ITabContextType>(defaultStates);

const TabProvider: FC<TabProviderProps> = ({ children }) => {
  const [clickedTabId, setClickedTabId] = useState("1");
  const [activeTabId, setActiveTabId] = useState("");

  const handleClick = () => {
    console.log("handle clicked");
  };
  return (
    <TabContext.Provider
      value={{ clickedTabId, setClickedTabId, activeTabId, handleClick }}
    >
      {children}
    </TabContext.Provider>
  );
};

const useTabContext = () => {
  return useContext(TabContext);
};

export { TabContext, TabProvider, useTabContext };
