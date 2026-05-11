import Login from "./Pages/Login.jsx";
import ForgotPassword from "./Pages/ForgotPassword.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import ResetPassword from "./Pages/ResetPassword.jsx";
import './Styles/main.css';
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path :"/",
    element : <Login />,
  },
  {
    path :"/forgot-password",
    element : <ForgotPassword />
  },
  {
    path:"/dashboard",
    element:<Dashboard />
  },
  {
    path:"/reset-password",
    element:<ResetPassword />
  }
])