import { Navigate } from "react-router-dom";
import { useAuth } from "./authContext";
import type { PropsWithChildren } from "react";
import Cookies from "js-cookie";
const ProtectedRoute=({children}:PropsWithChildren)=>{
  const token=Cookies.get("jwt")

 if (token) {
    return children
  }
else return <Navigate to="/login"/>
};
export default ProtectedRoute;