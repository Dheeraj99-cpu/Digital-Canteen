import React from "react";
import { Card, Row, Col } from "antd";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
  },
  {
    name: "Burger",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    name: "Drinks",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e",
  },
  {
    name: "Snacks",
    image: "https://images.unsplash.com/photo-1604908177522-040a1f5b64c6",
  },
  {
    name: "Dessert",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
  },
];

const Category = () => {
  const navigate = useNavigate();

  const handleClick = (categoryName) => {
    navigate(`/category/${categoryName.toLowerCase()}`);
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10">
        Food Categories
      </h1>

      <Row gutter={[20, 20]}>
        {categories.map((cat, index) => (
          <Col xs={24} sm={12} md={8} lg={6} key={index}>
            <Card
              hoverable
              onClick={() => handleClick(cat.name)} // ✅ CLICK ROUTE
              cover={
                <img
                  alt={cat.name}
                  src={cat.image}
                  className="h-48 object-cover"
                />
              }
              className="rounded-2xl shadow-lg text-center cursor-pointer"
            >
              <h2 className="text-xl font-semibold">{cat.name}</h2>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Category;