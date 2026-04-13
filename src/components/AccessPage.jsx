import React from "react";
import "../styles/access-page.css";

const AccessPage = () => {
  return (
    <div>
      <div className="access-main">
        <div className="access-all">
          <h1>Get access</h1>
          <p className="par">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
            fringilla, mattis ligula consectetur,
          </p>
        </div>
        <div className="par-1">
          <div>
            <h2>Sign Up</h2>
            <input type="text" name="" id="" placeholder="Name" /><br /><br />
            <input type="text" name="" id="" placeholder="Email" />
          </div>
          <div className="submit-btn">
            <button id="submit">Sign up</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessPage;
