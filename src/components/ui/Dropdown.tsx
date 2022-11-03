import {
  BaseSyntheticEvent,
  FunctionComponent,
  MouseEventHandler,
  useState,
} from "react";
import styled from "styled-components";

export const Select = styled.div`
  width: max-content;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  cursor: pointer;
`;

export const OptionListContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  min-width: 100%;
  top: 100%;
  left: 0;
  z-index: 9999;
  height: 200px;
  overflow: auto;
  background-color: white;
`;

export const SelectOption = styled.div<{
  active: boolean;
}>`
  border-bottom: 1px solid #ccc;
  padding: 0.5rem 0.75rem;
  color: ${({ active }) => (active ? "#f6A609" : "#000")};
  font-size: 10px;
  white-space: nowrap;
  cursor: pointer;
`;

export const SelectedItem = styled.div`
  font-size: 10px;
  color: #a8a9aa;
`;

const ClearIcon = styled.span`
  right: 30px;
  width: 18px;
  height: 18px;
  border: 0;
  background: url("/images/icon/icon_clear.svg") no-repeat center center;
  font-size: 0;
  text-indent: -9999px;
`;

export const Arrow = styled.div`
  border-right: 4px solid transparent;
  border-left: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-top: 4px solid #000;
`;

export const Rotate = styled.div<{
  rotate?: boolean;
}>`
  transition: all 0.3s ease;
  transform: ${({ rotate }) =>
    rotate ? "rotate(180deg) translateY(3px)" : "rotate(0) translateY(0)"};
`;

export interface DropdownProps {
  data: Array<string>;
  getSelected: (value: string) => void;
}

const Dropdown: FunctionComponent<DropdownProps> = (props): JSX.Element => {
  const [selected, setSelected] = useState<string | null>(null);
  const [showDropDown, setShowDropDown] = useState<boolean>(false);

  const dropdownHandler = (event: BaseSyntheticEvent): void => {
    event.stopPropagation();
    setShowDropDown(!showDropDown);
  };

  const getSelectedItem = (value: string): void => {
    setSelected(value);
    props.getSelected(value);
  };

  const clear = (event: BaseSyntheticEvent): void => {
    event.preventDefault();
    setSelected(null);
    setShowDropDown(false);
  };

  return (
    <Select onClick={dropdownHandler}>
      {showDropDown && (
        <OptionListContainer>
          {props.data.map((el, index) => (
            <SelectOption
              active={el === selected}
              onClick={() => getSelectedItem(el)}
              key={el + "_" + index}
            >
              {el}
            </SelectOption>
          ))}
        </OptionListContainer>
      )}
      {selected && <ClearIcon onClick={clear} />}
      <SelectedItem>{selected || "전체 콘텐츠 목록"}</SelectedItem>
      <Rotate rotate={showDropDown}>
        <Arrow />
      </Rotate>
    </Select>
  );
};

export default Dropdown;
