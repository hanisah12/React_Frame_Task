import React from "react";
// import "../styles/access-page.css";

const AccessPage = () => {
  return (
    <div>
      <div className="flex gap-60 mt-16">
        <div className="flex flex-col gap-8  px-[70px]">
          <h1 className="text-5xl">Get access</h1>
          <p className="w-[400px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
            fringilla, mattis ligula consectetur,
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-6">
            <h2 className="text-[30px] font-medium" >Sign Up</h2>
            <div className="flex flex-col gap-6">
            <input className="w-[670px] h-[25px] pl-4 border" type="text" name="" id="" placeholder="Name" />
            <input  className="w-[670px] h-[25px] pl-4 border" type="text" name="" id="" placeholder="Email" />
            </div>
          </div>
          <div className="flex justify-end  w-[670px]">
            <button  className="text-white bg-black w-[150px] h-[35px]" id="submit">Sign up</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessPage;
