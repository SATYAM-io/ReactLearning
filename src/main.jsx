import { createRoot } from "react-dom/client";
import React from "react";
import App from "./App";

// const h1 = React.createElement('h1', null, 'hello world!')

let name = "satyam";

createRoot(document.getElementById("root")).render(
  <>
    <h1 className="title" id="heading">
      welcome to mobile dev! {name}
    </h1>
    <App />
  </>,
);
