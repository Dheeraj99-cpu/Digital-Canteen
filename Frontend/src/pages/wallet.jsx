import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Input,
  message,
  List,
  Typography,
  Tag,
  Divider,
  Space,
} from "antd";
import { ArrowUpOutlined, ArrowDownOutlined, PlusOutlined } from "@ant-design/icons";
import axios from "../assets/axiosInstance";

const { Title, Text } = Typography;

const Wallet = () => {
  const [wallet, setWallet] = useState(null);
  const [amount, setAmount] = useState("");
  const [showInput, setShowInput] = useState(false); // ⭐ NEW STATE

  const fetchWallet = async () => {
    try {
      const { data } = await axios.get("/wallet");
      setWallet(data);
    } catch (error) {
      message.error("Failed to load wallet");
    }
  };

  const addMoney = async () => {
    if (!amount || amount <= 0) {
      return message.warning("Enter valid amount");
    }

    try {
      const { data } = await axios.post("/wallet/add", {
        amount: Number(amount),
      });

      setWallet(data);
      setAmount("");
      setShowInput(false); // ⭐ hide after success
      message.success("Money added successfully 💰");
    } catch (error) {
      message.error("Error adding money");
    }
  };

  useEffect(() => {
    fetchWallet();
  }, []);

  return (
    <div style={{ padding: "30px", background: "#f5f7fa", minHeight: "100vh" }}>
      
      {/* 💳 Balance Card */}
      <Card
        style={{
          maxWidth: 500,
          margin: "auto",
          borderRadius: 15,
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          color: "#fff",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        }}
      >
        <Title level={4} style={{ color: "#fff" }}>
          My Wallet
        </Title>

        <Title level={2} style={{ color: "#fff", marginTop: 10 }}>
          ₹{wallet?.balance || 0}
        </Title>

        <Text style={{ color: "#ddd" }}>Available Balance</Text>

        <Divider style={{ background: "#ffffff30" }} />

        {/* ⭐ BUTTON OR INPUT TOGGLE */}
        {!showInput ? (
          <Button
            type="primary"
            size="large"
            block
            icon={<PlusOutlined />}
            onClick={() => setShowInput(true)}
            style={{
              borderRadius: 8,
              background: "#00c6ff",
              border: "none",
            }}
          >
            Add Money
          </Button>
        ) : (
          <Space direction="vertical" style={{ width: "100%" }}>
            <Input
              size="large"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              autoFocus
              style={{ borderRadius: 8 }}
            />

            <Space style={{ width: "100%", justifyContent: "space-between" }}>
              <Button
                type="primary"
                onClick={addMoney}
                style={{
                  flex: 1,
                  borderRadius: 8,
                  background: "#00c6ff",
                  border: "none",
                }}
              >
                Confirm
              </Button>

              <Button
                danger
                onClick={() => {
                  setShowInput(false);
                  setAmount("");
                }}
                style={{ flex: 1, borderRadius: 8 }}
              >
                Cancel
              </Button>
            </Space>
          </Space>
        )}
      </Card>

      {/* 📜 Transactions */}
      <Card
        title="Transactions"
        style={{
          maxWidth: 500,
          margin: "25px auto",
          borderRadius: 15,
        }}
        bodyStyle={{ maxHeight: 350, overflowY: "auto" }}
      >
        <List
          dataSource={[...(wallet?.transactions || [])].reverse()}
          locale={{ emptyText: "No transactions yet" }}
          renderItem={(item) => (
            <List.Item>
              <div style={{ width: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Text strong>
                    {item.type === "credit" ? (
                      <Tag color="green" icon={<ArrowUpOutlined />}>
                        Credit
                      </Tag>
                    ) : (
                      <Tag color="red" icon={<ArrowDownOutlined />}>
                        Debit
                      </Tag>
                    )}
                  </Text>

                  <Text strong>₹{item.amount}</Text>
                </div>

                <Text type="secondary">{item.message}</Text>

                {/* ⭐ OPTIONAL DATE */}
                {item.date && (
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {new Date(item.date).toLocaleString()}
                    </Text>
                  </div>
                )}
              </div>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};

export default Wallet;