import React, { useEffect, useState } from "react";
import { Card, Tag, Spin, message } from "antd";
import axiosInstance from "../assets/axiosInstance";

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================= FETCH =================
  const fetchOrders = async () => {
    try {
      setLoading(true);

      // ✅ FIXED API (matches backend route)
      const res = await axiosInstance.get(`/orders/my`);

      console.log("ORDERS 👉", res.data);

      // ✅ handle both formats
      setOrders(res.data.orders || res.data);

    } catch (error) {
      console.log("ERROR:", error.response);

      if (error.response?.status === 401) {
        message.error("Session expired. Please login again");
        localStorage.clear();
        window.location.href = "/login";
      } else if (error.response?.status === 403) {
        message.error("Access denied (only customer allowed)");
      } else {
        message.error("Failed to load orders");
      }
    } finally {
      setLoading(false);
    }
  };

  // ================= USE EFFECT =================
  useEffect(() => {
    fetchOrders(); // ✅ no need for user._id
  }, []);

  // ================= STATUS TAG =================
  const getStatusTag = (status) => {
    const colors = {
      pending: "orange",
      accepted: "cyan",
      preparing: "blue",
      ready: "green",
      completed: "purple",
      cancelled: "red",
    };

    return (
      <Tag color={colors[status] || "default"}>
        {(status || "unknown").toUpperCase()}
      </Tag>
    );
  };

  // ================= ETA =================
  const getETA = (status) => {
    if (status === "pending") return "15 min";
    if (status === "accepted") return "12 min";
    if (status === "preparing") return "10 min";
    if (status === "ready") return "Ready for pickup";
    if (status === "completed") return "Delivered";
    if (status === "cancelled") return "Cancelled";
    return "-";
  };

  // ================= UI =================
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {loading ? (
        <div className="flex justify-center mt-10">
          <Spin size="large" />
        </div>
      ) : orders.length === 0 ? (
        <p className="text-gray-500">No orders found</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {orders.map((order) => {
            const total = order.totalAmount || order.total;

            return (
              <Card key={order._id} className="rounded-xl shadow">

                {/* ITEMS */}
                <div className="mb-3">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex justify-between">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* TOTAL */}
                <h3 className="font-bold text-lg mb-2">
                  Total: ₹{total}
                </h3>

                {/* STATUS */}
                <div className="mb-2">
                  Status: {getStatusTag(order.status)}
                </div>

                {/* ETA */}
                <div className="text-sm text-gray-600">
                  ⏱ Estimated Time:{" "}
                  <span className="font-semibold">
                    {getETA(order.status)}
                  </span>
                </div>

                {/* DATE */}
                <div className="text-xs text-gray-400 mt-2">
                  {new Date(order.createdAt).toLocaleString()}
                </div>

              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CustomerOrders;