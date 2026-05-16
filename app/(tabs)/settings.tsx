import { View, Text, StyleSheet, FlatList } from "react-native";
import { useEffect, useState } from "react";

import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default function AlertHistoryScreen() {

  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "alerts"),
      (snapshot) => {

        const list:any[] = [];

        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() });
        });

        setAlerts(list);
      }
    );

    return () => unsubscribe();

  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>

      <Text style={styles.object}>{item.object}</Text>

      <Text style={styles.label}>Location</Text>
      <Text style={styles.value}>{item.location}</Text>

      <Text style={styles.label}>Time</Text>
      <Text style={styles.value}>{item.time}</Text>

    </View>
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Alert History</Text>

      <FlatList
        data={alerts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#EEF3FA",
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
  },

  object: {
    fontSize: 16,
    fontWeight: "700",
    color: "#D32F2F",
    marginBottom: 10,
  },

  label: {
    fontSize: 12,
    color: "#7A8CA5",
  },

  value: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },

});