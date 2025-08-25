import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import Constants from "expo-constants";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export async function registerForPushAsync(userId) {
  if (!userId) return null;

  let { status } = await Notifications.getPermissionsAsync();
  if (status !== "granted") {
    const req = await Notifications.requestPermissionsAsync();
    status = req.status;
  }
  if (status !== "granted") {
    console.warn("Push permission denied");
    return null;
  }

  const expoConfig = Constants?.expoConfig;
  const projectId =
    (expoConfig &&
      expoConfig.extra &&
      expoConfig.extra.eas &&
      expoConfig.extra.eas.projectId) ||
    (Constants && Constants.easConfig && Constants.easConfig.projectId);

  if (!projectId) {
    console.warn(
      "Missing EAS projectId. Add it under expo.extra.eas.projectId"
    );
    return null;
  }

  const tokenRes = await Notifications.getExpoPushTokenAsync({ projectId });
  const expoPushToken = tokenRes?.data;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      sound: true,
      vibrationPattern: [0, 250, 250, 250],
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    });
  }

  await setDoc(
    doc(db, "users", userId, "meta", "push"),
    {
      expoPushToken,
      platform: Platform.OS,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );

  return expoPushToken;
}
