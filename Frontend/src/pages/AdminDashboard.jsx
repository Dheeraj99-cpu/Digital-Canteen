import React, { useEffect, useState } from "react";
import { Card, Row, Col, Spin, message, Tag } from "antd";
import axios from "../assets/axiosInstance";
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const getStats = async () => {
    try {
      const res = await axios.get("/dashboard");
      setData(res.data);
    } catch (error) {
      console.log(error);
      message.error("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStats();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ padding: "30px" }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: "30px", background: "#f5f7fa", minHeight: "100vh" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        Admin Dashboard
      </h2>

      {/* 🔥 PREMIUM CARDS */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={6}>
          <Card
            hoverable
            style={{
              borderRadius: 15,
              background: "linear-gradient(135deg, #4facfe, #00f2fe)",
              color: "#fff",
            }}
          >
            <UserOutlined style={{ fontSize: 28 }} />
            <h3 style={{ marginTop: 10 }}>Users</h3>
            <h1 style={{ fontSize: 32, fontWeight: "bold" }}>
              {data?.totalUsers || 0}
            </h1>
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card
            hoverable
            style={{
              borderRadius: 15,
              background: "linear-gradient(135deg, #f093fb, #f5576c)",
              color: "#fff",
            }}
          >
            <ShoppingCartOutlined style={{ fontSize: 28 }} />
            <h3 style={{ marginTop: 10 }}>Orders</h3>
            <h1 style={{ fontSize: 32, fontWeight: "bold" }}>
              {data?.totalOrders || 0}
            </h1>
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card
            hoverable
            style={{
              borderRadius: 15,
              background: "linear-gradient(135deg, #43e97b, #38f9d7)",
              color: "#fff",
            }}
          >
            <DollarOutlined style={{ fontSize: 28 }} />
            <h3 style={{ marginTop: 10 }}>Revenue</h3>
            <h1 style={{ fontSize: 32, fontWeight: "bold" }}>
              ₹{data?.totalRevenue || 0}
            </h1>
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card
            hoverable
            style={{
              borderRadius: 15,
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "#fff",
            }}
          >
            <BarChartOutlined style={{ fontSize: 28 }} />
            <h3 style={{ marginTop: 10 }}>Avg Order</h3>
            <h1 style={{ fontSize: 32, fontWeight: "bold" }}>
              ₹
              {data.totalOrders
                ? Math.round(data.totalRevenue / data.totalOrders)
                : 0}
            </h1>
          </Card>
        </Col>
      </Row>

      {/* 📊 CHARTS */}
      <Row gutter={16} style={{ marginTop: "25px" }}>
        {/* 📈 LINE CHART */}
        <Col xs={24} md={12}>
          <Card title="Daily Revenue" style={{ borderRadius: 15 }}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data?.dailyRevenue || []}>
                <XAxis dataKey="_id.day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="total" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* 🥧 PIE CHART */}
        <Col xs={24} md={12}>
          <Card title="Order Status" style={{ borderRadius: 15 }}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data?.statusStats || []}
                  dataKey="count"
                  nameKey="_id"
                  outerRadius={100}
                  label
                >
                  {(data?.statusStats || []).map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* 🏆 TOP CUSTOMERS */}
      <Card
        title="Top Customers"
        style={{ marginTop: "25px", borderRadius: 15 }}
      >
        {data?.topCustomers?.length === 0 ? (
          <p>No data</p>
        ) : (
          data.topCustomers.map((user, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <span>{user.name}</span>
              <strong>₹{user.totalSpent}</strong>
            </div>
          ))
        )}
      </Card>

      {/* 📊 STATUS TAGS */}
      <Card
        title="Order Status Summary"
        style={{ marginTop: "25px", borderRadius: 15 }}
      >
        {(data?.statusStats || []).map((item, i) => (
          <Tag key={i} color="blue">
            {item._id}: {item.count}
          </Tag>
        ))}
      </Card>
    </div>
  );
};

export default AdminDashboard;