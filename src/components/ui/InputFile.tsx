import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "components/ComponentsType";
import React, { useCallback, useRef } from "react";
import Button from "./Button";
import InputText from "./InputText";

export interface IInputFileProps {
  id?: string;
  filename: string;
  accept?: string;
  change?: (filename: string, filetype: string, imageData: string) => void;
  buttonText?: string;
  type?: string;
}

function InputFile(props: IInputFileProps): JSX.Element {
  const id = props.id === undefined ? "inputfile" : props.id;
  const inputfile = useRef<HTMLInputElement>(null);
  const changeImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const imageFile = e.target.files[0];
      const image = new Image();
      const canvas = document.createElement("canvas");
      image.src = URL.createObjectURL(imageFile);
      image.onload = () => {
        canvas.width = image.width;
        canvas.height = image.height;
        canvas
          .getContext("2d")
          ?.drawImage(image, 0, 0, image.width, image.height);
        const dataURL = canvas.toDataURL(imageFile.type, 1);
        if (props.change) {
          const imageType = imageFile.type.split("/").pop();
          props.change(imageFile.name, imageType as string, dataURL);
        }
      };
    }
  };
  const clickHandler = useCallback(() => {
    if (inputfile.current) {
      inputfile.current.click();
    }
  }, []);
  return (
    <>
      <input
        type="file"
        ref={inputfile}
        id={id}
        accept={props.accept ? props.accept : ".gif, .jpg, .png"}
        style={{ visibility: "hidden", width: "0px" }}
        onChange={changeImageFile}
      />
      <InputText id="filetext" value={props.filename} disabled={true} />
      {props.type && props.type === "ICON" ? (
        <Button
          title="등록"
          onClick={clickHandler}
          btnSize={ButtonSize.XSM}
          iconName={ButtonIcon.MEMO}
          iconPosition="center"
          color={ButtonColor.WHITE}
          kinds={ButtonType.BORDER}
          thin
        />
      ) : (
        <Button
          text={props.buttonText ? props.buttonText : "등록"}
          onClick={clickHandler}
          btnSize={ButtonSize.XSM}
        />
      )}
    </>
  );
}
export default InputFile;
