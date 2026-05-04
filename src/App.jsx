import Login from "./pages/Login";
import './styles/main.css'
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login/>
  }
]
)