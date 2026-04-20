import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
  setCart,
} from "../redux/CartSlice";
import { Button, message } from "antd";
import axios from "axios";

const BASE_URL = "http://localhost:5000";

const Cart = () => {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // ✅ Load Cart on Mount
  useEffect(() => {
    try {
      if (!user?._id) return;

      const savedCart = localStorage.getItem(`cart_${user._id}`);

      if (savedCart) {
        dispatch(setCart(JSON.parse(savedCart)));
      }
    } catch (error) {
      console.error("Cart load error:", error);
    }
  }, [dispatch, user]);

  // ✅ Save Cart on Change
  useEffect(() => {
    if (user?._id) {
      localStorage.setItem(
        `cart_${user._id}`,
        JSON.stringify(cartItems)
      );
    }
  }, [cartItems, user]);

  // 💰 Total
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // 🧾 Place Order
  const handleOrder = async () => {
    try {
      if (!user || !token) {
        return message.error("Please login first");
      }

      if (cartItems.length === 0) {
        return message.warning("Cart is empty");
      }

      await axios.post(
        `${BASE_URL}/api/orders/create`,
        {
          items: cartItems,
          total: totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ FIXED
          },
        }
      );

      message.success("Order placed successfully 🎉");

      dispatch(clearCart());
      localStorage.removeItem(`cart_${user._id}`);

    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        localStorage.clear();
        message.error("Session expired. Please login again.");
      } else {
        message.error(
          error.response?.data?.message || "Order failed"
        );
      }
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">My Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center bg-white p-4 mb-3 rounded shadow"
            >
              {/* 🖼 Image + Info */}
              <div className="flex items-center gap-4">
                <img
                  src={`${BASE_URL}/uploads/${item.image}`}
                  alt={item.name}
                  className="w-16 h-16 object-contain"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/100")
                  }
                />

                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-600">₹{item.price}</p>
                </div>
              </div>

              {/* ➕➖ Quantity */}
              <div className="flex items-center gap-2">
                <Button
                  onClick={() => dispatch(decreaseQty(item._id))}
                >
                  -
                </Button>

                <span>{item.quantity}</span>

                <Button
                  onClick={() => dispatch(increaseQty(item._id))}
                >
                  +
                </Button>
              </div>

              {/* 💰 Total */}
              <p className="font-semibold">
                ₹{item.price * item.quantity}
              </p>

              {/* ❌ Remove */}
              <Button
                danger
                onClick={() =>
                  dispatch(removeFromCart(item._id))
                }
              >
                Remove
              </Button>
            </div>
          ))}

          {/* 💰 Total */}
          <h2 className="text-xl font-bold mt-4">
            Total: ₹{totalPrice}
          </h2>

          {/* 🔘 Actions */}
          <div className="flex gap-3 mt-4">
            <Button danger onClick={() => dispatch(clearCart())}>
              Clear Cart
            </Button>

            <Button type="primary" onClick={handleOrder}>
              Place Order
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;