import { IUseChangeParam } from "commons/hook/useInput";
import useTextArea, { IUseTextArea } from "commons/hook/useTextArea";
import React, { RefObject, useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { Size } from "styles/styleds";

const TextArea = styled.textarea<{ size?: { width?: Size; height?: string } }>`
  padding: 10px;
  width: ${props =>
    props.size && props.size.width ? props.size.width : "100%"};
  height: ${props =>
    props.size && props.size.height ? props.size.height : "300px"};
  font: inherit;
  font-size: 12px;
  border: 1px solid var(--border-primary);
  border-radius: 4px;
  resize: none;
  box-sizing: border-box;
  &:focus {
    border-color: var(--border-focus);
  }

  /* &:hover {
    border-color: var(--border-hover);
  } */
  &:-moz-read-only {
    border-color: var(--primary);
    background-color: var(--bg-form);
    color: var(--font-primary);
  }
  &:read-only,
  &:disabled,
  &.is-disabled {
    border-color: var(--border-hover);
    background-color: var(--bg-table-head);
    color: var(--font-disabled);
    cursor: not-allowed;
  }
`;

interface ITextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  inputSize?: string;
  target?: RefObject<HTMLTextAreaElement>;
  refTarget?: RefObject<HTMLTextAreaElement>;
  valid?: {
    required?: boolean;
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    emoji?: boolean;
  };
  change?: (value: string, id?: string) => void;
  next?: (value: string) => void;
  checkValid?: (value: boolean) => void;
  size?: { width?: string; height?: string };
}

const InputTextArea = (props: ITextAreaProps): JSX.Element => {
  const [prev, setPrev] = useState<NodeJS.Timeout>();
  const stepChangeHandler = useCallback(
    (value: IUseChangeParam) => {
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
    },
    [prev]
  );
  const inputobj: IUseTextArea = useTextArea<HTMLTextAreaElement>({
    id: props.id,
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
    <TextArea
      ref={props.refTarget}
      disabled={props.disabled}
      id={inputobj.id}
      placeholder={inputobj.placeholder}
      defaultValue={inputobj.value}
      onChange={inputobj.onChange}
      onBlur={inputobj.onBlur}
      className={props.className}
      onKeyPress={inputobj.onKeyPress}
      readOnly={props.readOnly}
    />
  );
};

export default React.memo(InputTextArea);
