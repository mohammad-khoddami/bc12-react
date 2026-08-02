import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import App4 from "./App4";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        {/* <App /> */}
        {/* <App2 /> */}
        {/* <App3 /> */}
        <App4 />
    </BrowserRouter>,
);
