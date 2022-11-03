import React from "react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import reportWebVitals from "./reportWebVitals";
import store from "./store/configureStore";
import "./utils/HttpInterceptors";
const sesstionType = sessionStorage.getItem("deviceType");
import App from "./app";
// if (!sesstionType) {
const userAgent = window.navigator.userAgent.toLocaleLowerCase();
const isMobile = /mobi/i.test(window.navigator.userAgent);
console.log(userAgent);

if (isMobile || userAgent.indexOf("smbridge") !== -1) {
  sessionStorage.setItem("deviceType", "MOBILE");
} else {
  sessionStorage.setItem("deviceType", "PC");
}

// }
import { createRoot } from "react-dom/client";
const container = document.getElementById("root");
const root = createRoot(container!); // createRoot(container!) if you use TypeScript
root.render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
