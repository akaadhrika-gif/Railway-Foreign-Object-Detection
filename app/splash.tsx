import { View, Text, StyleSheet, Image } from "react-native";
import { useEffect } from "react";
import { router } from "expo-router";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 2500); // 2.5 seconds splash

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Logo Circle */}
      <View style={styles.logoWrapper}>
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* App Name */}
      <Text style={styles.title}>
        Rail<Text style={styles.red}>Guard</Text>
      </Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Railway Foreign Object Detection System
      </Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1C2D",
    justifyContent: "center",
    alignItems: "center",
  },

  logoWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  logo: {
    width: 55,
    height: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  red: {
    color: "#C62828",
  },

  subtitle: {
    fontSize: 14,
    color: "#B0BEC5",
    textAlign: "center",
    paddingHorizontal: 40,
  },
});
