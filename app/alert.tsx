import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";

export default function AlertsScreen() {

  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {

    console.log("ALERT SCREEN OPENED");

    const unsubscribe = onSnapshot(collection(db, "alerts"), (snapshot) => {
      
      console.log("DOC COUNT:", snapshot.docs.length);

      const alertList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      
      console.log("ALERT DATA:", alertList);

      setAlerts(alertList);
      console.log("ALERTS:", alertList.length);
    });

    return () => unsubscribe();

  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.headerTitle}>Alerts</Text>

      <ScrollView showsVerticalScrollIndicator={false}>

        {alerts.length === 0 && (
          <Text style={{ textAlign: "center", marginTop: 20 }}>No alerts found</Text>
        )}

        {alerts.map((alert) => (

          <TouchableOpacity
            key={alert.id}
            style={[styles.card, styles.alertCard]}
            onPress={() =>
              router.push({
                pathname: "/location",
                params: {
                  object: alert.object,
                  risk: alert.risk_level,
                },
              })
            }
          >

            <View style={styles.row}>
              <Text style={styles.alertText}>ALERT</Text>
              <Ionicons name="warning" color="#C62828" size={20} />
            </View>

            {/* SHOW IMAGE FROM BASE64 SNAPSHOT */}
            {alert.snapshot && alert.snapshot.length > 20 && (
              <Image
                source={{ uri: `data:image/jpeg;base64,${alert.snapshot}` }}
                style={styles.alertImage}
              />
            )}

            <Text style={styles.title}>Object Detected</Text>
            <Text>Object: {alert.object}</Text>
            <Text>Confidence: {(alert.confidence * 100).toFixed(1)}%</Text>
            <Text>Risk Level: {alert.risk_level}</Text>
            <Text>Status: {alert.condition}</Text>

          </TouchableOpacity>

        ))}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#EAF0F6",
    padding: 16,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#C62828",
    textAlign: "center",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  alertCard: {
    borderWidth: 1,
    borderColor: "#C62828",
    backgroundColor: "#FDECEA",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  alertText: {
    color: "#C62828",
    fontWeight: "700",
  },

  title: {
    fontWeight: "700",
    marginVertical: 6,
  },

  alertImage: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    marginVertical: 8,
  }

});