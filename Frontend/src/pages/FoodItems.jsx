import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  message,
  Modal,
  Form,
  Input,
  Upload,
  Radio,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";

const FoodItems = () => {
  const [foods, setFoods] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [file, setFile] = useState(null);

  const [form] = Form.useForm();

  const getFoods = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/food/foods");
      setFoods(res.data);
    } catch {
      message.error("Failed to fetch food items");
    }
  };

  useEffect(() => {
    getFoods();
  }, []);

  const addFood = async (values) => {
    try {
      const formData = new FormData();
      Object.keys(values).forEach((key) =>
        formData.append(key, values[key])
      );
      if (file) formData.append("image", file);

      await axios.post("http://localhost:5000/api/food/add-food", formData);
      message.success("Food added");
      closeModal();
      getFoods();
    } catch {
      message.error("Add failed");
    }
  };

  const updateFood = async (values) => {
    try {
      const formData = new FormData();
      Object.keys(values).forEach((key) =>
        formData.append(key, values[key])
      );
      if (file) formData.append("image", file);

      await axios.put(
        `http://localhost:5000/api/food/foods/${editingFood._id}`,
        formData
      );

      message.success("Updated");
      closeModal();
      getFoods();
    } catch {
      message.error("Update failed");
    }
  };

  const deleteFood = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/food/foods/${id}`);
      message.success("Deleted");
      getFoods();
    } catch {
      message.error("Delete failed");
    }
  };

  const handleEdit = (record) => {
    setEditingFood(record);
    setOpen(true);

    form.setFieldsValue(record);
  };

  const closeModal = () => {
    setOpen(false);
    setEditingFood(null);
    setFile(null);
    form.resetFields();
  };

  const columns = [
    {
      title: "Image",
      render: (record) =>
        record.image ? (
          <img
            src={`http://localhost:5000/uploads/${record.image}`}
            alt="food"
            style={{ width: 60, height: 60 }}
          />
        ) : (
          "No Image"
        ),
    },
    { title: "Name", dataIndex: "name" },
    { title: "Price", dataIndex: "price" },
    { title: "Category", dataIndex: "category" },
    {
      title: "Type",
      render: (r) => (
        <span style={{ color: r.type === "veg" ? "green" : "red" }}>
          {r.type}
        </span>
      ),
    },
    {
      title: "Action",
      render: (r) => (
        <>
          <Button onClick={() => handleEdit(r)}>Edit</Button>
          <Button danger onClick={() => deleteFood(r._id)}>
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Add Food
      </Button>

      <Table dataSource={foods} columns={columns} rowKey="_id" />

      <Modal
        title={editingFood ? "Edit Food" : "Add Food"}
        open={open}
        onCancel={closeModal}
        footer={null}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={editingFood ? updateFood : addFood}
        >
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="type" label="Type" rules={[{ required: true }]}>
            <Radio.Group>
              <Radio value="veg">Veg</Radio>
              <Radio value="non-veg">Non-Veg</Radio>
            </Radio.Group>
          </Form.Item>

          <Upload beforeUpload={(file) => { setFile(file); return false; }}>
            <Button icon={<UploadOutlined />}>Upload</Button>
          </Upload>

          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form>
      </Modal>
    </>
  );
};

export default FoodItems;