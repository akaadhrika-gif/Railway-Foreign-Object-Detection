import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { router } from "expo-router";

export default function DashboardScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const time = currentTime.toLocaleTimeString();
  const date = currentTime.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.time}>{time}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <Text style={styles.header}>RailGuard</Text>
      </View>

      <View style={styles.statusCard}>
        <Text style={styles.statusText}>TRACK SAFE</Text>
        
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>System Status : Online</Text>
        
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/alert")}
      >
        <Text style={styles.buttonText}>View Alerts</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF3FA",
    padding: 20,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0B1C2D",
  },

  time: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0B1C2D",
  },

  date: {
    fontSize: 13,
    color: "#5F6F81",
  },

  statusCard: {
    backgroundColor: "#2E7D32",
    borderRadius: 16,
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 24,
  },

  statusText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
  },

  subText: {
    color: "#E0E0E0",
    marginTop: 8,
    fontSize: 16,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    marginBottom: 30,
    elevation: 2,
  },

  infoText: {
    fontSize: 14,
    color: "#5F6F81",
    marginBottom: 6,
  },

  button: {
    backgroundColor: "#0B1C2D",
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});