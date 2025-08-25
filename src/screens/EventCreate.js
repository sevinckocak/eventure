import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocation } from "../context/LocationContext";
import LocationPicker from "../components/LocationPicker";
import { db } from "../config/firebase";
import { useUser } from "../context/UserContext";
import {
  addDoc,
  collection,
  doc,
  updateDoc,
  Timestamp,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import DateTimePicker from "@react-native-community/datetimepicker";
const EventCreate = () => {
  const [title, setTitle] = useState("");
  const [explanation, setExplanation] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("");
  const { location } = useLocation();
  const handleCreateEvent = async () => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (
      !title ||
      !category ||
      !date ||
      !imageUrl ||
      !explanation ||
      !location
    ) {
      Alert.alert(
        "Missing fields",
        "Please fill out all fields and pick a location."
      );
      return;
    }
    const newEvent = {
      title,
      category,
      date: Timestamp.fromDate(date),
      imageUrl,
      explanation,
      createdBy: user.uid,
      location: {
        address: location?.address || "No address",
        latitude: location?.latitude || 0,
        longitude: location?.longitude || 0,
      },
    };
    try {
      const docRef = await addDoc(collection(db, "events"), newEvent);
      await updateDoc(doc(db, "events", docRef.id), { id: docRef.id });
      Alert.alert("Success", "Event created!");
      setTitle("");
      setCategory("");
      setDate(new Date());
      setImageUrl("");
      setExplanation("");
    } catch (error) {
      console.error("Error adding document: ", error);
      Alert.alert("Error", "Something went wrong");
    }
  };
  const onDateSelected = (event, selectedDate) => {
    if (event.type === "dismissed") {
      setShowDatePicker(false);
      return;
    }
    setShowDatePicker(false);
    if (selectedDate) {
      const updatedDate = new Date(date);
      updatedDate.setFullYear(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate()
      );
      setDate(updatedDate);
    }
  };
  const onTimeSelected = (event, selectedTime) => {
    if (event.type === "dismissed") {
      setShowTimePicker(false);
      return;
    }
    setShowTimePicker(false);
    if (selectedTime) {
      const updatedDate = new Date(date);
      updatedDate.setHours(selectedTime.getHours());
      updatedDate.setMinutes(selectedTime.getMinutes());
      setDate(updatedDate);
    }
  };
  return (
    <LinearGradient
      colors={["#02000cff", "#0c0927ff", "#191936ff"]}
      style={styles.container}
    >
      {" "}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {" "}
        <View style={styles.contentBox}>
          {" "}
          <Text style={styles.txt}>Your Event, Your Vibe</Text>{" "}
          <Text style={styles.txt2}>Let’s Make It Happen!</Text>{" "}
          <TextInput
            style={[styles.inpt, { marginTop: 30 }]}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter a title:"
            placeholderTextColor="#020230ff"
          />{" "}
          <TextInput
            style={styles.inpt}
            value={category}
            onChangeText={setCategory}
            placeholder="Enter a category:"
            placeholderTextColor="#020230ff"
          />{" "}
          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={styles.datePicker}
          >
            {" "}
            <Text style={styles.dateText}>
              {" "}
              Date: {date.toLocaleDateString()}{" "}
            </Text>{" "}
          </TouchableOpacity>{" "}
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onDateSelected}
            />
          )}{" "}
          <TouchableOpacity
            onPress={() => setShowTimePicker(true)}
            style={styles.datePicker}
          >
            {" "}
            <Text style={styles.dateText}>
              {" "}
              Time: {date.toLocaleTimeString()}{" "}
            </Text>{" "}
          </TouchableOpacity>{" "}
          {showTimePicker && (
            <DateTimePicker
              value={date}
              mode="time"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onTimeSelected}
            />
          )}{" "}
          <TextInput
            style={styles.inpt}
            value={imageUrl}
            onChangeText={setImageUrl}
            placeholder="Enter the URL of the event photo:"
            placeholderTextColor="#020230ff"
          />{" "}
          <TextInput
            style={[styles.inpt, { height: 100 }]}
            value={explanation}
            onChangeText={setExplanation}
            placeholder="Add a description:"
            placeholderTextColor="#020230ff"
            multiline
          />{" "}
          <Text style={styles.locationLabel}>Location:</Text>{" "}
          <View style={styles.map}>
            {" "}
            <LocationPicker />{" "}
          </View>{" "}
          <TouchableOpacity onPress={handleCreateEvent}>
            {" "}
            <Text style={styles.crtbutton}>Create event</Text>{" "}
          </TouchableOpacity>{" "}
        </View>{" "}
      </ScrollView>{" "}
    </LinearGradient>
  );
};
export default EventCreate;
const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: { paddingBottom: 200, alignItems: "center" },
  contentBox: { width: "90%" },
  txt: {
    color: "#f1f0f5ff",
    alignSelf: "center",
    marginTop: 35,
    fontSize: 30,
    fontWeight: "bold",
  },
  txt2: {
    color: "#cccad4ff",
    alignSelf: "center",
    marginTop: 10,
    fontSize: 20,
  },
  inpt: {
    borderWidth: 1,
    padding: 10,
    paddingLeft: 20,
    backgroundColor: "#f1f0f5ff",
    borderRadius: 10,
    width: "100%",
    textAlignVertical: "top",
    marginTop: 15,
  },
  datePicker: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#f1f0f5ff",
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
  },
  dateText: { color: "#020230ff" },
  locationLabel: {
    fontSize: 20,
    color: "white",
    marginTop: 25,
    fontWeight: "bold",
  },
  map: {
    width: "100%",
    height: 320,
    backgroundColor: "white",
    marginTop: 5,
    borderRadius: 10,
    overflow: "hidden",
  },
  crtbutton: {
    color: "#f1f0f5ff",
    alignSelf: "center",
    marginTop: 50,
    fontSize: 22,
    fontWeight: "bold",
  },
});
