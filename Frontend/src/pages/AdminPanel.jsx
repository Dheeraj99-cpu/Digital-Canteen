import React, { useState, useEffect } from "react";
import { Layout, Menu, Button } from "antd";
import { useNavigate } from "react-router-dom";

import FoodItems from "./FoodItems";
import Users from "./Users";
import Category from "./Category";
import Orders from "./Orders";
import AdminDashboard from "./AdminDashboard";

const { Header, Sider, Content } = Layout;

const AdminPanel = () => {
  const [selectedMenu, setSelectedMenu] = useState("dashboard");
  const navigate = useNavigate();

  // ✅ Protect route (optional but recommended)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.clear(); // remove token + user
    navigate("/login");   // redirect
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <Sider>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedMenu]}
          onClick={(e) => setSelectedMenu(e.key)}
        >
          <Menu.Item key="dashboard">Dashboard</Menu.Item>
          <Menu.Item key="foods">Food Items</Menu.Item>
          <Menu.Item key="category">Category</Menu.Item>
          <Menu.Item key="orders">Orders</Menu.Item>
          <Menu.Item key="users">Users</Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        {/* HEADER */}
        <Header
          style={{
            color: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "18px" }}>
            Digital Canteen Admin Panel
          </span>

          {/* ✅ Logout Button */}
          <Button danger onClick={handleLogout}>
            Logout
          </Button>
        </Header>

        {/* CONTENT */}
        <Content style={{ margin: "20px" }}>
          {selectedMenu === "dashboard" && <AdminDashboard/>}
          {selectedMenu === "foods" && <FoodItems />}
          {selectedMenu === "users" && <Users />}
          {selectedMenu === "category" && <Category />}
          {selectedMenu === "orders" && <Orders/>}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminPanel;