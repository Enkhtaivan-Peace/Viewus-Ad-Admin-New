import styled, { css } from "styled-components";
import React from "react";
import { CardTextBoxColor, CardTextIcon } from "components/ComponentsType";
import { FontWeight, TextAlign, TitleSize } from "styles/styleds";
import ToolTip, { ToolTipPosition } from "./ToolTip";
import { ElementGroup } from "styles/components";

const Container = styled.section`
  margin-top: 40px !important;
  margin-bottom: 30px;
`;
const CardBox = styled.div`
  display: flex;
  flex-wrap: wrap;
`;
const CardItem = styled.a`
  margin-right: 35px;
  margin-bottom: 20px;
`;
const CardItemInfo = styled.dl<{ isActive: boolean }>`
  position: relative;
  min-width: 190px;
  padding: 15px 20px;
  border: 1px solid var(--border-disabled);
  border-radius: 9px;
  background-color: #fff;
  box-shadow: 0 4px 30px 0 rgba(0, 0, 0, 0.05);
  transition: border 0.3s;

  ${props => {
    if (props.isActive) {
      return css`
        &:hover {
          border: 1px solid var(--border-focus);
          cursor: pointer;
        }
      `;
    }
  }}
`;

const CardTitle = styled.dt<{
  iconName?: string;
  weight?: string;
  color?: string;
  align?: string;
}>`
  padding: 5px 0;
  /* Font Typography */
  ${TitleSize}
  ${FontWeight};
  ${TextAlign};
  color: ${props => {
      switch (props.color) {
        case "error":
          return `var(--negative)`;
        case "positive":
          return `var(--positive)`;
        case "success":
          return `var(--success)`;
        case "disabled":
          return `var(--font-disabled)`;
        case "description":
          return `var(--font-grey)`;
        default:
          return `var(--font-primary)`;
      }
    }}
    /* 타이틀 & 컨텐츠 icon 스타일 */
    ${props =>
      props.iconName &&
      css`
        display: block;
        padding: 5px 0 5px 40px;
        background-position: left center;
        background-repeat: no-repeat;
        background-size: 30px;
      `};
  background-image: ${props => {
    switch (props.iconName) {
      case CardTextIcon.ORDER_ALL:
        return `url("/images/icon/icon_all_od.png")`;
      case CardTextIcon.PAYMENT_READY:
        return `url("/images/icon/icon_bf_m.png")`;
      case CardTextIcon.PRODUCT_READY:
        return `url("/images/icon/icon_bf_sh.png")`;
      case CardTextIcon.PURCHASE_CONFIRM:
        return `url("/images/icon/icon_bf_pd.svg")`;
      case CardTextIcon.AFTER_REJECT:
        return `url("/images/icon/icon_don_count.svg")`;
      case CardTextIcon.BEFORE_REJECT:
        return `url("/images/icon/icon_don_count.svg")`;
      case CardTextIcon.SHIPPING:
        return ` url("/images/icon/icon_ing_sh.svg")`;
      case CardTextIcon.SHIPPING_COMPLETE:
        return ` url("/images/icon/icon_sh_done.svg")`;
      case CardTextIcon.SHIPPING_READY:
        return ` url("/images/icon/icon_add_nu.svg")`;
      default:
        break;
    }
  }};
`;
const CardContents = styled.dd<{
  iconName?: string;
  weight?: string;
  color?: string;
  size?: string;
  align?: string;
}>`
  /* Font Typography */
  font-family: "NanumSquare";
  ${TitleSize}
  ${FontWeight};
  ${TextAlign};
  color: ${props => {
    switch (props.color) {
      case "error":
        return `var(--negative)`;
      case "positive":
        return `var(--positive)`;
      case "success":
        return `var(--success)`;
      case "disabled":
        return `var(--font-disabled)`;
      case "description":
        return `var(--font-grey)`;
      default:
        return `var(--font-primary)`;
    }
  }};
  //NOTE: 필요 시 아이콘 추가
`;

interface ICardTextProps {
  data: Array<{
    title: {
      text: string;
      weight?: string;
      align?: string;
      size?: string;
      color?: string;
      iconName?: CardTextIcon | string;
      iconPosition?: "before" | "after" | "center";
    };
    contents: {
      text: string;
      weight?: string;
      align?: string;
      size?: string;
      color?: string;
      iconName?: CardTextIcon | string;
      iconPosition?: "before" | "after" | "center";
    };
    change?: () => void;
    toolTip?: { text?: string; position: ToolTipPosition; contents: string };
  }>;
  backGroundColor?: CardTextBoxColor;
}

function CardText(props: ICardTextProps): JSX.Element {
  return (
    <Container>
      <CardBox>
        {props.data.map((item, idx) => (
          <CardItem key={idx} onClick={item.change}>
            <CardItemInfo isActive={item.change ? true : false}>
              <CardTitle
                iconName={item.title.iconName}
                weight={item.title.weight}
                color={item.title.color}
              >
                <ElementGroup.Row>
                  {item.title.text}
                  {item.toolTip && (
                    <ToolTip
                      text={
                        item.toolTip.text !== undefined ? item.toolTip.text : ""
                      }
                      contents={item.toolTip.contents}
                      position={item.toolTip.position}
                    />
                  )}
                </ElementGroup.Row>
              </CardTitle>
              <CardContents
                iconName={item.contents.iconName}
                weight={item.contents.weight}
                color={item.contents.color}
                size={item.contents.size}
                align={item.contents.align}
              >
                {item.contents.text}
              </CardContents>
            </CardItemInfo>
          </CardItem>
        ))}
      </CardBox>
    </Container>
  );
}

export default React.memo(CardText);
