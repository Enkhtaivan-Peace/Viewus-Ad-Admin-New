import React, {
  useState,
  ChangeEventHandler,
  RefObject,
  KeyboardEventHandler,
  FocusEventHandler,
} from "react";

/**
 * input 에 입력된 값 과 onChange 그리고 onKeyPress 가 설정되어있음
 * enter 키 입력시 이동시키기 위한 처리가 되어있음
 * value
 */
export interface IUseInput {
  /** 고유값 */
  id?: string;
  /** 텍스트 값 */
  value?: string;
  /** 체크박스 값 */
  checked?: boolean;
  /** 가이드 텍스트 */
  placeholder?: string;
  /** 인풋 타입 */
  type?: InputType;
  /** 변경 되었을때 */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** 키가 눌렸을때 */
  onKeyPress?: KeyboardEventHandler<HTMLInputElement>;
  /** 포커스 잃었을때 */
  onBlur?: FocusEventHandler<HTMLElement>;
  /** 체크박스가 체크 되었을때 */
  setChecked?: React.Dispatch<React.SetStateAction<boolean>>;
  /** 내부 값 직접 변경 함수 */
  setValue?: React.Dispatch<React.SetStateAction<string>>;
}

export type InputType =
  | "text"
  | "number"
  | "search"
  | "email"
  | "tel"
  | "password"
  | "checkbox"
  | "file";

export interface IUseChangeParam {
  id?: string;
  key?: number;
  value?: string;
  type?: "change" | "next";
  checked?: boolean;
  file?: Blob;
  setChecked?: React.Dispatch<React.SetStateAction<boolean>>;
  setValue?: React.Dispatch<React.SetStateAction<string>>;
}

export interface IUseParam<T extends HTMLElement> {
  id?: string;
  key?: number;
  initalValue?: string;
  initalChecked?: boolean;
  placeholder?: string;
  type?: InputType;
  target?: RefObject<T>;
  onChangeHandler?: (value: IUseChangeParam) => Promise<void> | void;
  onFocusOut?: (value: IUseChangeParam) => Promise<void> | void;
  next?: (value: string, id?: string) => Promise<void> | void;
}

/**
 * keyboard event 중 enter 가 입력되면 passwordRef 로 이동
 * @param initalValue string 초기값 설정
 * @param target RefObject<T> Enter가 입력될시 input 이면 이동 button 이면 클릭할 타겟
 * @param placeholder 기본 가이드 텍스트
 * @returns IUseInput
 */
function useInput<T extends HTMLElement>({
  id = "",
  key = -1,
  initalValue = "",
  initalChecked = false,
  placeholder = "",
  type = "text",
  target = undefined,
  onChangeHandler = undefined,
  onFocusOut = undefined,
  next = undefined,
}: IUseParam<T>): IUseInput {
  const [value, setValue] = useState(initalValue);
  const [checked, setChecked] = useState(initalChecked);

  let onChange: ChangeEventHandler<HTMLInputElement>;

  // 타입에 따른 useInput return 값
  switch (type) {
    case "text":
    case "number":
    case "search":
    case "email":
    case "tel":
    case "password": {
      onChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const {
          target: { value },
        } = e;
        setValue(value);
        if (onChangeHandler) {
          onChangeHandler({
            id: id,
            key: key,
            value: value,
            type: "change",
            setValue: setValue,
          });
        }
      };
      const onKeyPress = (e: React.KeyboardEvent): void => {
        if (e.key === "Enter") {
          if (onChangeHandler) {
            onChangeHandler({
              id: id,
              key: key,
              value: value,
              type: "next",
              setValue: setValue,
            });
          }
          if (next !== undefined) {
            next(value, id);
          } else if (target) {
            target?.current?.focus();
          }
        }
      };
      if (id !== "" && onFocusOut !== undefined) {
        const onBlur = (e: React.FocusEvent<HTMLInputElement>): void => {
          const {
            target: { value },
          } = e;
          onFocusOut({
            id: id,
            key: key,
            value: value,
            setValue: setValue,
          });
        };
        return {
          value,
          placeholder,
          type,
          onChange,
          onKeyPress,
          onBlur,
          setValue,
        };
      } else {
        return { value, placeholder, type, onChange, onKeyPress, setValue };
      }
    }
    case "checkbox":
      onChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const {
          target: { checked },
        } = e;
        setChecked(checked);
        if (onChangeHandler) {
          onChangeHandler({
            key: key,
            checked: checked,
            setChecked: setChecked,
          });
        }
      };
      return { checked, type, onChange, setChecked, setValue };
    case "file":
      onChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const {
          target: { files },
        } = e;

        if (onChangeHandler) {
          if (files) {
            onChangeHandler({ file: files[0] });
          }
        }
      };
      return { checked, type, onChange, setChecked, setValue };
    default:
      onChange = (): void => {
        if (onChangeHandler) {
          onChangeHandler({});
        }
      };
      return { setValue };
  }
}
export default useInput;

export interface IUseInputRef<T extends HTMLElement> extends IUseInput {
  inputRef?: RefObject<T>;
}

export interface IUserParamRef<T extends HTMLElement, Z extends HTMLElement>
  extends IUseParam<T> {
  inputRef?: RefObject<Z>;
}

export function useInputRef<T extends HTMLElement, Z extends HTMLElement>({
  id = "",
  initalValue = "",
  placeholder = "",
  type = undefined,
  inputRef = undefined,
  target = undefined,
  onFocusOut = undefined,
  next = undefined,
}: IUserParamRef<T, Z>): IUseInputRef<Z> {
  const [value, setValue] = useState(initalValue);

  const onChange: ChangeEventHandler<HTMLInputElement> = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const {
      target: { value },
    } = e;
    setValue(value);
  };
  const onKeyPress: KeyboardEventHandler<HTMLInputElement> = async (
    e: React.KeyboardEvent
  ): Promise<void> => {
    if (e.key === "Enter" && target) {
      if (next !== undefined) {
        next(id);
      } else {
        target?.current?.focus();
      }
    }
  };
  if (id !== "" && onFocusOut) {
    const onBlur: FocusEventHandler<HTMLInputElement> = async (
      e: React.ChangeEvent<HTMLInputElement>
    ): Promise<void> => {
      const {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        target: { value },
      } = e;
      onFocusOut({
        id: id,
        value: value,
        setValue: setValue,
      });
    };
    return {
      id,
      value,
      placeholder,
      type,
      inputRef,
      onChange,
      onKeyPress,
      onBlur,
    };
  } else {
    return {
      id,
      value,
      placeholder,
      type,
      inputRef,
      onChange,
      onKeyPress,
    };
  }
}
