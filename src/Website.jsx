import { useState } from "react";
import "./App.css";

import About from "./About";
import Home from "./Home";
import Contact from "./Contact";

const Website = () => {
  const [val, setVal] = useState("home");
  return (
    <div>
      <div className="header">
        <div>logo</div>
        <div>
          <span
            className="title"
            onClick={() => {
              setVal("home");
            }}
          >
            home
          </span>
          <span
            className="title"
            onClick={() => {
              setVal("about");
            }}
          >
            about
          </span>
          <span
            className="title"
            onClick={() => {
              setVal("contact");
            }}
          >
            contact
          </span>
        </div>
        <div className="search">
          <input type="text" placeholder="Search here....." />
        </div>
      </div>

      {val === "home" && <Home/>

      }
      {val ==="about" && <About/>}
      {val==="contact" && <Contact/> }

      <div className="footer">
        <div>Footer @copy right 2025</div>
      </div>
    </div>
  );
};

export default Website;
