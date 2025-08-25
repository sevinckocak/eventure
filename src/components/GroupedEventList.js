import React from "react";
import { View, Text, FlatList, StyleSheet, ScrollView } from "react-native";
import { EventCard } from "./EventCard";
import { useEvents } from "../context/EventContext";

export const GroupedEventList = () => {
  const { groupedEvents } = useEvents();

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {Object.entries(groupedEvents).map(([category, events]) => (
        <View key={category} style={styles.categoryBlock}>
          <Text style={styles.categoryTitle}>{category}</Text>

          <FlatList
            data={events}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => <EventCard event={item} />}
            contentContainerStyle={styles.listContainer}
          />
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 30,
  },
  categoryBlock: {
    marginBottom: 30,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginLeft: 16,
    marginBottom: 10,
    marginTop: 25,
  },
  listContainer: {
    paddingLeft: 16,
  },
});
