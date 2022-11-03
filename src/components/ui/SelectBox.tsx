import React, { forwardRef, useCallback, useRef, useState } from "react";
import styled, { css } from "styled-components";
import { Theme } from "styles/theme";
import { Size, WFrom } from "styles/styleds";
import { useEffect } from "react";
import InputText from "./InputText";
import { getSearchRegExp, mouseUp } from "commons/utils";
import { useSelectBox } from "commons/ui/useUihook";
import { IValid } from "commons/ui/useValid";

const SelectWrapper = styled.div<{ size: Size }>`
  display: inline-flex;
  width: auto;
  text-align: left;
  ${WFrom};
`;

const SelectHidden = styled.select`
  border: 0 !important;
  clip: rect(0 0 0 0) !important;
  -webkit-clip-path: inset(50%) !important;
  clip-path: inset(50%) !important;
  height: 1px !important;
  overflow: hidden !important;
  padding: 0 !important;
  position: absolute !important;
  width: 1px !important;
  white-space: nowrap !important;
`;

const Select2 = styled.span<{ width?: string }>`
  /* width: 100% !important; */
  box-sizing: border-box;
  display: inline-block;
  margin: 0;
  position: relative;
  vertical-align: middle;
  width: ${props => (props.width ? props.width : "100%")};
`;

const Selection = styled.span``;

const Select2Selection = styled.span<{
  disable: boolean;
  theme: Theme;
  align?: string;
  border?: string;
}>`
  background-color: ${props =>
    props.disable ? props.theme.colors.bgFrom : "#fff"};
  align-items: ${props => (props.align ? props.align : "center")};
  margin-left: 0;
  display: flex;
  border: ${props => (props.border ? props.border : "1px solid #efefef")};
  width: max-content;
  cursor: pointer;
  box-sizing: border-box;
`;

const Select2Value = styled.span<{
  active: boolean;
  error?: boolean;
  selected: boolean;
  theme: Theme;
  border?: string;
  fSize?: string;
  line?: string;
  padLeft?: string;
  padRight?: string;
  width?: string;
  height?: string;
}>`
  border: ${props =>
    props.border
      ? props.border
      : `${
          props.active
            ? props.theme.colors.borderFocus
            : props.theme.colors.borderPrimary
        }`};
  display: block;
  border-radius: ${props => (props.active ? "4px 4px 0 0" : "0px")};
  width: ${props => (props.width ? props.width : "100%")};
  height: ${props => (props.height ? props.height : "100%")};
  padding-right: ${props => (props.padRight ? props.padRight : "30px")};
  line-height: ${props => (props.line ? props.line : "33px")};
  color: ${props =>
    props.error
      ? props.theme.colors.error
      : props.selected
      ? props.theme.colors.fontPrimary
      : props.theme.colors.fontDisabled};
  padding-left: ${props => (props.padLeft ? props.padLeft : "8px")};
  font-size: ${props => (props.fSize ? props.fSize : "")};
`;

const Select2Arrow = styled.div<{
  active: boolean;
  dropBackground?: string;
  right?: string;
  height?: string;
  top?: string;
  width?: string;
  backPosition?: string;
}>`
  top: ${props => (props.top ? props.top : "1px")};
  right: ${props => (props.right ? props.right : "1px")};
  width: ${props => (props.width ? props.width : "30px")};
  height: ${props => (props.height ? props.height : "34px")};
  background: ${props =>
      `url(${
        props.dropBackground
          ? props.dropBackground
          : "/images/icon/dropdown.svg"
      })`}
    no-repeat 2px center;
  ${props =>
    props.active
      ? css`
          background-position: ${props.backPosition
            ? props.backPosition
            : "12px center"};
          transform: rotate(180deg);
        `
      : ""}
`;

const DropDownWapper = styled.span<{ width?: string; top?: string }>`
  display: block;
  height: auto;
  overflow-y: auto;
  width: ${props => (props.width ? props.width : "100%")};
  max-height: 200px;
  position: absolute;
  left: 0;
  top: ${props => (props.top ? props.top : "36px")};
  border-radius: 0 0 4px 4px;
  border: 1px solid var(--border-primary);
  border-top: 0;
  background-color: #fff;
  box-shadow: 2px 3px 8px 0px rgb(0 0 0 / 10%);
  z-index: 21;
`;

