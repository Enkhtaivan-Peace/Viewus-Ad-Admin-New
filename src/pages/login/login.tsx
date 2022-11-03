import React, { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "./store/authHook";
import styled from "styled-components";
import { isTokenExpired, parseToken } from "utils/token_utils";
import { UiInputText } from "components/ui/InputText";
import { ValidType } from "commons/ui/useValid";
import Button from "components/ui/Button";
import { useSelectorEq } from "commons/store/common";
import { Text } from "styles/components";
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
`;
export const FormRow = styled.div`
  display: flex;
  justify-content: center;
  label {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    width: 30%;
    padding-right: 20px;
  }
  input {
    width: 300px;
    height: 50px;
  }
  button {
    width: 300px;
    height: 50px;
    background-color: var(--font-deals-hightLight);
    margin-top: 20px;
    margin-right: 0;
    border: none;
    :hover,
    :focus {
      background-color: "#cd1133" !important;
    }
  }
`;

function Login(): JSX.Element {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loginErr, setLoginErr] = useState<string>("");
  const { email, password } = useSelectorEq((state: any) => state.ui.inputText);
  const token = localStorage.getItem("access_token");
  const access_token = parseToken(token);
  const isExpired = isTokenExpired(access_token);

  const submitHandler = useCallback(
    async (e: any) => {
      e.preventDefault();
      console.log(email, password);
      if (email && password) {
        const resultCode = await login(email, password);
        if (resultCode === 200) {
          setLoginErr("");
          navigate("/content");
        } else {
          setLoginErr("이메일 또는 비밀번호를 다시 확인 해주세요.");
        }
      }
      if (!email && !password)
        setLoginErr("이메일 또는 비밀번호를 다시 확인 해주세요.");
    },
    [email, password]
  );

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
          <FormRow>
            <label>이메일</label>
            <UiInputText
              id={"email"}
              valid={{
                type: ValidType.EMAIL,
                required: true,
                message: "이메일 또는 비밀번호를 다시 확인 해주세요.",
              }}
            />
          </FormRow>
          <FormRow>
            <label>비밀번호</label>
            <UiInputText
              id={"password"}
              valid={{
                type: ValidType.PASSWORD,
                message: "이메일 또는 비밀번호를 다시 확인 해주세요.",
              }}
            />
          </FormRow>
          <FormRow>
            <label></label>
            <Text color="var(--font-deals-hightLight)" weight="bold">
              {loginErr}
            </Text>
          </FormRow>
          <FormRow>
            <label></label>
            <Button text="로그인" />
          </FormRow>
        </FormStyled>
      </AdContent>
    </AdminContent>
  );
}
export default Login;
