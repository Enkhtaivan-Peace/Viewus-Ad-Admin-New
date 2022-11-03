import React, {
  useState,
  ChangeEventHandler,
  RefObject,
  KeyboardEventHandler,
  FocusEventHandler,
} from "react";

/**
 * TextArea 에 입력된 값 과 onChange 그리고 onKeyPress 가 설정되어있음
 * enter 키 입력시 이동시키기 위한 처리가 되어있음
 * value
 */
export interface IUseTextArea {
  id?: string;
  value?: string;
  checked?: boolean;
  placeholder?: string;
  type?: string;
  onChange?: ChangeEventHandler<HTMLTextAreaElement>;
  onKeyPress?: KeyboardEventHandler<HTMLTextAreaElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
  setChecked?: React.Dispatch<React.SetStateAction<boolean>>;
  setValue?: React.Dispatch<React.SetStateAction<string>>;
}

export interface IUseChangeParam {
  id?: string;
  key?: number;
  value?: string;
  setValue?: React.Dispatch<React.SetStateAction<string>>;
}

export interface IUseParam<T extends HTMLElement> {
  id?: string;
  key?: number;
  initalValue?: string;
  initalChecked?: boolean;
  placeholder?: string;
  type?: string;
  target?: RefObject<T>;
  onChangeHandler?: (value: IUseChangeParam) => Promise<void> | void;
  onFocusOut?: (value: IUseChangeParam) => Promise<void> | void;
  next?: (value: string, id?: string) => Promise<void> | void;
}

/**
 * keyboard event 중 enter 가 입력되면 passwordRef 로 이동
 * @param initalValue string 초기값 설정
 * @param target RefObject<T> Enter가 입력될시 TextArea 이면 이동 button 이면 클릭할 타겟
 * @param placeholder 기본 가이드 텍스트
 * @returns IUseTextArea
 */
function useTextArea<T extends HTMLElement>({
  id = "",
  key = -1,
  initalValue = "",
  placeholder = "",
  target = undefined,
  onChangeHandler = undefined,
  onFocusOut = undefined,
  next = undefined,
}: IUseParam<T>): IUseTextArea {
  const [value, setValue] = useState(initalValue);

  const onChange: ChangeEventHandler<HTMLTextAreaElement> = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    const {
      target: { value },
    } = e;
    setValue(value);
    if (onChangeHandler) {
      onChangeHandler({
        id: id,
        key: key,
        value: value,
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
    const onBlur = (e: React.FocusEvent<HTMLTextAreaElement>): void => {
      const {
        target: { value },
      } = e;

      console.log(value);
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
      onChange,
      onKeyPress,
      onBlur,
      setValue,
    };
  } else {
    return { value, placeholder, onChange, onKeyPress, setValue };
  }
}

export default useTextArea;

export interface IUseTextAreaRef<T extends HTMLElement> extends IUseTextArea {
  TextAreaRef?: RefObject<T>;
}

export interface IUserParamRef<T extends HTMLElement, Z extends HTMLElement>
  extends IUseParam<T> {
  TextAreaRef?: RefObject<Z>;
}

export function useTextAreaRef<T extends HTMLElement, Z extends HTMLElement>({
  id = "",
  initalValue = "",
  placeholder = "",
  TextAreaRef = undefined,
  target = undefined,
  onFocusOut = undefined,
  next = undefined,
}: IUserParamRef<T, Z>): IUseTextAreaRef<Z> {
  const [value, setValue] = useState(initalValue);

  const onChange: ChangeEventHandler<HTMLTextAreaElement> = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    const {
      target: { value },
    } = e;
    setValue(value);
  };
  const onKeyPress: KeyboardEventHandler<HTMLTextAreaElement> = async (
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
    const onBlur: FocusEventHandler<HTMLTextAreaElement> = async (
      e: React.ChangeEvent<HTMLTextAreaElement>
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
      TextAreaRef,
      onChange,
      onKeyPress,
      onBlur,
    };
  } else {
    return {
      id,
      value,
      placeholder,
      TextAreaRef,
      onChange,
      onKeyPress,
    };
  }
}
