import React from "react";
import { Layout, Button } from "antd";
import { useNavigate } from "react-router-dom";

const { Content, Footer } = Layout;

const Home = () => {
  const navigate = useNavigate();

  return (
    <Layout className="min-h-screen bg-gray-50 overflow-hidden">

      {/* 🔥 HERO SECTION */}
      <Content>

        <div className="relative bg-gradient-to-br from-indigo-600 via-blue-500 to-purple-600 text-white py-32 px-6 overflow-hidden">

          {/* ✨ Floating Blobs */}
          <div className="absolute w-72 h-72 bg-pink-400 rounded-full blur-3xl opacity-30 top-10 left-10 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-30 bottom-10 right-10 animate-pulse"></div>

          <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

            {/* LEFT CONTENT */}
            <div>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
                Smart Food <br />
                <span className="text-yellow-300">Ordering Experience 🍽️</span>
              </h1>

              <p className="text-lg text-gray-200 mb-8">
                Skip the queue. Order instantly. Enjoy fresh meals with zero hassle.
              </p>

              <div className="flex gap-4">
                <Button
                  size="large"
                  onClick={() => navigate("/menu")}
                  className="!bg-black !text-white !border-none hover:!bg-gray-900"
                >
                  Order Now 🚀
                </Button>

                <Button
                  size="large"
                  onClick={() => navigate("/menu")}
                  className="!bg-white !text-indigo-600 hover:!bg-gray-200"
                >
                  View Menu
                </Button>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
                alt="food"
                className="rounded-3xl shadow-2xl transform hover:scale-105 transition duration-500"
              />
            </div>

          </div>
        </div>

        {/* 🚀 FEATURES */}
        <div className="max-w-7xl mx-auto px-6 py-20">

          <h2 className="text-4xl font-bold text-center mb-14">
            Why Digital Canteen?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              {
                title: "Lightning Fast ⚡",
                desc: "No waiting, instant order processing.",
                icon: "⚡",
              },
              {
                title: "Fresh & Hygienic 🥗",
                desc: "Prepared with top quality ingredients.",
                icon: "🥗",
              },
              {
                title: "Smooth UX 💡",
                desc: "Designed for seamless experience.",
                icon: "💡",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl bg-white/60 backdrop-blur-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-white/30"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}

          </div>
        </div>

        {/* ✨ SHOWCASE SECTION */}
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 py-20 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

            <img
              src="https://images.unsplash.com/photo-1550547660-d9450f859349"
              alt="burger"
              className="rounded-3xl shadow-xl hover:scale-105 transition"
            />

            <div>
              <h2 className="text-4xl font-bold mb-6">
                Designed for Speed & Simplicity
              </h2>

              <p className="text-gray-600 mb-6">
                From browsing to checkout, everything is optimized for quick actions
                and smooth experience.
              </p>

              <Button
                size="large"
                onClick={() => navigate("/menu")}
                className="!bg-indigo-600 !text-white hover:!bg-indigo-700"
              >
                Explore Now
              </Button>
            </div>

          </div>
        </div>

        {/* 🔥 CTA */}
        <div className="relative py-24 text-center text-white bg-gradient-to-r from-purple-600 to-indigo-600 overflow-hidden">

          <div className="absolute w-80 h-80 bg-white opacity-10 rounded-full blur-3xl top-0 left-1/2 -translate-x-1/2"></div>

          <div className="relative z-10">
            <h2 className="text-5xl font-bold mb-6">
              Hungry? Let’s Fix That 😄
            </h2>

            <p className="mb-8 text-lg text-gray-200">
              Your favorite food is just a click away
            </p>

            <Button
              size="large"
              onClick={() => navigate("/menu")}
              className="!bg-white !text-indigo-600 font-semibold hover:!bg-gray-200"
            >
              Start Ordering 🍔
            </Button>
          </div>
        </div>

      </Content>

      {/* 🔻 FOOTER */}
      <Footer className="text-center bg-white text-gray-500">
        © 2026 Digital Canteen • Crafted with ❤️
      </Footer>

    </Layout>
  );
};

export default Home;