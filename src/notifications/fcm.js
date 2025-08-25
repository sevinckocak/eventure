import messaging from "@react-native-firebase/messaging";

export async function ensureFcmPermission() {
  const authStatus = await messaging().requestPermission();
  const ok =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  return ok;
}

export async function getFcmToken() {
  const ok = await ensureFcmPermission();
  if (!ok) return null;
  const token = await messaging().getToken();
  return token;
}

export async function subscribeEventsTopic() {
  await messaging().subscribeToTopic("events");
}
