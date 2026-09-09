import { userRoles } from "@/constants/Const";
import { useSelector } from "react-redux";

export const useRole = () => {
  const appUser = useSelector((state) => state.auth.user);
  const isAdmin = appUser?.roleInfo?.role === userRoles.ADMIN;
  const isSuperAdmin = appUser?.roleInfo?.role === userRoles.SUPER_ADMIN;
  const isManager = appUser?.roleInfo?.role === userRoles.MANAGER;
  return {
    isAdmin,
    isSuperAdmin,
    isManager,
    appUser,
  };
};
