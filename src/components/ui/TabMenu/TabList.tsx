import React, { useState, useEffect, useCallback } from "react";
import { TabType } from "components/ComponentsType";
import { List, Item } from "./style";
import { useTabContext } from "./context/TabContext";
function TabList(props: {
  itemText: string;
  id?: string;
  kinds?: TabType;
  active?: string;
  subText?: string;
  onClick?: (id: string) => void;
}): JSX.Element {
  const { clickedTabId, setClickedTabId } = useTabContext();
  const [tabId, setTabId] = useState<string>();

  useEffect(() => {
    setTabId(props.id);
  }, []);

  const setActive = useCallback(() => {
    // if (props.onClick && props.id) {
    //   props.onClick(props.id);
    // }
    setClickedTabId!(tabId! as string);
  }, [clickedTabId]);

  const checkIsActive = () => {
    let className = "";
    if (props.id === clickedTabId) className = "is-active";
    return className;
  };

  return (
    <List kinds={props.kinds}>
      <Item
        kinds={props.kinds}
        className={checkIsActive()}
        onClick={() => setActive()}
      >
        {props.itemText}
        <span>{props.subText && props.subText}</span>
      </Item>
    </List>
  );
}
export default TabList;
