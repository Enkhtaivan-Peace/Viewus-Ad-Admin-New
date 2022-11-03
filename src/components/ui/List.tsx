import React from "react";
import styled from "styled-components";
import { Position, Text } from "styles/components";
const ListCenter = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const List = () => {
  return (
    <ListCenter>
      <Text size="lg" color="#bdbdbd">
        선택한 정보가 없습니다.
      </Text>
    </ListCenter>
  );
};

export default List;
