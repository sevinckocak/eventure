import { useEffect } from "react";
import { registerForPushAsync } from "../utils/pushTokens";
import { useUser } from "../context/UserContext";

export function useRegisterPushToken() {
  const { user } = useUser();

  useEffect(() => {
    if (user && user.uid) {
      registerForPushAsync(user.uid).catch(console.error);
    }
  }, [user && user.uid]);
}
