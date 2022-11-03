import MainLayout from "components/layouts/MainLayout";
import React, { FC, Suspense, useMemo } from "react";
import { Navigate } from "react-router-dom";
import { LocalName } from "../store/storageVo";
import { getLocal } from "../commons/storage/storageHook";
import { AdminLogin } from "pages";
import { parseToken } from "utils/token_utils";
import Spinner from "commons/loading/display/Spinner";

interface ProtectedRouteProps {
  children: JSX.Element;
}

const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }): JSX.Element => {
  const token = localStorage.getItem("access_token");
  parseToken(token);
  return token ? (
    <MainLayout>
      <Suspense fallback={<Spinner text="로딩중입니다." />}>
        {children}
      </Suspense>
    </MainLayout>
  ) : (
    <AdminLogin />
  );
};

export default ProtectedRoute;
