import React, { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IUseChangeParam } from "commons/hook/useInput";
import useAuth from "./store/authHook";
import styled from "styled-components";
import { isTokenExpired, parseToken } from "utils/token_utils";
import { UiInputText } from "components/ui/InputText";
import { ValidType } from "commons/ui/useValid";
import Button from "components/ui/Button";
import { useSelector } from "react-redux";
import { useSelectorEq } from "commons/store/common";
export const AdminContent = styled.div`
  width: 100%;
  height: 100%;
`;
export const AdContent = styled.div`
  display: grid;
  justify-content: center;
  align-items: center;
  align-content: center;
  width: 100%;
  height: 100%;
  font-family: ArchivoItalic;
`;
export const Add = styled.span`
  font-style: normal;
  font-weight: 700;
  font-size: 120px;
  line-height: 182px;
  color: #000000;
  margin-left: 8.4px;
`;
export const ImgAD = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 6.18rem;
`;
export const FormStyled = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;

  button {
    margin-top: 20px;
  }
`;

function Login(): JSX.Element {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loginErr, setLoginErr] = useState<boolean>(false);
  const { email, password } = useSelectorEq((state: any) => state.ui.inputText);
  const token = localStorage.getItem("access_token");
  const access_token = parseToken(token);
  const isExpired = isTokenExpired(access_token);

  const submitHandler = useCallback(async (e: any) => {
    e.preventDefault();
    console.log(email, password);
    if (email && password) {
      const resultCode = await login(email, password);
      if (resultCode === 200) {
        navigate("/content");
      } else {
        setLoginErr(true);
      }
    }
  }, []);

  // const loginFields = useMemo(
  //   () => [
  //     {
  //       id: "id",
  //       label: "이메일",
  //       name: "email",
  //       inputType: "text",
  //       required: true,
  //       setValue: onChangeInputVal,
  //     },
  //     {
  //       id: "password",
  //       label: "비밀번호",
  //       name: "password",
  //       inputType: "password",
  //       required: true,
  //       setValue: onChangeInputVal,
  //     },
  //   ],
  //   []
  // );

  return (
    <AdminContent>
      <AdContent>
        <ImgAD>
          <img
            width="401"
            height="75"
            src="./images/viewUs.png"
            alt="login image"
          />
          <Add> ADs</Add>
        </ImgAD>
        <FormStyled onSubmit={submitHandler}>
          <UiInputText
            id={"email"}
            valid={{
              type: ValidType.EMAIL,
              // required: true,
              // message: "wrong email",
            }}
          />
          <UiInputText
            id={"password"}
            valid={{
              type: ValidType.PASSWORD,
              // required: true,
              // message: "wrong password",
              // min: 4,
              // max: 8,
              // minLength: 4,
              // maxLength: 8,
            }}
          />
          <Button text="login" onClick={submitHandler} />
        </FormStyled>
      </AdContent>
    </AdminContent>
  );
}
export default Login;
