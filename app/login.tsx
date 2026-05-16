import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";

import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";

import { auth, db } from "./firebase"; // ⚠️ adjust if firebase.ts is elsewhere

export default function LoginScreen() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password");
      return;
    }

    try {

      const userCred = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      console.log("LOGIN SUCCESS UID:", userCred.user.uid);

      const userEmail = email.trim();
      // ADMIN LOGIN
if (userEmail === "akaadhrika@gmail.com") {
  console.log("Admin login");
  router.replace("/home");
  return;
}


      // Approved Users
      const approvedQuery = query(
        collection(db, "approved_users"),
        where("email", "==", userEmail)
      );

      const approvedSnap = await getDocs(approvedQuery);

      if (!approvedSnap.empty) {
        console.log("Approved user found");
        router.replace("/(tabs)");
        return;
      }

      // Pending Users
      const pendingQuery = query(
        collection(db, "users"),
        where("email", "==", userEmail)
      );

      const pendingSnap = await getDocs(pendingQuery);

      if (!pendingSnap.empty) {
        Alert.alert("Pending", "Waiting for admin approval");
        return;
      }

      // Rejected Users
      const rejectedQuery = query(
        collection(db, "rejected_users"),
        where("email", "==", userEmail)
      );

      const rejectedSnap = await getDocs(rejectedQuery);

      if (!rejectedSnap.empty) {
        Alert.alert("Rejected", "Your request was rejected by admin");
        return;
      }

      Alert.alert("Error", "User profile not found");

    } catch (error: any) {

      console.log("LOGIN ERROR:", error);

      if (error.code === "auth/invalid-credential") {
        Alert.alert("Login Failed", "Incorrect email or password");
      } else {
        Alert.alert("Login Failed", error.message);
      }

    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.logoWrapper}>
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.appName}>
        Rail<Text style={{ color: "#D32F2F" }}>Guard</Text>
      </Text>

      <Text style={styles.title}>Login</Text>

      <View style={styles.inputCard}>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#8A8A8A"
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.inputCard}>
        <TextInput
          placeholder="Password"
          placeholderTextColor="#8A8A8A"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.register}>
        <Text style={styles.registerText}>Don’t have an account? </Text>
        <Text
          style={styles.registerLink}
          onPress={() => router.replace("/register")}
        >
          Register
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF3FA",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 80,
  },

  logoWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    marginBottom: 12,
    overflow: "hidden",
  },

  logo: {
    width: 82,
    height: 82,
  },

  appName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0B1C2D",
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#0B1C2D",
    marginBottom: 30,
  },

  inputCard: {
    width: "100%",
    height: 54,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    justifyContent: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
    elevation: 2,
  },

  input: {
    fontSize: 15,
    color: "#000",
  },

  loginButton: {
    width: "100%",
    height: 54,
    borderRadius: 27,
    backgroundColor: "#0B1C2D",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  register: {
    flexDirection: "row",
    marginTop: 26,
  },

  registerText: {
    fontSize: 13,
    color: "#6B7C93",
  },

  registerLink: {
    fontSize: 13,
    color: "#D32F2F",
    fontWeight: "600",
  },
});
