import React, { useEffect, useState } from "react";
import { Card, Select, Spin, message } from "antd";
import axiosInstance from "../assets/axiosInstance"; // ✅ FIXED
import { useNavigate } from "react-router-dom";

const { Option } = Select;

const KitchenDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Protect Route
  useEffect(() => {
    if (!user || user.role !== "kitchen") {
      navigate("/");
    }
  }, [user, navigate]);

  // 🔴 Handle auth error
  const handleAuthError = () => {
    localStorage.clear();
    message.error("Session expired, login again");
    navigate("/");
  };

  // ✅ Fetch Orders
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get("/orders"); // ✅ FIXED

      let data = [];

      if (Array.isArray(res.data)) data = res.data;
      else if (Array.isArray(res.data.orders)) data = res.data.orders;

      // 🔥 Sort latest first
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setOrders(data);
    } catch (err) {
      if (err.response?.status === 401) {
        handleAuthError();
      } else {
        message.error("Failed to load orders");
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update Status
  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);

      await axiosInstance.put(`/orders/${id}`, { status }); // ✅ FIXED

      message.success("Status updated");

      // 🔥 Instant UI update
      setOrders((prev) =>
        prev.map((o) =>
          o._id === id ? { ...o, status } : o
        )
      );
    } catch (err) {
      if (err.response?.status === 401) {
        handleAuthError();
      } else {
        message.error("Update failed");
      }
    } finally {
      setUpdatingId(null);
    }
  };

  // 🔄 Auto Refresh
  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  // 🎨 Status UI
  const getStatusStyle = (status) => {
    if (status === "pending") return "bg-yellow-400";
    if (status === "preparing") return "bg-blue-500";
    if (status === "ready") return "bg-green-500";
    return "bg-gray-400";
  };

  // ⏱️ Time Ago
  const getTimeAgo = (time) => {
    const diff = Math.floor((Date.now() - new Date(time)) / 60000);
    if (diff < 1) return "Just now";
    if (diff < 60) return `${diff} min ago`;
    return `${Math.floor(diff / 60)} hr ago`;
  };

  // ⏳ Loader
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Kitchen Dashboard</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <Card key={order._id} className="rounded-2xl shadow-md">

              {/* Header */}
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-semibold">
                  Order #{order._id?.slice(-4)}
                </h2>

                <span
                  className={`text-white px-3 py-1 rounded ${getStatusStyle(order.status)}`}
                >
                  {order.status}
                </span>
              </div>

              {/* Customer */}
              <p className="text-gray-600 mb-2">
                👤 {order.customerName || "Unknown"}
              </p>

              {/* Items */}
              <div className="mb-3">
                {order.items?.length ? (
                  order.items.map((item, i) => (
                    <p key={i} className="text-sm text-gray-600">
                      {item.name} × {item.quantity}
                    </p>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm">No items</p>
                )}
              </div>

              {/* Price */}
              <p className="font-semibold mb-2">
                ₹{order.totalAmount || 0}
              </p>

              {/* Time */}
              <p className="text-sm text-gray-400 mb-3">
                {order.createdAt
                  ? getTimeAgo(order.createdAt)
                  : "No time"}
              </p>

              {/* Status Update */}
              <Select
                value={order.status}
                style={{ width: "100%" }}
                loading={updatingId === order._id}
                disabled={updatingId === order._id}
                onChange={(value) =>
                  updateStatus(order._id, value)
                }
              >
                <Option value="pending">Pending</Option>
                <Option value="preparing">Preparing</Option>
                <Option value="ready">Ready</Option>
              </Select>

            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default KitchenDashboard;