import { CusText } from "components/ui/typography";
import React, { useEffect } from "react";
import styled from "styled-components";
import { Position, Wrapper } from "styles/components";
import useAuth, { useLogout } from "pages/login/store/authHook";
import { getLocal } from "commons/storage/storageHook";
import { LocalName } from "store/storageVo";
import { FontFamilyKIND } from "components/ComponentsType";

const HeaderWrapper = styled.div`
  position: fixed;
  width: 100%;
  z-index: 1;
`;
const LogoutButton = styled.button`
  margin-left: 10px;
  outline: none;
  background: none;
  border: none;
`;
const Header = () => {
  const { user_name, getUserInfo } = useAuth();
  const { logout } = useLogout();
  useEffect(() => {
    const token = getLocal(LocalName.TOKEN);
    if (!!token) {
      getUserInfo();
    } else {
      logout();
    }
  }, []);
  return (
    <HeaderWrapper>
      <Wrapper bg="#363636" padding="10px">
        <Position widthFull yAxis="space-between">
          <CusText text="패스트뷰 콘텐츠 AD" color="#fff" font="light" />
          <Position>
            <CusText
              text={` 안녕하세요 ${user_name}님`}
              color="#fff"
              font={FontFamilyKIND.LIGHT}
            />
            <LogoutButton onClick={logout}>
              <CusText text="로그아웃" color="#fff" font="light" />
            </LogoutButton>
          </Position>
        </Position>
      </Wrapper>
    </HeaderWrapper>
  );
};

export default React.memo(Header);
