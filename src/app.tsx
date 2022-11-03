import { ThemeProvider, DefaultTheme } from "styled-components";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { lightTheme } from "styles/theme";
import { GlobalStyle } from "styles/globalStyle";
import Popup from "commons/popup/PopupController";
import LoadingView from "commons/loading/LoadingView";
import Layer from "commons/layers/LayerController";

import useLayout from "components/layouts/hooks/useLayout";
import useAuth, { useLogout } from "pages/login/store/authHook";
import { isTokenExpired, parseToken } from "utils/token_utils";
import ProtectedRoute from "routers/ProtectedRoute";
import AllRoutes from "routers/AllRoutes";

function RootApp(): JSX.Element {
  const [theme] = useState<DefaultTheme>(lightTheme);
  const { logout } = useLogout();
  const navigate = useNavigate();
  const { pageName } = useLayout();
  const token = localStorage.getItem("access_token");

  useEffect(() => {
    if (token) {
      const accessToken = parseToken(token);
      const isExpired = isTokenExpired(accessToken);
      if (isExpired) logout();
      if (pageName === "" || pageName === "/") {
        navigate("/content");
      }
    } else {
      navigate("/login");
    }
  }, [pageName]);
  return (
    <ThemeProvider theme={{ ...theme }}>
      <GlobalStyle />
      <Popup />
      <LoadingView />
      <Layer />
      <ProtectedRoute>
        <AllRoutes />
      </ProtectedRoute>
    </ThemeProvider>
  );
}

export default RootApp;
