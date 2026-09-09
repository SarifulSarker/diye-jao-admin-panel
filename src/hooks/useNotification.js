import { getToken } from "firebase/messaging";
import { useState } from "react";
import { NotificationUtil } from "@/utils/notifications";
import { messaging } from "@/.firebase/config";

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission);
  const [fcmToken, setFcmToken] = useState(null);

  const getFcmToken = async () => {
    if (fcmToken) {
      return fcmToken;
    }
    const VAPID_KEY = import.meta.env.VITE_APP_FCM_VAPID_KEY;
    const token = await getToken(messaging, { vapidKey: VAPID_KEY });
    setFcmToken(token);
    return token;
  };
  const requestNotificationPermission = async () => {
    try {
      const perm = await Notification.requestPermission();
      setPermission(perm);
      if (perm === "granted") {
        NotificationUtil({
          success: true,
          title: "Success",
          message: "Notification permission granted",
        });
      } else {
        NotificationUtil({
          success: false,
          title: "Notification Permission Required",
          message:
            "Please enable notification permission in your browser settings",
        });
      }
      return perm;
    } catch (err) {
      console.error(err);
      NotificationUtil({
        success: false,
        title: "Notification Permission Required",
        message:
          "Please enable notification permission in your browser settings",
      });
    }
  };

  return {
    permission,
    requestNotificationPermission,
    getFcmToken,
  };
};
