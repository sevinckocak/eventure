import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import Navigation from "./src/utils/stackNavigator";
import { UserProvider } from "./src/context/UserContext";
import { EventProvider } from "./src/context/EventContext";
import { LocationProvider } from "./src/context/LocationContext";
import { useEffect } from "react";
import { askNotificationPermission } from "./src/utils/notifications";
import * as Notifications from "expo-notifications";
import PushBootstrap from "./src/bootstrap/PushBootstrap"; // <-- EKLENDİ

export default function App() {
  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });

    // Lokal bildirimler için izni soruyor, kalabilir:
    askNotificationPermission();
  }, []);

  return (
    <UserProvider>
      <EventProvider>
        <LocationProvider>
          <PushBootstrap />
          <Navigation />
        </LocationProvider>
      </EventProvider>
    </UserProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
