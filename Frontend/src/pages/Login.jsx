import React, { useEffect } from "react";
import { Button, Checkbox, Form, Input, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import axiosInstance from "../assets/axiosInstance";

const Login = () => {
  const navigate = useNavigate();

  const redirectUser = (role) => {
    if (role === "admin") {
    navigate("/admin");
  } else if (role === "kitchen") {
    navigate("/kitchen"); // ✅ NEW
  } else {
    navigate("/home"); // customer
  }
};

  // 🔥 AUTO LOGIN CHECK
  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const res = await axiosInstance.get("/users/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = res.data.user;

        // ✅ SAVE USER (IMPORTANT)
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("role", user.role);

        redirectUser(user.role);
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user"); // ✅ also clear user
      }
    };

    verifyUser();
  }, []);

  // 🔐 NORMAL LOGIN
  const onFinish = async (values) => {
    try {
      const res = await axiosInstance.post("/users/login", {
        email: values.username,
        password: values.password,
      });

      const user = res.data.user;

      // ✅ FIX: SAVE USER
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", user.role);

      message.success(res.data.message);

      redirectUser(user.role);
    } catch (err) {
      message.error(err.response?.data?.message || "Login failed");
    }
  };

  // 🔐 GOOGLE LOGIN
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const res = await axiosInstance.post("/users/google-login", {
        token: credentialResponse.credential,
      });

      const user = res.data.user;

      // ✅ FIX: SAVE USER
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", user.role);

      message.success("Google login successful");

      redirectUser(user.role);
    } catch (error) {
      message.error("Google login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Login Account
        </h2>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Email"
            name="username"
            rules={[{ required: true, message: "Enter email" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Enter password" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Login
          </Button>
        </Form>

        <div className="text-center mt-4">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => message.error("Google Login Failed")}
          />
        </div>

        <div className="text-center mt-4">
          <span>Don’t have an account?</span>
          <Link to="/signup">
            <Button type="link">Sign up</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;