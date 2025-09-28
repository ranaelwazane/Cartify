import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home/Home";
import Cart from "./Components/Cart/Cart";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import ForgotPass from "./Components/ForgotPass/ForgotPass";
import Wishlist from "./Components/Wishlist/Wishlist";
import Layout from "./Components/Layout/Layout";
import Parent from "./Components/Parent/Parent";
import Orders from "./Components/Orders/Orders";
import NotFound from "./Components/NotFound/NotFound";
import Products from "./Components/Products/Products";
import Child from "./Components/Child/Child";
import CounterContextProvider, {
  CounterContext,
} from "./Context/CountContext/CountCountext";
import { useState } from "react";
import TokenContextProvider from "./Context/UserTokenContext/UserTokenContext";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import ProductsDetails from "./Components/ProductsDetails/ProductsDetails";
import VerifyResetPass from "./Components/VerifyResetPass/VerifyResetPass";
import CartContextProvider from "./Context/CartContext/CartContext";
import { Toaster } from 'react-hot-toast';
import Checkout from "./Components/Checkout/Checkout";

function App() {
  let x = createBrowserRouter([
    {
      path: "",
      element: <Layout></Layout>,
      children: [
        { path: "register", element: <Register></Register> },
        { path: "login", element: <Login></Login> },
        { path: "forgot-password", element: <ForgotPass></ForgotPass> },
        { path: "VerifyResetPass", element: <VerifyResetPass></VerifyResetPass> },
        { path: "checkout", element: <ProtectedRoute><Checkout></Checkout></ProtectedRoute> },
        { index: true, element:<ProtectedRoute> <Home></Home> </ProtectedRoute>},
        { path: "home", element: <ProtectedRoute><Home></Home></ProtectedRoute> },
        { path: "products", element:<ProtectedRoute><Products></Products></ProtectedRoute>},
        { path: "product-details/:id/:categoryID", element:<ProtectedRoute><ProductsDetails></ProductsDetails></ProtectedRoute>},
        { path: "cart", element:<ProtectedRoute><Cart></Cart></ProtectedRoute>  },
        { path: "orders", element:<ProtectedRoute><Orders></Orders></ProtectedRoute>  },
        { path: "wishlist", element:<ProtectedRoute><Wishlist></Wishlist></ProtectedRoute>  },
        { path: "*", element: <NotFound></NotFound> },
      ],
    },
  ]);

  return (
    <>
      <TokenContextProvider>
        <CartContextProvider>
        <RouterProvider router={x}></RouterProvider>
        <Toaster />
        </CartContextProvider>
      </TokenContextProvider>
    </>
  );
}

export default App;
