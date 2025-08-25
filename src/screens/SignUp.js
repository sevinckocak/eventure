import { LinearGradient } from "expo-linear-gradient";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import { updateProfile } from "firebase/auth";
import { Alert } from "react-native";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";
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
import Login from "./Login";

export const SignUp = () => {
  const nav = useNavigation();
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    if (!name || !surname || !email || !password) {
      Alert.alert("Please fill in all fields.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: `${name} ${surname}`,
      });
      await setDoc(doc(db, "users", userCredential.user.uid), {
        uid: userCredential.user.uid,
        name: name,
        surname: surname,
        email: email,
        createdAt: new Date(),
        role: "user",
      });

      nav.navigate("Login");
    } catch (error) {
      console.log(error);

      Alert.alert("Error", error.message);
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
            value={name}
            onChangeText={setName}
            placeholder="Name:"
            placeholderTextColor="#020230ff"
          ></TextInput>

          <TextInput
            style={st.input}
            value={surname}
            onChangeText={setSurname}
            placeholder="Surname:"
            placeholderTextColor="#020230ff"
          ></TextInput>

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
          onPress={handleSignUp}
        >
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>
            Sign up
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
