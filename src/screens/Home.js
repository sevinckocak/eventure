import React, { useCallback } from "react";
import { StyleSheet, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect } from "@react-navigation/native";
import { useEvents } from "../context/EventContext";
import { GroupedEventList } from "../components/GroupedEventList";

const Home = () => {
  const { loading, refreshEvents } = useEvents();

  useFocusEffect(
    useCallback(() => {
      refreshEvents();
    }, [])
  );

  if (loading) {
    return (
      <LinearGradient
        colors={["#02000cff", "#0c0927ff", "#191936ff"]}
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ActivityIndicator size="large" color="#FFFFFF" />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={["#02000cff", "#0c0927ff", "#191936ff"]}
      style={{ flex: 1 }}
    >
      <GroupedEventList />
    </LinearGradient>
  );
};

export default Home;

const styles = StyleSheet.create({});
