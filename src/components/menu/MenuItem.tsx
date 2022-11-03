import { CusText } from "components/ui/typography";
import React, { FC } from "react";
import { NavLink } from "react-router-dom";
import { Item, Position } from "styles/components";
import { styled } from "styles/theme";

interface MenuItemProps {
  text: string;
  href: string;
}

const MenuItem: FC<MenuItemProps> = props => {
  const { text, href } = props;
  return (
    <NavLink
      to={href}
      className={({ isActive }) => (isActive ? "active-menu" : "")}
    >
      <Item padding="xs">
        <Position>
          <CusText text={text} />
        </Position>
      </Item>
    </NavLink>
  );
};

export default MenuItem;
