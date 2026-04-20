import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Table from "./pages/Table";
import AdminPanel from "./pages/AdminPanel";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import ProtectedRoute from "./pages/ProtectedRoute";
import CustomerOrders from "./pages/CustomerOrders";
import KitchenDashboard from "./pages/KitchenDashboard";
import Category from "./pages/Category";
import CategoryItem from "./pages/CategoryItem"
import Wallet from "./pages/wallet";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> }, 
      { path: "signup", element: <Signup /> },
      {path: "home", element: <Home/>},
        { path: "login", element: <Login /> },
        { path: "table", element: <Table/> },
         {
        path: "admin",
        element: (
          <ProtectedRoute role="admin">
            <AdminPanel />
          </ProtectedRoute>
        ),
      },
       {
        path: "kitchen",
        element: (
          <ProtectedRoute role="kitchen">
            <KitchenDashboard />
          </ProtectedRoute>
        ),
      },
      
          { path: "menu", element: <Menu/> },
          {path: "cart", element: <Cart/>},
          {path: "orders", element:<CustomerOrders/>},
           { path: "/categories", element: <Category /> },
      { path: "/category/:name", element: <CategoryItem /> }, 
      {path: "wallet", element: <Wallet/>}

    ],
  },
]);

export default router;
