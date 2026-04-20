import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

          {/* Brand */}
          <div>
            <h2 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
              🍽️ Digital Canteen
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Fast, cashless & queue-less food ordering for campuses and offices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Quick Links</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="hover:text-indigo-600 cursor-pointer">Home</li>
              <li className="hover:text-indigo-600 cursor-pointer">Menu</li>
              <li className="hover:text-indigo-600 cursor-pointer">My Orders</li>
              <li className="hover:text-indigo-600 cursor-pointer">Wallet</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Support</h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="hover:text-indigo-600 cursor-pointer">Help Center</li>
              <li className="hover:text-indigo-600 cursor-pointer">Contact Us</li>
              <li className="hover:text-indigo-600 cursor-pointer">Refund Policy</li>
              <li className="hover:text-indigo-600 cursor-pointer">Terms & Conditions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Contact</h3>
            <p className="text-sm text-gray-600">📍 Campus Canteen</p>
            <p className="text-sm text-gray-600">📞 +91 98765 43210</p>
            <p className="text-sm text-gray-600">✉️ support@digitalcanteen.com</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-6 pt-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Digital Canteen. All rights reserved.</p>

          <div className="flex gap-4 mt-2 md:mt-0">
            <span className="cursor-pointer hover:text-indigo-600">Privacy</span>
            <span className="cursor-pointer hover:text-indigo-600">Terms</span>
            <span className="cursor-pointer hover:text-indigo-600">Cookies</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
