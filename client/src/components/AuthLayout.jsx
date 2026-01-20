import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router";

export default function AuthLayout() {
  let navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("accessToken")) {
      navigate("/login");
    }
  }, []);
  return <Outlet />;
}
