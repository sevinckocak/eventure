import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { getAuth } from "firebase/auth";
import { doc, setDoc, deleteDoc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export const EventCard = ({ event, showActions = false }) => {
  const [liked, setLiked] = useState(false);
  const auth = getAuth();
  const user = auth.currentUser;
  const navigation = useNavigation();

  const isOwner = user && event.createdBy === user.uid;

  useEffect(() => {
    const checkIfFavorited = async () => {
      if (!user) return;
      const favoriteRef = doc(db, "users", user.uid, "favorites", event.id);
      const docSnap = await getDoc(favoriteRef);
      if (docSnap.exists()) {
        setLiked(true);
      }
    };

    checkIfFavorited();
  }, []);

  const handleFavoriteToggle = async () => {
    if (!user) return;

    const favoriteRef = doc(db, "users", user.uid, "favorites", event.id);

    if (liked) {
      await deleteDoc(favoriteRef);
      console.log(`Removed from favorites: ${event.id}`);
    } else {
      await setDoc(favoriteRef, {
        title: event.title,
        imageUrl: event.imageUrl,
        date: event.date,
        location: event.location,
      });
      console.log(`Added to favorite: ${event.id}`);
    }

    setLiked(!liked);
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Event",
      "Are you sure you want to delete this event?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "events", event.id));
              Alert.alert("The event was deleted");
            } catch (error) {
              console.error("Error:", error);
              Alert.alert("An error occurred while deleting the event.");
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleEdit = () => {
    navigation.navigate("UpdateEvent", { event });
  };

  const formattedDate =
    event.date?.toDate?.().toLocaleString?.() || "Tarih bulunamadı";

  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("EventDetail", { id: event.id })}
      >
        <TouchableOpacity
          onPress={handleFavoriteToggle}
          style={styles.heartIcon}
        >
          <MaterialIcons
            name="favorite"
            size={28}
            color={liked ? "red" : "white"}
          />
        </TouchableOpacity>

        <View style={styles.imageContainer}>
          <Image
            source={{ uri: event.imageUrl }}
            style={styles.eventImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle}>{event.title}</Text>

          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={16} color="#8B8B8B" />
            <Text style={styles.locationText}>
              {event.location?.address || "Adres bilgisi yok"}
            </Text>
          </View>

          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={16} color="#8B8B8B" />
            <Text style={styles.dateText}>{formattedDate}</Text>
          </View>

          {isOwner && showActions && (
            <View style={styles.ownerButtons}>
              <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
                <Text style={styles.editButtonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleDelete}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginRight: 16,
    marginLeft: 4,
  },
  card: {
    backgroundColor: "#2A2A3A",
    borderRadius: 12,
    width: width * 0.7,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    position: "relative",
  },
  imageContainer: {
    height: 120,
    backgroundColor: "#E5E5E5",
  },
  eventImage: {
    width: "100%",
    height: "100%",
  },
  eventInfo: {
    padding: 16,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  locationText: {
    fontSize: 14,
    color: "#8B8B8B",
    marginLeft: 8,
    flex: 1,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    fontSize: 14,
    color: "#8B8B8B",
    marginLeft: 8,
  },
  heartIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 10,
  },
  ownerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  editButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: "#F44336",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
