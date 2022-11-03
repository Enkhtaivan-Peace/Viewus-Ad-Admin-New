import useInput, {
  InputType,
  IUseChangeParam,
  IUseInput,
} from "commons/hook/useInput";
import { useInputText } from "commons/ui/useUihook";
import { IValid, useValid } from "commons/ui/useValid";
import React, { FormEvent, RefObject, useEffect, useState } from "react";
import { Input } from "styles/components";

interface IProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id?: string;
  type?: InputType;
  placeholder?: string;
  value?: string | undefined;
  inputSize?: string;
  target?: RefObject<HTMLInputElement>;
  refTarget?: RefObject<HTMLInputElement>;
  change?: (value: string, id?: string) => void;
  next?: (value: string) => void;
  styleType?: string;
  shape?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onInput?: React.ChangeEventHandler<HTMLInputElement>;
}

// TODO: InputText type에 text 디폴트로 설정 필요

function InputText(props: IProps): JSX.Element {
  const [prev, setPrev] = useState<NodeJS.Timeout>();
  const stepChangeHandler = (value: IUseChangeParam) => {
    if (prev !== undefined) {
      clearTimeout(prev);
    }
    if (value.type === "next") {
      if (props.change) {
        props.change(value.value as string, value.id);
      }
    } else {
      const st = setTimeout(() => {
        if (props.change) {
          props.change(value.value as string, value.id);
        }
        setPrev(undefined);
      }, 300);
      setPrev(st);
    }
  };
  const inputobj: IUseInput = useInput<HTMLInputElement>({
    id: props.id,
    type: props.type,
    placeholder: props.placeholder,
    initalValue: props.value,
    target: props.target,
    onChangeHandler: stepChangeHandler,
    next: props.next,
  });

  useEffect(() => {
    if (props.value !== inputobj.value) {
      if (inputobj.setValue) {
        inputobj.setValue(props.value as string);
      }
    }
  }, [props.value]);
  return (
    <Input
      ref={props.refTarget}
      disabled={props.disabled}
      id={inputobj.id}
      type={inputobj.type}
      placeholder={inputobj.placeholder}
      value={inputobj.value}
      onChange={inputobj.onChange}
      onBlur={props.onBlur ? props.onBlur : inputobj.onBlur}
      className={props.className}
      onKeyPress={inputobj.onKeyPress}
      readOnly={props.readOnly}
      inputSize={props.inputSize}
      maxLength={props.maxLength}
      onWheel={e => e.currentTarget.blur()}
      styleType={props.styleType}
      shape={props.shape}
      onInput={props.onInput}
    />
  );
}
export default React.memo(InputText);

interface IValidProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id?: string;
  type?: InputType;
  placeholder?: string;
  value?: string;
  inputSize?: string;
  target?: RefObject<HTMLInputElement>;
  refTarget?: RefObject<HTMLInputElement>;
  change?: (value: string, id?: string) => void;
  next?: (value: string) => void;

  valid?: IValid<string>;
  checkValid?: (value: boolean) => void;
}

export function ValidInputText(props: IValidProps): JSX.Element {
  const { validValue, changeValue } = useValid(
    props.id ? props.id : `InputText${Math.random()}`,
    props.valid,
    (value?: string) => {
      if (props.change) {
        props.change(value!, props.id);
      }
      if (props.checkValid) {
        props.checkValid(validValue!);
      }
    },
    props.value
  );
  return (
    <InputText
      id={props.id}
      type={props.type}
      placeholder={props.placeholder}
      target={props.target}
      refTarget={props.refTarget}
      inputSize={props.inputSize}
      disabled={props.disabled}
      readOnly={props.readOnly}
      maxLength={props.maxLength}
      className={props.className}
      change={changeValue}
      value={props.value}
      onChange={props.onChange}
    />
  );
}

interface IUiProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  type?: InputType;
  placeholder?: string;
  target?: RefObject<HTMLInputElement>;
  refTarget?: RefObject<HTMLInputElement>;
  inputSize?: string;
  valid: IValid<string>;
  onBlur?: (event: FormEvent) => boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onInput?: (e: FormEvent) => void;
}

export function UiInputText(props: IUiProps): JSX.Element {
  const { inputTextValue, changeValue } = useInputText(props.id, props.valid);
  return (
    <InputText
      id={props.id}
      type={props.type}
      placeholder={props.placeholder}
      target={props.target}
      refTarget={props.refTarget}
      inputSize={props.inputSize}
      disabled={props.disabled}
      readOnly={props.readOnly}
      maxLength={props.maxLength}
      className={props.className}
      change={changeValue}
      value={inputTextValue ? inputTextValue : undefined}
      onBlur={props.onBlur}
      onChange={props.onChange}
      onInput={props.onInput}
    />
  );
}
