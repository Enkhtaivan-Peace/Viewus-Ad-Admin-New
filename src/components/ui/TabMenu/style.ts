import styled, { useTheme, css } from "styled-components";
import { Theme } from "styles/theme";
import { TabType } from "components/ComponentsType";
const WrapperStyle = (props: { kinds?: TabType }) => {
  switch (props.kinds) {
    case TabType.TEXT:
      return css`
        min-height: 30px;
        margin-bottom: 30px;
      `;
    case TabType.BUTTON:
      return css`
        min-height: 29px;
        border-bottom: 1px solid var(--border-focus);
        z-index: 17;
      `;
  }
};
const ListStyle = (props: { kinds?: TabType }) => {
  switch (props.kinds) {
    case TabType.TEXT:
      return css`
        margin-left: 35px;
      `;
    case TabType.BUTTON:
      return css`
        margin-left: 7px;
      `;
  }
};

const ItemStyle = (props: { kinds?: TabType }) => {
  const theme = useTheme() as Theme;

  switch (props.kinds) {
    case TabType.TEXT:
      return css`
        border: none;
        background: none;
        font-family: var(--font-family-title);
        font-size: var(--font-size-lg);
        line-height: 30px;
        color: var(--font-disabled);
        transition: font 0.3s;

        &.is-active {
          font-weight: 800;
          color: var(--font-primary);

          span {
            width: 100%;
          }
        }

        &:hover {
          color: var(--font-primary);
        }

        span {
          display: block;
          position: absolute;
          bottom: 3px;
          width: 0;
          height: 7px;
          background-color: var(--primary);
          z-index: -1;
          transition: height 0.3s;
        }
      `;
    case TabType.BUTTON:
      return css`
        padding: 6px 20px;
        border: 1px solid var(--border-primary);
        border-bottom: 0;
        border-radius: 4px 4px 0 0;
        font-size: var(--font-size-sm);
        color: var(--font-disabled);

        &.is-active {
          border-color: var(--border-focus);
          background-color: var(--bg-table-head);
          color: var(--font-primary);
          font-weight: 700;

          &::before {
            display: block;
            content: "";
            position: absolute;
            left: 0;
            right: 0;
            bottom: -4px;
            width: 100%;
            height: 4px;
            background: var(--background-body);
          }
        }

        &:hover {
          color: var(--font-primary);
        }
      `;
  }
};

const TabWrapper = styled.ul<{ kinds?: TabType }>`
  display: flex;
  position: relative;

  ${WrapperStyle}
`;

const List = styled.li<{ kinds?: TabType }>`
  ${ListStyle}

  &:first-child {
    margin-left: 0;
  }
`;

const Item = styled.button<{ kinds?: TabType }>`
  display: block;
  position: relative;

  ${ItemStyle}
`;

export { WrapperStyle, ListStyle, ItemStyle, Item, List, TabWrapper };
