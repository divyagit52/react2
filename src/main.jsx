import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import FormWeb from "./FormWeb.jsx";
import Website from "./Website.jsx";
import TableVal from "./TableVal.jsx";
import Test from "./Test.jsx";
import Practice from "./Practice.jsx";
import Practicetable from "./Practicetable.jsx";
import Wbs from "./wbs.jsx";
import Count from "./Count.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {" "}
    {/*<FormWeb />*/}
    {/* <Website />*/}
    {/*<TableVal/>
    <Test/>
    <Practice/>
    */}
    {/*<Practicetable />*/}
    {/*<Wbs />*/}
    <Count />
  </StrictMode>
);
