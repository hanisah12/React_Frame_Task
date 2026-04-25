import React from "react";
// import "../styles/about-page.css";

const AboutPage = () => {
  return (
    <div>
      <div className="pb-20">
        <div className="ml-[70px]">
          <h1 className="text-[40px] font-semibold">About section</h1>
        </div>
        <div className="flex justify-between items-center px-[70px]">
          <p className=" text-gray-700 w-[600px] mt-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa
            mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien
            fringilla, mattis ligula consectetur, ultrices mauris.
          </p>
          <p className=" text-gray-700 w-[600px]">
            Maecenas vitae mattis tellus. Nullam quis imperdiet augue.
            Vestibulum auctor ornare leo, non suscipit magna interdum eu.
            Curabitur pellentesque nibh nibh, at maximus ante fermentum sit
            amet.
          </p>
        </div>
        </div>
    </div>
  );
};

export default AboutPage;
