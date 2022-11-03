import React, { useState, useEffect } from "react";
import { SidebarStyled } from "./_style";
import { useWindowSize } from "usehooks-ts";

const Sidebar = (props: any) => {
  return <SidebarStyled isHidden={props.hidden}>Sidebar</SidebarStyled>;
};

export default Sidebar;
