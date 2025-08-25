import React, { useState, useCallback } from "react";
import {
  ScrollView,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { collection, query, where, getDocs } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "../config/firebase";
import { EventCard } from "../components/EventCard";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useFocusEffect } from "@react-navigation/native";

export const CreatedEvents = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyEvents = async () => {
    try {
      const user = getAuth().currentUser;
      if (!user) return;
      const q = query(
        collection(db, "events"),
        where("createdBy", "==", user.uid)
      );
      const querySnapshot = await getDocs(q);
      const events = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMyEvents(events);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchMyEvents();
    }, [])
  );

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );

  if (myEvents.length === 0)
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>You haven't created an event yet.</Text>
      </View>
    );

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {myEvents.map((event) => (
        <EventCard key={event.id} event={event} showActions={true} />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: "#060114da",
    paddingBottom: 120,
    paddingTop: 20,
    paddingHorizontal: 15,
  },
  header: {
    width: "100%",
    height: 40,
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 1,
    marginBottom: 0,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#060114da",
  },
  empty: {
    color: "white",
    fontSize: 18,
    marginTop: 20,
  },
});