const OptionWrapper = styled.ul`
  cursor: pointer;
`;

const OptionItem = styled.li<{ active: boolean; check?: boolean }>`
  display: block;
  width: 100%;
  padding: 8px;
  border: 0;
  text-align: left;
  transition: background 0.2s;
  &:hover {
    background-color: var(--bg-form);
  }
  ${props => {
    if (props.check) {
      return `&:before {
        display: inline-block;
        content: "";
        width: 16px;
        height: 16px;
        margin-right: 5px;
        vertical-align: middle;
        ${
          props.active
            ? `background: url("/images/icon/icon_check_checked.svg") no-repeat center center;`
            : `background: url("/images/icon/icon_check.svg") no-repeat center center;`
        }
      }
      ${
        props.active
          ? `background: url("/images/icon/icon_select_selected.svg") no-repeat right 0.6em center; 
      color: var(--font-contrast)`
          : ""
      }`;
    } else {
      if (props.active) {
        return `
          background: url("/images/icon/icon_select_selected.svg") no-repeat right 0.6em center; 
          color: var(--font-contrast)
        `;
      }
      return ``;
    }
  }}
`;

const ClearIcon = styled.span`
  display: block;
  position: absolute;
  top: 0;
  right: 30px;
  width: 18px;
  height: 33px;
  border: 0;
  background: url("/images/icon/icon_clear.svg") no-repeat center center;
  font-size: 0;
  text-indent: -9999px;
`;

const SelectSearch = styled.div`
  padding: 10px;
  & input {
    width: 100%;
    padding-left: 30px;
    background: url("/images/icon/icon_search.svg") no-repeat left 0.6em center;
    &:focus {
      border-color: #7c7e80;
      background-image: url("/images/icon/icon_search_focus.svg");
    }
  }
`;

export interface ISelectBoxProps<T> {
  displayId?: string;
  valueId?: string;
  selectType?: "select" | "id";
  selectId?: string;
  size?: Size;
  select?: string | number;
  value?: string | number;
  name?: string;
  placeholder?: string;
  dropStyle?: boolean;
  dropStyle2?: boolean;
  listDropStyle?: boolean;
  activityDropStyle?: boolean;
  categorySelect?: boolean;
  error?: boolean;
  change?: (
    selected: number | undefined
  ) => Promise<void> | void | Promise<number> | number;
  changeId?: (
    selected: string | undefined
  ) => Promise<void> | void | Promise<string> | string;
  onChange?: (selected: any) => Promise<void> | void | Promise<string> | string;
  disable?: boolean;
  search?: boolean;
  multiTitle?: string;
  data: Array<T>;
  isClear?: boolean;
  defaultValue?: boolean;
}

