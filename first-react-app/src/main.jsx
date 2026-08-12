import { createRoot } from "react-dom/client";
import "./index.css";
import AppRouter from "./app-router";
import AppContext from "./app-context";
// import AppUsers from "./app-users";

createRoot(document.getElementById("root")).render(
    <>
        {/* <App /> */}
        {/* <App2 /> */}
        {/* <App3 /> */}
        {/* <App4 /> */}
        {/* <AppUsers /> */}
        {/* <AppRouter /> */}
        <AppContext />
    </>,
);
