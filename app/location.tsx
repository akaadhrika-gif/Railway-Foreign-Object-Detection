import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function LocationScreen() {

  const { object, location } = useLocalSearchParams();

  return (
    <View style={styles.container}>

      <Text style={styles.header}>Detection Location</Text>

      <View style={styles.card}>

        <Ionicons name="location-sharp" size={50} color="#C62828" />

        <Text style={styles.title}>Object Detected</Text>

        <Text style={styles.object}>{object}</Text>

        <Text style={styles.label}>Location</Text>

        <Text style={styles.value}>{location}</Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#EAF0F6",
    alignItems: "center",
    paddingTop: 60,
  },

  header: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#fff",
    width: "85%",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
  },

  title: {
    fontWeight: "700",
    marginVertical: 10,
  },

  object: {
    fontSize: 18,
    fontWeight: "700",
    color: "#C62828",
    marginBottom: 10,
  },

  label: {
    color: "#777",
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
  }

});