import { useEffect } from "react";
import { getFcmToken, subscribeEventsTopic } from "../notifications/fcm";

export function useFcmTopic() {
  useEffect(() => {
    (async () => {
      const token = await getFcmToken();
      console.log("FCM token:", token);
      await subscribeEventsTopic();
    })();
  }, []);
}
