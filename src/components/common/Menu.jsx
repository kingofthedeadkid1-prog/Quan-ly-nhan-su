import React from "react";
import { Link } from "react-router-dom";
import "../../assets/css/menu.css";

function Menu() {
  return (
    <>
      <div>
        <ul className="menu">
          <li className="menu-item">
            <Link to={"/"}>Home</Link>
          </li>
          <li className="menu-item">
            <Link to={"/about"}>About</Link>
          </li>
          <li className="menu-item">
            <Link to={"/manage"}>Manage</Link>
          </li>
          <li className="menu-item">
            <Link to={"/contact"}>Contact</Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Menu;
