import React, { useCallback } from "react";
import {
  ScrollView,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { EventCard } from "../components/EventCard";
import { useUser } from "../context/UserContext";
import { useFocusEffect } from "@react-navigation/native";

export const FavEvents = () => {
  const { favorites, refreshFavorites } = useUser();
  const isLoading = favorites === null;

  useFocusEffect(
    useCallback(() => {
      refreshFavorites();
    }, [])
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (favorites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "white" }}>
          You don't have any favorite events yet.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {favorites.map((event) => (
        <View key={event.id} style={{ marginBottom: 16 }}>
          <EventCard event={event} />
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#060114da",
    paddingVertical: 20,
    paddingLeft: 30,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  center: {
    flex: 1,
    backgroundColor: "#060114da",
    justifyContent: "center",
    alignItems: "center",
  },
});
