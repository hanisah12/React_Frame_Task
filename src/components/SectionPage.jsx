import React from "react";
import study from "../assets/study.png";
// import "../styles/section-page.css";

const SectionPage = () => {
  return (
    <div>
      <section className="h-[650px] flex gap-30">
        <div className="img">
          <img className="w-[600px] h-[600px]" src={study} alt="" />
        </div>
        <div className="flex flex-col gap-6 ">
          <div className="flex flex-col gap-4 w-[600px]">
            <h1 className="text-[50px] font-semibold pt-12">Introduce your product</h1>
            <p className="text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et
              massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
              fringilla, mattis ligula consectetur.
            </p>
            <h2 className="text-[30px] font-medium">Sign Up</h2>
          <div>
            <input className="w-[600px] h-[25px] pl-4 mt-3 border" type="text" name="" id="" placeholder="Name"/><br /><br />
            <input className="w-[600px] h-[25px] pl-4 border" type="email" name="" id="" placeholder="Email" />
            </div>
          </div>
          <div className="flex justify-end">
            <button  className="text-white bg-black w-[150px] h-[35px]" id="submit">Sign Up</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SectionPage;
