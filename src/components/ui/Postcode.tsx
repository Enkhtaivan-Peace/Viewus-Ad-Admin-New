import { useInputText } from "commons/ui/useUihook";
import { ButtonSize } from "components/ComponentsType";
import { usePostCodePopup } from "components/popup/popupHook";

import React from "react";
import styled from "styled-components";
import { ElementGroup } from "styles/components";
import Button from "./Button";
import InputText, { UiInputText } from "./InputText";
import { UiPostCodeType } from "./uiVo";

const AddressWrap = styled.div`
  & {
    > input {
      width: 400px;
    }
  }
`;

export interface IPostCodeData {
  zoneCode?: string;
  fullAddress?: string;
  addressDetail?: string;
}

interface IPostcodeProps {
  id: string;
  getValue?: (data: IPostCodeData) => void;
  setValue?: {
    zoneCode?: string;
    fullAddress?: string;
    addressDetail?: string;
  };
}

const AddressDetail = (props: IPostcodeProps): JSX.Element => {
  return (
    <AddressWrap>
      <UiInputText
        id={`${props.id}${UiPostCodeType.AddressDetail}`}
        placeholder="상세 주소 입력"
        valid={{
          required: true,
        }}
      />
    </AddressWrap>
  );
};

export const DaumPostCodeForm = (props: IPostcodePropsEx): JSX.Element => {
  const { postcode } = usePostCodePopup();
  const setZoneCode = useInputText(`${props.id}${UiPostCodeType.ZoneCode}`, {
    required: true,
  });
  const setFullAddress = useInputText(
    `${props.id}${UiPostCodeType.FullAddress}`,
    {
      required: true,
    }
  );

  const openPostCode = async () => {
    postcode(
      {
        zoneChange: setZoneCode.changeValue,
        addressChange: setFullAddress.changeValue,
      },
      () => {
        console.log("postcode");
      }
    );
  };
  return (
    <>
      <ElementGroup.Row>
        <InputText
          value={setZoneCode.inputTextValue || ""}
          placeholder="우편번호"
          readOnly
        />
        <Button
          text="주소 검색"
          btnSize={ButtonSize.XSM}
          onClick={openPostCode}
        />
      </ElementGroup.Row>
      <AddressWrap>
        <InputText
          value={setFullAddress.inputTextValue || ""}
          placeholder="도로명 주소"
          readOnly
        />
      </AddressWrap>
    </>
  );
};

interface IPostcodePropsEx extends IPostcodeProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

const Postcode = (props: IPostcodePropsEx): JSX.Element => {
  return (
    <ElementGroup.Col flexAlign="start">
      <DaumPostCodeForm {...props} />
      <AddressDetail
        id={props.id}
        getValue={props.getValue}
        setValue={props.setValue}
      />
    </ElementGroup.Col>
  );
};

export default React.memo(Postcode);
