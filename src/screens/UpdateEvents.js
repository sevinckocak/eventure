import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { updateDoc, doc, Timestamp } from "firebase/firestore";
import { db } from "../config/firebase";
import { useLocation } from "../context/LocationContext";
import LocationPicker from "../components/LocationPicker";
import DateTimePicker from "@react-native-community/datetimepicker";

export const UpdateEvent = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { event } = route.params;
  const { location, setLocation } = useLocation();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    if (event) {
      setTitle(event.title || "");
      setDate(event.date?.toDate?.() || new Date());
      setCategory(event.category || "");
      setImageUrl(event.imageUrl || "");
      setExplanation(event.explanation || "");

      setLocation({
        latitude: event.location?.latitude || 0,
        longitude: event.location?.longitude || 0,
        address: event.location?.address || "No address",
      });
    }
  }, []);

  const handleUpdate = async () => {
    if (
      !title ||
      !date ||
      !category ||
      !imageUrl ||
      !explanation ||
      !location
    ) {
      Alert.alert(
        "Missing Fields",
        "Please fill out all fields and select a location."
      );
      return;
    }

    try {
      const eventRef = doc(db, "events", event.id);
      await updateDoc(eventRef, {
        title,
        date: Timestamp.fromDate(date),
        category,
        imageUrl,
        explanation,
        location: {
          latitude: location.latitude,
          longitude: location.longitude,
          address: location.address,
        },
      });

      Alert.alert("Success", "Event updated successfully.");
      navigation.goBack();
    } catch (error) {
      console.error("Error updating event:", error);
      Alert.alert("Error", "Failed to update the event.");
    }
  };

  const onDateChange = (eventObj, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const updated = new Date(date);
      updated.setFullYear(selectedDate.getFullYear());
      updated.setMonth(selectedDate.getMonth());
      updated.setDate(selectedDate.getDate());
      setDate(updated);
      setShowTimePicker(true);
    }
  };

  const onTimeChange = (eventObj, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const updated = new Date(date);
      updated.setHours(selectedTime.getHours());
      updated.setMinutes(selectedTime.getMinutes());
      setDate(updated);
    }
  };

  return (
    <LinearGradient
      colors={["#02000cff", "#0c0927ff", "#191936ff"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.label, { marginTop: 50 }]}>Event Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          placeholder="Enter a title"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.label}>Event Category</Text>
        <TextInput
          value={category}
          onChangeText={setCategory}
          style={styles.input}
          placeholder="Enter a category"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.label}>Event Date</Text>
        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          style={styles.input}
        >
          <Text style={{ color: "white" }}>{date.toLocaleString()}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}

        {showTimePicker && (
          <DateTimePicker
            value={date}
            mode="time"
            display="default"
            onChange={onTimeChange}
          />
        )}

        <Text style={styles.label}>Event Image URL</Text>
        <TextInput
          value={imageUrl}
          onChangeText={setImageUrl}
          style={styles.input}
          placeholder="Enter image URL"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.label}>Explanation</Text>
        <TextInput
          value={explanation}
          onChangeText={setExplanation}
          style={[styles.input, { height: 100 }]}
          multiline
          placeholder="Explanation about the event"
          placeholderTextColor="#aaa"
        />

        <Text style={styles.label}>Location</Text>
        <View style={styles.map}>
          <LocationPicker />
        </View>

        <TouchableOpacity onPress={handleUpdate} style={styles.button}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 120,
  },
  label: {
    color: "white",
    marginBottom: 8,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#2a2a3a",
    color: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  map: {
    width: "100%",
    height: 320,
    backgroundColor: "white",
    marginTop: 5,
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 30,
  },
});
