import React from "react";
import { useParams } from "react-router-dom";

const CategoryItem = () => {
  const { name } = useParams();

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">
        Showing items for: {name}
      </h1>
    </div>
  );
};

export default CategoryItem;