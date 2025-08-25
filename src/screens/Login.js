import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Pressable,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import Logo from "../components/Logo";
import AntDesign from "@expo/vector-icons/AntDesign";
import { SignUp } from "./SignUp";
import { useNavigation } from "@react-navigation/native";
import { useUser } from "../context/UserContext";

const Login = () => {
  const navigation = useNavigation();
  const { setUser } = useUser();
  return (
    <LinearGradient colors={["#040306", "#131624"]} style={{ flex: 1 }}>
      <SafeAreaView>
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            marginTop: 200,
          }}
        >
          <Logo />
          <Text
            style={{
              color: "white",
              fontSize: 30,
              fontWeight: "bold",
              marginTop: 20,
            }}
          >
            Eventure
          </Text>
          <Text
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "bold",
              marginTop: 5,
            }}
          >
            Adventure awaits...
          </Text>
        </View>
        <TouchableOpacity
          style={st.box}
          onPress={() => navigation.navigate("SignIn")}
        >
          <Text style={st.txt}>Sign In with Eventure</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[st.box, { flexDirection: "row", alignItems: "center" }]}
          onPress={() => {
            setUser({ role: "guest" });
            navigation.navigate("Main");
          }}
        >
          <AntDesign name="user" size={20} color="#0D002F" />
          <Text style={[st.txt, { marginLeft: 10 }]}>Continue as Guest</Text>
        </TouchableOpacity>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", marginTop: 100, fontSize: 18 }}>
            Don't have an account?
          </Text>
          <TouchableOpacity
            style={[st.box, { width: 100, marginTop: 10 }]}
            onPress={() => navigation.navigate("SignUp")}
          >
            <Text style={st.txt}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};
const st = StyleSheet.create({
  box: {
    backgroundColor: "white",
    padding: 10,
    marginLeft: "auto",
    marginRight: "auto",
    width: 300,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 35,
  },
  txt: {
    justifyContent: "center",
    alignItems: "center",
    color: "#0D002F",
    fontSize: 16,
  },
});

export default Login;
