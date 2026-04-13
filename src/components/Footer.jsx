import React from "react";
import logo from "../assets/logo.png";
import insta1 from "../assets/insta1.png";
import facebook1 from "../assets/facebook1.png";
import "../styles/footer.css";

const Footer = () => {
  return (
    <div>
      <div className="main-3">
        <nav className="nav-bar-3">
          <div className="boo-3">
            <img className="logo-3" src={logo} alt="not-found" />
            <h4 className="name-3">LOGO</h4>
          </div>
          <div className="foo-3">
            <img className="insta-3" src={insta1} alt="not-found" />
            <img className="face-3" src={facebook1} alt="" />
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Footer;
