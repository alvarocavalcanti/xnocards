import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import PluginGate from "./components/PluginGate";
import Homepage from "./components/Homepage";

import { ID, BROADCAST_CHANNEL } from "./utils";

export { ID, BROADCAST_CHANNEL };

const isPlugin = new URLSearchParams(window.location.search).has("obrref");

if (import.meta.env.MODE !== "test") { ReactDOM.createRoot(document.getElementById("app")!).render(
  <React.StrictMode>
    {isPlugin ? <PluginGate /> : <Homepage />}
  </React.StrictMode>
);
}
