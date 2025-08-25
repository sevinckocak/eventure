import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { Platform } from "react-native";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function registerPushToken(userId) {
  try {
    if (!userId) return null;
    if (Platform.OS === "web") return null;

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") return null;

    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ||
      Constants?.easConfig?.projectId ||
      "01fb1626-b60e-4fb1-bd60-443066692b8d";

    let expoPushToken = null;
    try {
      const token = await Notifications.getExpoPushTokenAsync({ projectId });
      expoPushToken = token?.data ?? null;
    } catch (err) {
      console.log("Expo push token alınamadı:", err);
      return null;
    }

    if (!expoPushToken) return null;

    await setDoc(doc(db, "users", userId), { expoPushToken }, { merge: true });
    return expoPushToken;
  } catch (e) {
    console.log("registerPushToken error:", e);
    return null;
  }
}

export const askNotificationPermission = async () => {
  const { status } = await Notifications.getPermissionsAsync();
  if (status !== "granted") {
    const { status: newStatus } = await Notifications.requestPermissionsAsync();
    if (newStatus !== "granted") {
      alert("Notification permission denied.");
      return false;
    }
  }
  return true;
};

export const scheduleLocalNotification = async ({
  title,
  body,
  date,
  eventId,
}) => {
  const input = date;
  const target = date instanceof Date ? date : new Date(date);
  if (!(target instanceof Date) || isNaN(target.getTime())) {
    throw new Error("Geçersiz tarih: " + String(input));
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.HIGH,
      sound: true,
      vibrationPattern: [0, 250, 250, 250],
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    });
  }

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true, data: { eventId } },
    trigger: { type: "date", date: target },
  });

  return notificationId;
};

export const cancelScheduledNotification = async (notificationId) => {
  if (notificationId) {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  }
};

export const cancelNotificationsByEventId = async (eventId) => {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const victims = all.filter((n) => n?.content?.data?.eventId === eventId);
  for (const v of victims) {
    if (v?.identifier) {
      await Notifications.cancelScheduledNotificationAsync(v.identifier);
    }
  }
};
