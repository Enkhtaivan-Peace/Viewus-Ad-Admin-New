import React, { FC, useCallback } from "react";
import { useLocation } from "react-router-dom";
interface IUseLayoutReturn {
  pageName: string;
  pagenameUrl: string;
  checkPageName: (pathname: string) => string;
}
const useLayout = (): IUseLayoutReturn => {
  const { pathname } = useLocation();
  const pageName: string = pathname.split("/")[1];
  const pagenameUrl: string = pageName;
  const checkPageName = useCallback(
    (pathname: string): string => {
      let pageName!: string;
      switch (pathname) {
        case "customers":
          pageName = "사용자 관리";
          break;
        case "pp":
          pageName = "PP사 관리";
          break;
        case "content":
          pageName = "콘텐츠 관리";
          break;
        case "activity":
          pageName = "PP콘텐츠 운영";
          break;
        default:
          pageName = "home page";
      }
      return pageName;
    },
    [pathname]
  );
  return { pagenameUrl, pageName, checkPageName };
};

export default useLayout;
