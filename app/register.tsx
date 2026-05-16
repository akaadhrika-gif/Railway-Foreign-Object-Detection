import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { useState } from "react";
import { router } from "expo-router";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [empId, setEmpId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {

    if (!name || !email || !phone || !empId || !password || !confirmPassword) {
      Alert.alert("Fill all the fields first ");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Oops", "Passwords don’t match");
      return;
    }

    try {

      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await setDoc(doc(db, "users", userCred.user.uid), {
        name,
        email,
        phone,
        empId,
        role: "user",
        verified: false,
      });

      Alert.alert("Success 🎉", "Registered! Waiting for admin approval.");

      router.replace("/login");

    } catch (e: any) {

      if (e?.code === "auth/email-already-in-use") {
        Alert.alert(
          "Already registered",
          "This email is already registered. Try logging in 🙂"
        );
        router.replace("/login");
      } 
      else if (e?.code === "auth/invalid-email") {
        Alert.alert("Invalid email", "Please enter a valid email address.");
      } 
      else if (e?.code === "auth/weak-password") {
        Alert.alert("Weak password", "Password must be at least 6 characters.");
      } 
      else {
        Alert.alert("Register failed", e?.message || "Something went wrong");
      }
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* Logo */}
      <View style={styles.logoWrapper}>
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* App Name */}
      <Text style={styles.appName}>RailGuard</Text>

      {/* Title */}
      <Text style={styles.title}>Register</Text>

      {/* Name */}
      <View style={styles.inputCard}>
        <TextInput
          placeholder="Name"
          onChangeText={setName}
        />
      </View>

      {/* Email */}
      <View style={styles.inputCard}>
        <TextInput
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
        />
      </View>

      {/* Phone */}
      <View style={styles.inputCard}>
        <TextInput
          placeholder="Phone"
          keyboardType="phone-pad"
          onChangeText={setPhone}
        />
      </View>

      {/* Employee ID */}
      <View style={styles.inputCard}>
        <TextInput
          placeholder="Employee ID"
          onChangeText={setEmpId}
        />
      </View>

      {/* Password */}
      <View style={styles.inputCard}>
        <TextInput
          placeholder="Password"
          secureTextEntry
          onChangeText={setPassword}
        />
      </View>

      {/* Confirm Password */}
      <View style={styles.inputCard}>
        <TextInput
          placeholder="Confirm Password"
          secureTextEntry
          onChangeText={setConfirmPassword}
        />
      </View>

      {/* Register Button */}
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      {/* Login Navigation */}
      <View style={styles.loginContainer}>
        <Text style={styles.loginText}>Already have an account? </Text>

        <TouchableOpacity onPress={() => router.replace("/login")}>
          <Text style={styles.loginLink}>Login</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: "#EEF3FA",
    padding: 24,
    alignItems: "center",
  },

  logoWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    overflow: "hidden",
  },

  logo: {
    width: 60,
    height: 60,
  },

  appName: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
    color: "#0B1C2D",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    color: "#0B1C2D",
  },

  inputCard: {
    width: "100%",
    height: 52,
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: "center",
    marginBottom: 14,
    elevation: 2,
  },

  button: {
    backgroundColor: "#0B1C2D",
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginTop: 20,
  },

  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },

  loginContainer: {
    flexDirection: "row",
    marginTop: 20,
  },

  loginText: {
    color: "#6B7C93",
  },

  loginLink: {
    color: "#D32F2F",
    fontWeight: "600",
  },

});