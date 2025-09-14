import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { MyProvider } from "remoteApp/MyProvider";
import { Provider } from "react-redux";
import { store } from "remoteApp/store";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MyProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </MyProvider>
  </StrictMode>
);
