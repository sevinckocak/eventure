import {
  Image,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import Fontisto from "@expo/vector-icons/Fontisto";
import { useRoute } from "@react-navigation/native";
import { useEvents } from "../context/EventContext";
import MapView, { Marker } from "react-native-maps";
import { MapStyle } from "../components/MapStyle";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useUser } from "../context/UserContext";
import {
  askNotificationPermission,
  scheduleLocalNotification,
  cancelScheduledNotification,
  cancelNotificationsByEventId,
} from "../utils/notifications";
import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../config/firebase";

const EventDetail = () => {
  const route = useRoute();
  const { id } = route.params || {};
  const { flatEvents, loading } = useEvents();
  const { user } = useUser();

  const [hasReminder, setHasReminder] = useState(false);
  const [notificationId, setNotificationId] = useState(null);

  const event = useMemo(
    () => flatEvents.find((e) => e?.id === id),
    [flatEvents, id]
  );

  useEffect(() => {
    const checkReminder = async () => {
      if (!user?.uid || !id) return;
      const ref = doc(db, "users", user.uid, "reminders", id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setHasReminder(true);
        setNotificationId(snap.data()?.notificationId || null);
      } else {
        setHasReminder(false);
        setNotificationId(null);
      }
    };
    checkReminder();
  }, [user?.uid, id]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundText}>Loading...</Text>
      </View>
    );
  }

  if (!id) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundText}>Event ID not found</Text>
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFoundText}>No events found</Text>
      </View>
    );
  }

  const handleReminderToggle = async () => {
    if (!user?.uid) {
      Alert.alert("You must be logged in to add a reminder.");
      return;
    }

    const eventDate = event.date?.toDate?.();
    if (!eventDate || isNaN(eventDate)) {
      Alert.alert("Invalid Date");
      return;
    }

    const reminderRef = doc(db, "users", user.uid, "reminders", event.id);

    if (hasReminder) {
      try {
        if (notificationId) {
          await cancelScheduledNotification(notificationId);
        }
        await cancelNotificationsByEventId(event.id);
        await deleteDoc(reminderRef);
        setHasReminder(false);
        setNotificationId(null);
        Alert.alert("Reminder removed.");
      } catch (e) {
        console.error("Reminder remove error:", e);
        Alert.alert("Reminder could not be removed.");
      }
      return;
    }
    const granted = await askNotificationPermission();
    if (!granted) return;

    const triggerTime = new Date(eventDate.getTime() - 24 * 60 * 60 * 1000);

    console.log(
      "[Reminder] Event(Local):",
      eventDate.toString(),
      "\n[Reminder] Trigger(Local):",
      triggerTime.toString(),
      "\n[Reminder] Trigger(UTC):",
      triggerTime.toISOString()
    );

    if (triggerTime.getTime() <= Date.now()) {
      Alert.alert("This event is too close. Reminder time already passed.");
      return;
    }

    try {
      const notifId = await scheduleLocalNotification({
        title: `There is ${event.title} event tomorrow! 🔔`,
        body: "Don't miss it.",
        date: triggerTime,
        eventId: event.id,
      });

      await setDoc(reminderRef, {
        createdAt: serverTimestamp(),
        eventId: event.id,
        title: event.title,
        triggerAt: triggerTime.toISOString(),
        notificationId: notifId,
      });

      setHasReminder(true);
      setNotificationId(notifId);
      Alert.alert("A notification will be sent 1 day before the event.");
    } catch (e) {
      console.error("Reminder create error:", e);
      Alert.alert("Reminder could not be created.");
    }
  };

  const formattedDate =
    event.date?.toDate?.().toLocaleString?.() || "No date information";

  return (
    <LinearGradient
      colors={["#02000cff", "#0c0927ff", "#191936ff"]}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        <TouchableOpacity
          style={{ marginTop: 50, alignItems: "flex-end", marginRight: 30 }}
          onPress={handleReminderToggle}
        >
          <Ionicons
            name="notifications"
            size={30}
            color={hasReminder ? "red" : "white"}
          />
        </TouchableOpacity>

        <Text style={[styles.title, { marginTop: 10 }]}>{event.title}</Text>

        <View style={styles.imgContainer}>
          <Image
            source={{ uri: event.imageUrl }}
            style={{ width: "100%", height: "100%", borderRadius: 30 }}
          />
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infotxt}>{event.explanation}</Text>

          <View style={[styles.infothers, { alignItems: "center" }]}>
            <Fontisto name="date" size={24} color="#8B8B8B" />
            <Text style={[styles.infotxt, { paddingLeft: 10 }]}>
              {formattedDate}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.infotxt,
            { textAlign: "left", fontSize: 20, marginLeft: 5 },
          ]}
        >
          Location
        </Text>

        <View style={styles.location}>
          <MapView
            customMapStyle={MapStyle}
            style={styles.map}
            initialRegion={{
              latitude: event.location.latitude,
              longitude: event.location.longitude,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          >
            <Marker
              coordinate={{
                latitude: event.location.latitude,
                longitude: event.location.longitude,
              }}
            />
          </MapView>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default EventDetail;

const styles = StyleSheet.create({
  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 60,
    textAlign: "center",
  },
  imgContainer: {
    width: 400,
    height: 400,
    marginTop: 25,
    alignSelf: "center",
    backgroundColor: "#17212ce3",
    borderRadius: 30,
  },
  infoBox: {
    width: 400,
    backgroundColor: "#17212ce3",
    borderRadius: 30,
    alignSelf: "center",
    paddingVertical: 20,
    marginTop: 25,
  },
  infotxt: {
    color: "white",
    fontSize: 15,
    marginTop: 20,
    textAlign: "center",
  },
  infothers: {
    flexDirection: "row",
    paddingLeft: 10,
    marginTop: 5,
  },
  location: {
    width: 400,
    height: 250,
    backgroundColor: "white",
    marginTop: 20,
    alignSelf: "center",
  },
  map: { width: "100%", height: "100%" },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#191936ff",
  },
  notFoundText: { color: "white", fontSize: 18 },
});
