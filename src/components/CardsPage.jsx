import React from "react";
import Card from "../pages/Card";

import frame1 from "../assets/frame1.png";
import frame2 from "../assets/frame2.png";
import frame3 from "../assets/frame3.png";

const CardsPage = () => {
  const products = [
    {
      id: 1,
      title: "Product 1",
      subtitle: "Description",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur,",
      image: frame1,
    },
    {
      id: 2,
      title: "Product 1",
      subtitle: "Description",

      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ",
      image: frame2,
    },
    {
      id: 3,
      title: "Product 1",
      subtitle: "Description",

      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ",
      image: frame3,
    },
  ];

  return (
    <div>
      {products.map((item) => (
        <Card key={item.id} product={item} />
      ))}
    </div>
  );
};

export default CardsPage;
