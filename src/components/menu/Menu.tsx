import React from "react";
import { Position, Wrapper } from "styles/components";
import { styled } from "styles/theme";
import MenuItem from "./MenuItem";

const Menu = () => {
  const menuItems = [
    { text: "콘텐츠 관리", href: "/content" },
    { text: "PP사 관리", href: "/pp" },
    { text: "사용자 관리", href: "/customers" },
    { text: "PP콘텐츠 운영", href: "/activity" },
  ];
  return (
    <Wrapper column padding="10px 0">
      {menuItems.map((menu, idx) => (
        <MenuItem key={`menu-${idx}`} {...menu} />
      ))}
    </Wrapper>
  );
};

export default Menu;
