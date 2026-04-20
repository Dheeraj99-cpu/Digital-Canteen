import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button, Input, Select, Spin, message } from "antd";
import axios from "axios";

// ✅ Redux
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const { Search } = Input;
const { Option } = Select;

const BASE_URL = "http://localhost:5000";

const Menu = () => {
  const [foodItems, setFoodItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("all");

  const dispatch = useDispatch();

  // ================= FETCH =================
  const getFoodItems = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${BASE_URL}/api/food/foods`);

      if (res.data) {
        setFoodItems(res.data);
        setFilteredItems(res.data);
      }
    } catch (error) {
      console.error("Error fetching food items:", error);
      message.error("Failed to load menu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFoodItems();
  }, []);

  // ================= SEARCH =================
  const handleSearch = (value) => {
    const filtered = foodItems.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredItems(filtered);
  };

  // ================= CATEGORY FILTER =================
  const handleCategory = (value) => {
    setCategory(value);

    if (value === "all") {
      setFilteredItems(foodItems);
    } else if (value === "veg" || value === "non-veg") {
      const filtered = foodItems.filter(
        (item) => item.type === value
      );
      setFilteredItems(filtered);
    } else {
      const filtered = foodItems.filter(
        (item) => item.category === value
      );
      setFilteredItems(filtered);
    }
  };

  // ================= ADD TO CART =================
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    message.success(`${item.name} added to cart`);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">Digital Canteen Menu</h1>

        <div className="flex gap-4 w-full md:w-auto">
          <Search
            placeholder="Search food..."
            onSearch={handleSearch}
            allowClear
            className="w-full md:w-64"
          />

          <Select
            value={category}
            onChange={handleCategory}
            className="w-40"
          >
            <Option value="all">All</Option>
            <Option value="veg">Veg</Option>
            <Option value="non-veg">Non-Veg</Option>
            <Option value="drinks">Drinks</Option>
          </Select>
        </div>
      </div>

      {/* LOADER */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Spin size="large" />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <Col xs={24} sm={12} md={8} lg={6} key={item._id}>
                <Card
                  hoverable
                  className="rounded-2xl shadow-md"
                  cover={
                    <img
                      alt={item.name}
                      src={`${BASE_URL}/uploads/${item.image}`} // ✅ FIXED
                      onError={(e) =>
                        (e.target.src =
                          "https://via.placeholder.com/300")
                      }
                      className="w-full h-48 object-contain bg-white p-2"
                    />
                  }
                >
                  <h2 className="text-lg font-semibold">{item.name}</h2>

                  <p className="text-gray-500">{item.category}</p>

                  <p
                    className={`text-sm font-medium ${
                      item.type === "veg"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {item.type.toUpperCase()}
                  </p>

                  <p className="text-xl font-bold text-green-600">
                    ₹{item.price}
                  </p>

                  <Button
                    type="primary"
                    className="mt-3 w-full"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </Button>
                </Card>
              </Col>
            ))
          ) : (
            <div className="text-center w-full text-gray-500">
              No items found
            </div>
          )}
        </Row>
      )}
    </div>
  );
};

export default Menu;