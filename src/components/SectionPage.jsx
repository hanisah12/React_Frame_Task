import React from "react";
import study from "../assets/study.png";
import "../styles/section-page.css";

const SectionPage = () => {
  return (
    <div>
      <section className="man">
        <div className="img">
          <img className="study" src={study} alt="" />
        </div>
        <div className="whole">
          <div className="information">
            <h1 className="hero">Introduce your product</h1>
            <p className="hero-1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
              massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
              fringilla, mattis ligula consectetur.
            </p>
            <h2>Sign Up</h2>
            <input type="text" name="" id="" placeholder="Name"/><br /><br />
            <input type="email" name="" id="" placeholder="Email" />
          </div>
          <div className="btn">
            <br /><br />
            <button id="submit">Sign Up</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SectionPage;
