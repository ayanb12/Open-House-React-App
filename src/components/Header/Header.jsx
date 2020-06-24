import React from "react";
import logo from "../../logo.svg";
import { Nav } from "../Nav/Nav";

export const Header = () => {
  return (
    <div className="header">
      <div>
        <img alt="logo" src={logo} />
      </div>
      <div>
        <Nav />
      </div>
    </div>
  );
};
