/* eslint-disable @typescript-eslint/no-empty-function */
import React, { FC, useMemo } from "react";
import styled from "styled-components";
import {
  IResSlotContent,
  SortDirection,
} from "../../pages/contentPage/store/contentVo";
import { IconBtn, Position, Text } from "styles/components";
import moment from "moment";
import {
  ButtonColor,
  ButtonIcon,
  ButtonSize,
  ButtonType,
} from "../ComponentsType";
import Button from "../ui/Button";
import CheckBox, { CheckBoxType } from "../ui/CheckBox";
import SortButton from "../ui/SortButton";
import SVG from "../../styles/svgIcon";
import useContent from "pages/contentPage/store/contentHook";
import { CusText } from "components/ui/typography";
const Item = styled.div<{
  error?: boolean;
}>`
  position: relative;
  height: 60px;
  width: 100%;
  margin: 0 0 0px;
  padding: 5px 20px 5px 11px;
  border-radius: 1px;
  border-bottom: solid 1px #e0e0e0;
  background-color: ${props =>
    props.error ? "rgba(255, 0, 0, .15)" : "white"};
  display: flex;
  flex-direction: row;
  align-items: center;
`;

const TvIcon = styled.div`
  width: 14px;
  height: 14px;
  margin: 0px 5px 0 0;
  background-image: url(${SVG.TV()});
`;

const Number = styled.div`
  padding: 13px 15px 15px 17px;
`;

const Thumbnail = styled.img`
  width: 77px;
  height: 40px;
  object-fit: cover;
  border-radius: 1px;
  border: solid 1px #ccc;
  overflow: hidden;
`;

const TextWrapper = styled.div`
  min-width: 360px;
  flex-grow: 0;
  flex: 1;
  padding: 5px 11px 5px 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const TextEllipsis = styled.p<{ white?: string }>`
  font-size: 8px;
  font-weight: 500;
  white-space: ${props => (props.white ? props.white : "nowrap")};
  text-overflow: ellipsis;
  color: var(--fontPrimary);
  font-stretch: normal;
  font-style: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
`;

const Divider = styled.span`
  padding: 5px 11px 5px 10px;
`;

export enum ContentType {
  View = "view",
  Edit = "edit",
  Share = "share",
}
interface IContentItemProps extends IResSlotContent {
  state: "view" | "edit" | "share";
  index?: number;
  hasExtraItems?: boolean;
  dragProp?: any;
  draghandle?: any;
  refs?: any;
}

const ContentItem: FC<IContentItemProps> = ({
  index,
  thumbnail,
  title,
  content_date,
  content_id,
  state,
  use_flag,
  hasExtraItems,
  pp_name,
  dragProp,
  draghandle,
  refs,
}) => {
  const { shareContent, deleteContent, changeContentSort } = useContent();

  const timeConvert = useMemo(() => {
    if (!content_date) return "";
    const formattedDate = moment(content_date).format("YYYY-MM-DD");
    const nowDate = moment(new Date());
    const startDate = moment(content_date);
    const duration = moment.duration(nowDate.diff(startDate));
    const days = duration.days();
    const hours = duration.hours();
    const minutes = duration.minutes();
    const timeDay = days === 0 ? "" : days + "일";
    const timeHours = hours === 0 ? "" : hours + "시";
    const timeMin = minutes + "분";
    if (startDate >= nowDate || days >= 1) {
      return `${formattedDate}`;
    } else {
      return `${timeDay} ${timeHours} ${timeMin}전`;
    }
  }, [content_date]);

  const shareItem = () => {
    shareContent(content_id);
  };

  const deleteItem = () => {
    deleteContent(content_id);
  };

  const moveForward = () => {
    changeContentSort(content_id, SortDirection.up);
  };

  const moveBackward = () => {
    changeContentSort(content_id, SortDirection.down);
  };

  return (
    <Item
      {...(state === ContentType.Edit ? { ...dragProp } : null)}
      {...(state === ContentType.Edit ? { ...draghandle } : null)}
      ref={refs}
      error={hasExtraItems}
    >
      {state === ContentType.Share ? (
        <CheckBox
          type={CheckBoxType.Round}
          disabled
          name="grideCheckbox"
          value={use_flag}
        />
      ) : (
        <Number>
          <CusText size="sm" text={index + ""} />
        </Number>
      )}
      <Thumbnail alt={thumbnail} src={thumbnail} />
      <TextWrapper>
        {state === ContentType.Share ? (
          <TextEllipsis white="normal">{title}</TextEllipsis>
        ) : (
          <TextEllipsis>{title}</TextEllipsis>
        )}
        <Position yAxis={"left"} margin={"6px 0px"}>
          <TvIcon />
          <Text size={"sm"} mgTop={4}>
            {pp_name}
            <Divider>|</Divider>
            PP 전체 카테고리
            <Divider>|</Divider>
            {timeConvert}
          </Text>
        </Position>
      </TextWrapper>
      {state === ContentType.Share && (
        <IconBtn width={"56px"}>
          <Button
            kinds={ButtonType.NORMAL}
            iconPosition="center"
            color={ButtonColor.WHITE}
            iconName={ButtonIcon.SHARE}
            onClick={shareItem}
            disabled={use_flag}
            btnSize={ButtonSize.XSM}
          />
        </IconBtn>
      )}
      {state === ContentType.Edit && (
        <Position>
          <IconBtn width={"46px"}>
            <Button
              kinds={ButtonType.BORDER}
              iconPosition="center"
              color={ButtonColor.WHITE}
              iconName={ButtonIcon.DEL}
              onClick={deleteItem}
              btnSize={ButtonSize.XS}
            />
          </IconBtn>
          <SortButton onSortAsc={moveForward} onSortDesc={moveBackward} />
        </Position>
      )}
    </Item>
  );
};

export default ContentItem;
