import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import PixaState from "../src/context/PixaSatate.jsx"
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <PixaState>
    <App />
  </PixaState>
);
