import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import Entypo from "@expo/vector-icons/Entypo";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView } from "react-native-gesture-handler";
import EventTabs from "../navigation/EventTabs";
import { useUser } from "../context/UserContext";
import { useNavigation } from "@react-navigation/native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useEffect } from "react";
import { getAuth, signOut } from "firebase/auth";

const Profile = () => {
  const { user, setUser } = useUser();
  const navigation = useNavigation();
  const handleLogout = async () => {
    const auth = getAuth();
    try {
      await signOut(auth);
      setUser(null);
      navigation.replace("Login");
    } catch (error) {
      console.error("Error", error);
    }
  };

  useEffect(() => {
    if (!user || user.role === "guest") {
      navigation.navigate("Home");
    }
  }, [user]);

  return (
    <LinearGradient
      colors={["#02000cff", "#0c0927ff", "#191936ff"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView>
        <ScrollView
          contentContainerStyle={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <TouchableOpacity style={styles.lout} onPress={handleLogout}>
            <Entypo name="log-out" size={28} color="#bcbcdac5" />
            <Text
              style={{ color: "#bcbcdac5", fontSize: 15, fontWeight: "bold" }}
            >
              Log Out
            </Text>
          </TouchableOpacity>
          <View
            style={{
              width: 130,
              height: 130,
              borderRadius: 65,
              backgroundColor: "white",
              marginTop: 40,
            }}
          ></View>

          {user ? (
            <>
              <Text style={{ color: "#454566ff", fontSize: 30, marginTop: 20 }}>
                {user.name} {user.surname}
              </Text>
              <Text style={{ color: "#696975ff", fontSize: 18, marginTop: 8 }}>
                {user.email}
              </Text>
            </>
          ) : (
            <Text style={{ color: "#aaa", marginTop: 20 }}>Loading...</Text>
          )}

          <View
            style={{
              width: "100%",
              height: 457,
              marginTop: 30,
            }}
          >
            <EventTabs />
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Profile;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    padding: 5,
    alignItems: "center",
  },
  lout: {
    flexDirection: "row",
    marginTop: 60,
    alignSelf: "flex-end",
  },
});
