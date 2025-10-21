import React from "react";
import "./Topbar.css";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaTwitterSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

const Topbar = () => {
  return (
    <div className="top">
      <div className="top-left">
        <FaFacebookSquare />
        <FaSquareInstagram />
        <FaTwitterSquare />
        <FaLinkedin />
      </div>
      <div className="top-center">
        <ul>
          <li className="topListItem">
            <Link className="link" to="/">
              HOME
            </Link>
          </li>
          <li className="topListItem">ABOUT</li>
          <li className="topListItem">CONTACT</li>
          <li className="topListItem">
            <Link className="link" to="/write">
              WRITE
            </Link>
          </li>
        </ul>
      </div>
      <div className="top-right"></div>
    </div>
  );
};

export default Topbar;