const SelectBox = forwardRef(
  (props: ISelectBoxProps<any>, ref): JSX.Element => {
    const size = props.size || Size.XS;
    const placeholder = props.placeholder || "선택";
    const disable = props.disable || false;
    const search = props.search || false;
    const selectType = props.selectType || "select";
    const [isActive, setActive] = useState(false);
    const defaultValue = props.defaultValue || placeholder;

    const [selectedIdx, setSelectedIdx] = useState<number | undefined>(0);

    const isClear = props.placeholder !== undefined;
    const [clear, setClear] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    let searchReg = getSearchRegExp(searchValue);
    const selectWrapperRef = useRef(null);
    const selectSearchRef = useRef(null);
    const toggleHandler = useCallback(() => {
      if (!disable) {
        const a = !isActive;
        setActive(a);
        setSearchValue("");
        if (a) {
          mouseUp(selectWrapperRef, setActive, selectSearchRef);
        }
      }
    }, [isActive, disable]);

    const changeSelected = useCallback(
      (idx: number) => {
        setActive(false);
        setSelectedIdx(idx);
        if (props.isClear === false) {
          setClear(false);
        } else {
          setClear(true);
        }
        switch (selectType) {
          case "select":
            if (props.change) {
              props.change(idx);
            }
            break;
          case "id":
            if (props.onChange) {
              if (!props.valueId) {
                props.onChange(
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  {
                    target: {
                      name: props.name,
                      value: props.data[idx] as any,
                    },
                  }
                );
              } else
                props.onChange(
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  {
                    target: {
                      name: props.name,
                      value: (props.data[idx] as any)[
                        props.valueId as string
                      ] as string,
                    },
                  }
                );
            } else {
              if (props.changeId) {
                props.changeId(
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  (props.data[idx] as any)[props.selectId as string] as string
                );
              }
            }
            break;
        }
      },
      [isActive, props.change, props.changeId]
    );
    const clearHandler = useCallback(() => {
      setSelectedIdx(undefined);
      setClear(false);
      if (props.changeId) {
        props.changeId(undefined);
      }
      if (props.change) {
        props.change(undefined);
      }
    }, [props.change, props.changeId]);

    const searchHandler = useCallback((e: string) => {
      setSearchValue(e);
      searchReg = getSearchRegExp(e);
    }, []);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const getText = (item: any) => {
      switch (typeof item) {
        case "object":
          if (props.displayId !== undefined) {
            return item[props.displayId];
          } else {
            return item.text;
          }
        default:
          return item;
      }
    };

    const getValue = (item: any) => {
      switch (typeof item) {
        case "object":
          if (props.valueId !== undefined) {
            return item[props.valueId];
          } else {
            return item.text;
          }
        default:
          return item;
      }
    };

    const selectedValue = () => {
      if (selectedIdx === undefined) {
        return placeholder;
      } else {
        return getText(props.data && props.data[selectedIdx]);
      }
    };

    useEffect(() => {
      if (
        props.select === undefined &&
        props.value === undefined &&
        selectedIdx !== undefined
      ) {
        setSelectedIdx(undefined);
        setClear(false);
      } else {
        let idx = undefined;
        switch (selectType) {
          case "select":
            setSelectedIdx(props.select as number);
            break;
          case "id":
            if (props.value) {
              if (props.valueId) {
                idx = props.data?.findIndex(
                  item => item[props.valueId!] === props.value
                );
              } else idx = props.data?.findIndex(item => item === props.value);
            } else {
              idx = props.data?.findIndex(
                value =>
                  (value as any)[props.selectId as string] === props.select
              );
            }
            if (idx > -1) {
              setSelectedIdx(idx);
            } else {
              setSelectedIdx(undefined);
            }
            break;
          default:
            props.data.findIndex(
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              value => (value as any)[props.selectId as string] === props.select
            );
            // setSelected(props.select as Array<number>);
            break;
        }
      }
    }, [props.select, props.data, props.value]);

    return (
      <SelectWrapper size={size} ref={selectWrapperRef}>
        <SelectHidden>
          {props.data?.map((item, idx) => (
            <option key={idx} value={getText(item)}>
              {getText(item)}
            </option>
          ))}
        </SelectHidden>
        {props.dropStyle ? (
          <Select2 width="50px">
            <Selection>
              <Select2Selection
                border="0px"
                disable={disable}
                onClick={toggleHandler}
              >
                {isClear ? (
                  clear ? (
                    <ClearIcon onClick={clearHandler} />
                  ) : (
                    ""
                  )
                ) : (
                  ""
                )}
                <Select2Value
                  style={
                    props.listDropStyle
                      ? { fontSize: "12px" }
                      : { fontSize: "10px" }
                  }
                  border="0px"
                  padLeft="0px"
                  padRight="0px"
                  line="0px"
                  width="auto"
                  height="0"
                  active={isActive}
                  error={props.error}
                  selected={selectedIdx !== undefined}
                >
                  {selectedValue()}
                </Select2Value>
                <Select2Arrow
                  style={
                    props.dropStyle2
                      ? {
                          backgroundPosition: "7px",
                          width: "21px",
                        }
                      : props.activityDropStyle
                      ? {
                          backgroundPosition: "3px",
                          width: "13px",
                        }
                      : { backgroundPosition: "10px", width: "25px" }
                  }
                  // dropBackground="/images/icon/dropdown_small.svg"
                  right="0"
                  height="5px"
                  backPosition="0px"
                  width="0px"
                  top="-3px"
                  active={isActive}
                ></Select2Arrow>
              </Select2Selection>
            </Selection>
            {isActive ? (
              <DropDownWapper
                style={
                  props.dropStyle2
                    ? { width: "85px" }
                    : props.listDropStyle
                    ? { width: "140px" }
                    : {}
                }
                width="60px"
                top="13px"
              >
                {search ? (
                  <SelectSearch ref={selectSearchRef}>
                    <InputText
                      type="text"
                      change={searchHandler}
                      value={searchValue}
                      placeholder="검색어 입력"
                    />
                  </SelectSearch>
                ) : (
                  ""
                )}
                <OptionWrapper>
                  {props.data?.map((item, idx) =>
                    searchReg.test(getText(item)) ? (
                      <OptionItem
                        key={idx}
                        value={getText(item)}
                        active={selectedIdx === idx}
                        onClick={changeSelected.bind(null, idx)}
                      >
                        {getText(item)}
                      </OptionItem>
                    ) : (
                      ""
                    )
                  )}
                </OptionWrapper>
              </DropDownWapper>
            ) : (
              ""
            )}
          </Select2>
        ) : (
          <Select2>
            <Selection>
              <Select2Selection
                style={
                  props.activityDropStyle
                    ? {
                        width: 63,
                        height: 18,
                      }
                    : props.categorySelect
                    ? { height: 18 }
                    : {}
                }
                disable={disable}
                onClick={toggleHandler}
              >
                {isClear ? (
                  clear ? (
                    <ClearIcon onClick={clearHandler} />
                  ) : (
                    ""
                  )
                ) : (
                  ""
                )}
                <Select2Value
                  style={
                    props.activityDropStyle || props.categorySelect
                      ? {
                          fontSize: "10px",
                        }
                      : { fontSize: "12px" }
                  }
                  padLeft={`${props.activityDropStyle ? "15px" : "10px"}`}
                  padRight={`${props.activityDropStyle ? "0px" : "87px"}`}
                  border="0px"
                  line="0px"
                  width="auto"
                  height="0"
                  active={isActive}
                  selected={selectedIdx !== undefined}
                >
                  {selectedValue()}
                </Select2Value>
                <Select2Arrow
                  style={
                    props.activityDropStyle
                      ? {
                          backgroundPosition: "3px",
                          width: "13px",
                        }
                      : { width: "15px", backgroundPosition: "4px" }
                  }
                  active={isActive}
                ></Select2Arrow>
              </Select2Selection>
            </Selection>
            {isActive ? (
              <DropDownWapper
                style={
                  props.listDropStyle
                    ? { width: "100px" }
                    : props.activityDropStyle
                    ? { top: "20px" }
                    : props.categorySelect
                    ? { top: 20, width: "143px" }
                    : {}
                }
                // top="20px"
              >
                {search ? (
                  <SelectSearch ref={selectSearchRef}>
                    <InputText
                      type="text"
                      change={searchHandler}
                      value={searchValue}
                      placeholder="검색어 입력"
                    />
                  </SelectSearch>
                ) : (
                  ""
                )}
                <OptionWrapper>
                  {props.data?.map((item, idx) =>
                    searchReg.test(getText(item)) ? (
                      <OptionItem
                        key={idx}
                        value={getText(item)}
                        active={selectedIdx === idx}
                        onClick={changeSelected.bind(null, idx)}
                      >
                        {getText(item)}
                      </OptionItem>
                    ) : (
                      ""
                    )
                  )}
                </OptionWrapper>
              </DropDownWapper>
            ) : (
              ""
            )}
          </Select2>
        )}
      </SelectWrapper>
    );
  }
);
export default React.memo(SelectBox);

export interface IUiSelectBoxProps<T> {
  id: string;
  displayId?: string;
  selectType?: "select" | "id";
  selectId?: string;
  select?: string | number;
  size?: Size;
  placeholder?: string;
  disable?: boolean;
  search?: boolean;
  multiTitle?: string;
  dropStyle?: boolean;
  dropStyle2?: boolean;
  data: Array<T>;
  isClear?: boolean;
  valid?: IValid<string | number | undefined>;
  init?: string | number;
  defaultValue?: boolean;
  value?: string | number;
  onChange?: (selected: any) => Promise<void> | void | Promise<string> | string;
  activityDropStyle?: boolean;
}

export function UiSelectBox<T>(props: IUiSelectBoxProps<T>): JSX.Element {
  const { selectValue, changeValue } = useSelectBox(
    props.id,
    props.valid,
    props.init
  );
  return (
    <SelectBox
      {...props}
      select={selectValue}
      change={changeValue as (value?: number, keyname?: string) => void}
      changeId={changeValue as (value?: string, keyname?: string) => void}
      onChange={props.onChange}
    />
  );
}
