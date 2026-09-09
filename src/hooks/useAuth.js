import { userRoles } from "@/constants/Const";
import { useSelector } from "react-redux";

export const useAuth = () => {
  const appUser = useSelector((state) => state.auth.user);
  const isSuperAdmin = appUser?.roleInfo?.role === userRoles.SUPER_ADMIN;

  const DEVICE_ID_KEY = "__MT_FOOD_DELIVERY_DEVICE_ID__";
  const getDeviceId = () => {
    const currentDeviceId = localStorage.getItem(DEVICE_ID_KEY);
    if (!currentDeviceId) {
      const deviceId = crypto.randomUUID();
      localStorage.setItem(DEVICE_ID_KEY, deviceId);
      return deviceId;
    }
    return currentDeviceId;
  };

  return {
    isSuperAdmin,
    appUser,
    getDeviceId,
  };
};
