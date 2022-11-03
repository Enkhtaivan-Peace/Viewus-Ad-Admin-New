import Postcode from "@actbase/react-daum-postcode";
import AbsPopup from "commons/popup/display/AbsPopup";
import { useClosePopup } from "commons/popup/store/absPopupHook";
import { rdxSetPopupData } from "commons/popup/store/popupR";
import React from "react";
import { useDispatch } from "react-redux";
import { PopupType } from "../PopupType";

interface IResDaumPostData {
  address: string;
  addressEnglish: string;
  addressType: string;
  apartment: string;
  autoJibunAddress: string;
  autoJibunAddressEnglish: string;
  autoRoadAddress: string;
  autoRoadAddressEnglish: string;
  bcode: string;
  bname: string;
  bname1: string;
  bname1English: string;
  bname2: string;
  bname2English: string;
  bnameEnglish: string;
  buildingCode: string;
  buildingName: string;
  hname: string;
  jibunAddress: string;
  jibunAddressEnglish: string;
  noSelected: string;
  postcode: string;
  postcode1: string;
  postcode2: string;
  postcodeSeq: string;
  query: string;
  roadAddress: string;
  roadAddressEnglish: string;
  roadname: string;
  roadnameCode: string;
  roadnameEnglish: string;
  sido: string;
  sidoEnglish: string;
  sigungu: string;
  sigunguCode: string;
  sigunguEnglish: string;
  userLanguageType: string;
  userSelectedType: string;
  zonecode: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DaumPostCode = (props: any): JSX.Element => {
  const { close } = useClosePopup(PopupType.POSTCODE);
  const dispatch = useDispatch();

  const handleComplete = (data: IResDaumPostData) => {
    let fullAddress = data.address;
    let extraAddress = "";

    if (data.addressType === "R") {
      if (data.bname !== "") {
        extraAddress += data.bname;
      }
      if (data.buildingName !== "") {
        extraAddress +=
          extraAddress !== "" ? `, ${data.buildingName}` : data.buildingName;
      }
      fullAddress += extraAddress !== "" ? ` (${extraAddress})` : "";
    } // e.g. '서울 성동구 왕십리로2길 20 (성수동1가)'
    props.data.data.addressChange(fullAddress);
    props.data.data.zoneChange(data.zonecode);

    const datas = { fullAddress: fullAddress, zoneCode: data.zonecode };
    dispatch(rdxSetPopupData({ type: PopupType.POSTCODE, value: datas }));
    close();
  };

  return (
    <AbsPopup type={PopupType.POSTCODE}>
      <Postcode
        jsOptions={{ animation: false }}
        onSelected={handleComplete}
        {...props}
      />
    </AbsPopup>
  );
};

export default DaumPostCode;
