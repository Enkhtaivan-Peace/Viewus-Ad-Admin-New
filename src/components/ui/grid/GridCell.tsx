import { IGrideCell } from "commons/ui/grid/GridVo";
import { useGridCheckBox } from "commons/ui/useGrid";
import React from "react";
import { useNavigate } from "react-router-dom";
import { CellLink } from "styles/components";
import Button from "../Button";
import CheckBox from "../CheckBox";

/**
 * 체크박스 셀
 * @param props
 * @returns
 */
export function GridCheckCell(props: IGrideCell<[boolean]>): JSX.Element {
  const change = (value: boolean) => {
    props.change(props.position, [value]);
  };
  return (
    <>
      {props.data.map((item, idx) => (
        <CheckBox
          key={idx}
          onlyBox
          name="grideCheckbox"
          change={change}
          value={item}
        />
      ))}
    </>
  );
}

/**
 * 체크박스 셀
 * @param props
 * @returns
 */
export function GridUiCheckCell(
  props: IGrideCell<[string, boolean]>
): JSX.Element {
  const { checkValue, changeCheck } = useGridCheckBox(
    props.data[0],
    false,
    (value: boolean) => {
      props.change(props.position, [props.data[0], value]);
    }
  );
  return (
    <>
      <CheckBox
        onlyBox
        name="grideCheckbox"
        change={changeCheck}
        value={checkValue}
      />
    </>
  );
}

export function GridLinkCell(props: IGrideCell<string[]>): JSX.Element {
  if (props.link) {
    const index =
      typeof props.link.paramidx === "number"
        ? [props.link.paramidx]
        : props.link.paramidx;
    const link = `${props.link?.url}/${index
      .map(i => props.data[i])
      .join("/")}`;
    return (
      <>
        <CellLink
          to={link}
          target={props.link.target ? props.link.target : "_self"}
        >
          {props.data[props.link.text ? props.link.text : 0]}
        </CellLink>
      </>
    );
  } else {
    return <></>;
  }
}

export function GridButtonCell(props: IGrideCell<string[]>): JSX.Element {
  const navigate = useNavigate();
  const onClickHandler = () => {
    switch (props.buttonOption?.eventType) {
      case "link":
        if (props.buttonOption?.link) {
          const index =
            typeof props.buttonOption.link.paramidx === "number"
              ? [props.buttonOption.link.paramidx]
              : props.buttonOption.link.paramidx;
          const link = `${props.buttonOption.link?.url}/${index
            .map((i: any) => props.data[i])
            .join("/")}`;
          navigate(link);
        }
        break;
      case "delete":
        //TODO: Delete 구현
        console.log("delete");
        break;
      case "popup":
        //TODO: Popup 구현
        console.log("popup");

        break;
      default:
        if (props.buttonOption?.change) {
          props.buttonOption.change();
        }
        break;
    }
  };
  return <Button {...props.buttonOption} onClick={onClickHandler} />;
}
