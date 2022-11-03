import React from "react";
import { TabType } from "components/ComponentsType";
import TabList from "./TabList";
import { TabWrapper } from "./style";
import { ITabProps, ITabListProps } from "./TabMenuVO";
import { TabProvider, useTabContext } from "./context/TabContext";
function TabMenu(props: ITabProps): JSX.Element {
  // const { clickedTabId } = useTabContext();
  return (
    <TabProvider>
      <TabWrapper kinds={props.kinds ? props.kinds : TabType.TEXT}>
        {props.list?.map((item: ITabListProps) => (
          <TabList
            key={item.id}
            kinds={props.kinds ? props.kinds : TabType.TEXT}
            id={item.id}
            itemText={item.text}
            active={props.active}
            subText={
              props.kinds === TabType.BUTTON && props.subText
                ? props.subText
                : ""
            }
            //onClick={props.click?.bind(null, item.id)}
          />
        ))}
      </TabWrapper>
    </TabProvider>
  );
}

export default TabMenu;
