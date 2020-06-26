/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import { useLocation } from "react-router-dom";
import logout from "../../logout.svg";
const navs = [
  {
    path: "/",
    label: "Paid",
  },
  {
    path: "/due",
    label: "Due",
  },
  {
    path: "/over-due",
    label: "OverDue",
  },
  {
    path: "/teacher",
    label: "Teacher",
  },
  {
    path: "/student",
    label: "Student",
  },
  {
    path: "#",
    label: "Dispatch",
  },
  {
    path: "#",
    label: "Configs",
  },
  {
    el: <img alt="logout" src={logout} />,
  },
];
export const Nav = () => {
  return (
    <nav>
      <ul>
        {navs.map((item, i) => (
          <li
            key={`nave-${i}`}
            className={window.location.pathname === item.path ? "active" : ""}
          >
            {item.el ? item.el : <a href={item.path}>{item.label}</a>}
          </li>
        ))}
      </ul>
    </nav>
  );
};
