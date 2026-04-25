import React from "react";
import logo from "../assets/logo.png";
import insta1 from "../assets/insta1.png";
import facebook1 from "../assets/facebook1.png";
// import "../styles/footer.css";

const Footer = () => {
  return (
    <div>
      <div className="bg-white mt-10">
        <nav className="flex justify-between items-center px-5 h-16">
          <div className="flex gap-2 items-center justify-center">
            <img className="w-8 h-8 rounded-xl" src={logo} alt="not-found" />
            <h4 className="text-black text-xl">LOGO</h4>
          </div>
          <div className="flex gap-5">
            <img className="w-8 h-8" src={insta1} alt="not-found" />
            <img className="w-8 h-8" src={facebook1} alt="" />
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Footer;
