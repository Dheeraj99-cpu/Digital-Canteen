import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const user = localStorage.getItem("user");

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 text-white">

          {/* 🔥 Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <span className="text-2xl group-hover:rotate-12 transition">
              🍽️
            </span>
            <h1 className="text-xl font-bold tracking-wide group-hover:text-yellow-300 transition">
              Digital Canteen
            </h1>
          </div>

          {/* 🚀 Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {["Home", "Menu", "Orders", "Wallet"].map((item, i) => (
              <Link
                key={i}
                to={`/${item.toLowerCase()}`}
                className="relative group"
              >
                <span className="group-hover:text-yellow-300 transition">
                  {item}
                </span>

                {/* underline animation */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-300 transition-all group-hover:w-full"></span>
              </Link>
            ))}

            {role === "admin" && (
              <Link
                to="/admin"
                className="bg-red-500 px-3 py-1 rounded-full text-xs hover:bg-red-600 transition shadow"
              >
                Admin
              </Link>
            )}
          </nav>

          {/* ⚡ Right Section */}
          <div className="flex items-center gap-5">

            {/* 🛒 Cart */}
            <Link to="/cart" className="relative group">
              <span className="text-2xl group-hover:scale-125 transition duration-300">
                🛒
              </span>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-yellow-300 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce shadow">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* 👤 Auth */}
            {!user ? (
              <Link to="/login">
                <button className="bg-white text-indigo-600 px-4 py-1.5 rounded-full font-semibold hover:bg-yellow-300 hover:text-black transition duration-300 shadow-md">
                  Login
                </button>
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-black/30 backdrop-blur px-4 py-1.5 rounded-full hover:bg-black/50 transition duration-300 shadow"
              >
                Logout
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;