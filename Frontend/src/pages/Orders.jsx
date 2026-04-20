import React, { useEffect, useState } from "react";
import {
  Table,
  Tag,
  Select,
  message,
  Card,
  Spin,
  Input,
  Modal,
  Image,
} from "antd";
import axios from "../assets/axiosInstance";

const { Option } = Select;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // ✅ Fetch Orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get("/orders");
      setOrders(res.data);
      setFilteredOrders(res.data);
    } catch (error) {
      message.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update Status
  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);

      await axios.put(`/orders/${id}`, { status });

      setOrders((prev) =>
        prev.map((o) =>
          o._id === id ? { ...o, status } : o
        )
      );

      message.success("Order updated");
    } catch (error) {
      message.error("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  // ✅ Search Filter
  useEffect(() => {
    const filtered = orders.filter((o) =>
      o.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.userId?.email?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredOrders(filtered);
  }, [search, orders]);

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ Status Color
  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "orange";
      case "accepted":
        return "cyan";
      case "preparing":
        return "blue";
      case "ready":
        return "green";
      case "completed":
        return "purple";
      case "cancelled":
        return "red";
      default:
        return "gray";
    }
  };

  // ✅ Table Columns
  const columns = [
    {
      title: "User",
      dataIndex: "userId",
      render: (user) => (
        <div>
          <p className="font-semibold">{user?.name || "N/A"}</p>
          <p className="text-gray-400 text-sm">{user?.email}</p>
        </div>
      ),
    },
    {
      title: "Total",
      dataIndex: "totalAmount",
      render: (total) => <span className="font-bold">₹{total}</span>,
    },
    {
      title: "Items",
      dataIndex: "items",
      render: (items) => (
        <span
          className="text-blue-500 cursor-pointer"
          onClick={() => setSelectedOrder(items)}
        >
          View ({items.length})
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status, record) => (
        <div className="flex flex-col gap-1">
          <Tag color={getStatusColor(status)}>{status}</Tag>

          <Select
            size="small"
            value={status}
            loading={updatingId === record._id}
            onChange={(value) => updateStatus(record._id, value)}
          >
            <Option value="pending">Pending</Option>
            <Option value="accepted">Accepted</Option>
            <Option value="preparing">Preparing</Option>
            <Option value="ready">Ready</Option>
            <Option value="completed">Completed</Option>
            <Option value="cancelled">Cancelled</Option>
          </Select>
        </div>
      ),
    },
    {
      title: "Time",
      dataIndex: "createdAt",
      render: (date) => new Date(date).toLocaleString(),
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Card className="shadow-xl rounded-xl">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Orders Management</h2>

          <Input
            placeholder="Search user..."
            style={{ width: 250 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Table
          columns={columns}
          dataSource={filteredOrders}
          rowKey="_id"
          pagination={{ pageSize: 6 }}
        />
      </Card>

      {/* 🔥 ORDER ITEMS MODAL */}
      <Modal
        open={!!selectedOrder}
        onCancel={() => setSelectedOrder(null)}
        footer={null}
        title="Order Items"
      >
        {selectedOrder?.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 mb-3 border-b pb-2"
          >
            <Image
              src={item.image}
              width={50}
              height={50}
              style={{ borderRadius: 8 }}
            />
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-gray-500">
                ₹{item.price} × {item.quantity}
              </p>
            </div>
          </div>
        ))}
      </Modal>
    </div>
  );
};

export default Orders;