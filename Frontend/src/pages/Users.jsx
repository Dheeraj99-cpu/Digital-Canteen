import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  message,
  Popconfirm,
  Select,
  Tag,
} from "antd";
import axios from "axios";

const { Option } = Select;

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [editingUser, setEditingUser] = useState(null);

  const [form] = Form.useForm();

  const token = localStorage.getItem("token");

  // ================= ROLE PRIORITY =================
  const rolePriority = {
    admin: 1,
    kitchen: 2,
    customer: 3,
  };

  // ================= FETCH USERS =================
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/api/users/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🔥 SORT USERS
      const sortedUsers = res.data.users.sort(
        (a, b) =>
          (rolePriority[a.role] || 4) - (rolePriority[b.role] || 4)
      );

      setUsers(sortedUsers);
    } catch (error) {
      message.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ================= CREATE USER =================
  const handleCreate = async (values) => {
    try {
      await axios.post(
        "http://localhost:5000/api/users/signup",
        values,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      message.success("User added successfully");
      setIsAddModalOpen(false);
      form.resetFields();
      fetchUsers();
    } catch (error) {
      message.error(error.response?.data?.message || "Signup failed");
    }
  };

  // ================= UPDATE USER =================
  const handleUpdate = async (values) => {
    try {
      await axios.put(
        `http://localhost:5000/api/users/update/${editingUser._id}`,
        values,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      message.success("User updated successfully");
      setIsEditModalOpen(false);
      form.resetFields();
      fetchUsers();
    } catch (error) {
      message.error("Update failed");
    }
  };

  // ================= DELETE USER =================
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/users/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      message.success("User deleted");
      fetchUsers();
    } catch (error) {
      message.error("Delete failed");
    }
  };

  // ================= CHANGE ROLE =================
  const updateRole = async (userId, role) => {
    try {
      await axios.put(
        `http://localhost:5000/api/users/update/${userId}`,
        { role },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      message.success("Role updated");
      fetchUsers();
    } catch (error) {
      message.error("Role update failed");
    }
  };

  // ================= EDIT =================
  const handleEdit = (user) => {
    setEditingUser(user);

    form.setFieldsValue({
      name: user.name,
      email: user.email,
      role: user.role || "customer",
      password: "",
    });

    setIsEditModalOpen(true);
  };

  // ================= ROLE TAG =================
  const renderRoleTag = (role) => {
    if (role === "admin") return <Tag color="red">ADMIN</Tag>;
    if (role === "kitchen") return <Tag color="orange">KITCHEN</Tag>;
    return <Tag color="blue">CUSTOMER</Tag>;
  };

  // ================= TABLE =================
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Role",
      render: (_, record) => (
        <Select
          value={record.role || "customer"}
          style={{ width: 140 }}
          onChange={(value) => updateRole(record._id, value)}
        >
          <Option value="admin">Admin</Option>
          <Option value="kitchen">Kitchen</Option>
          <Option value="customer">Customer</Option>
        </Select>
      ),
      sorter: (a, b) =>
        (rolePriority[a.role] || 4) -
        (rolePriority[b.role] || 4),
    },
    {
      title: "Status",
      render: (_, record) => renderRoleTag(record.role),
    },
    {
      title: "Actions",
      render: (_, record) => (
        <div className="flex gap-2">
          <Button type="primary" onClick={() => handleEdit(record)}>
            Edit
          </Button>

          <Popconfirm
            title="Delete this user?"
            onConfirm={() => handleDelete(record._id)}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Users Management</h1>

        <Button
          type="primary"
          onClick={() => {
            form.resetFields();
            form.setFieldsValue({ role: "customer" });
            setIsAddModalOpen(true);
          }}
        >
          + Add User
        </Button>
      </div>

      {/* TABLE */}
      <Table
        columns={columns}
        dataSource={users}
        rowKey="_id"
        loading={loading}
        className="bg-white rounded-xl shadow"
      />

      {/* EDIT MODAL */}
      <Modal
        title="Edit User"
        open={isEditModalOpen}
        onCancel={() => setIsEditModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="role" label="Role">
            <Select>
              <Option value="admin">Admin</Option>
              <Option value="kitchen">Kitchen</Option>
              <Option value="customer">Customer</Option>
            </Select>
          </Form.Item>

          <Form.Item name="password" label="Password">
            <Input.Password placeholder="Leave blank to keep same" />
          </Form.Item>
        </Form>
      </Modal>

      {/* ADD MODAL */}
      <Modal
        title="Add User"
        open={isAddModalOpen}
        onCancel={() => setIsAddModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleCreate}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item name="role" label="Role" initialValue="customer">
            <Select>
              <Option value="admin">Admin</Option>
              <Option value="kitchen">Kitchen</Option>
              <Option value="customer">Customer</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Users;