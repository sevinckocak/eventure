import { LinearGradient } from "expo-linear-gradient";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import { Alert } from "react-native";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Logo from "../components/Logo";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";

export const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Please fill in all fields.");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigation.navigate("Main");
    } catch (error) {
      console.log(error);
      Alert.alert("Input is incorrect", error.message);
    }
  };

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
        </View>
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            marginTop: 30,
            width: "100%",
            height: 280,
          }}
        >
          <TextInput
            style={st.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email:"
            placeholderTextColor="#020230ff"
            keyboardType="email-address"
          ></TextInput>

          <TextInput
            style={st.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Password:"
            placeholderTextColor="#020230ff"
            secureTextEntry={true}
          ></TextInput>
        </View>
        <TouchableOpacity
          style={{ justifyContent: "center", alignItems: "center" }}
          onPress={handleLogin}
        >
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>
            Login
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};
const st = StyleSheet.create({
  input: {
    borderWidth: 1,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 20,
    width: "80%",
    height: 40,
    marginTop: 15,
  },
});
