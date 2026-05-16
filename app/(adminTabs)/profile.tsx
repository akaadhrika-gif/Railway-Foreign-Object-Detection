import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from "react-native";

import { useEffect, useState } from "react";

import { signOut } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";

import { auth, db } from "../firebase";
import { router } from "expo-router";

export default function AdminProfile() {

  const [approvedUsers, setApprovedUsers] = useState<any[]>([]);
  const [rejectedUsers, setRejectedUsers] = useState<any[]>([]);
  const [adminEmail, setAdminEmail] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {

      const user = auth.currentUser;
      if (user) {
        setAdminEmail(user.email || "");
      }

      const snap = await getDocs(collection(db, "users"));

      const approved: any[] = [];
      const rejected: any[] = [];

      snap.forEach((doc) => {

        const data = doc.data();

        if (data.role === "admin") return;

        if (data.verified) {
          approved.push(data);
        } else {
          rejected.push(data);
        }

      });

      setApprovedUsers(approved);
      setRejectedUsers(rejected);

    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = async () => {

    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      Alert.alert("Error", "Logout failed");
    }

  };

  return (

    <ScrollView style={styles.container}>

      {/* ADMIN CARD */}
      <View style={styles.adminCard}>
        <Text style={styles.title}>Admin Profile</Text>
        <Text style={styles.email}>{adminEmail}</Text>
      </View>


      {/* APPROVED USERS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Approved Users</Text>

        {approvedUsers.map((user, index) => (
          <View key={index} style={styles.userCard}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        ))}

      </View>


      {/* REJECTED USERS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rejected Users</Text>

        {rejectedUsers.map((user, index) => (
          <View key={index} style={styles.userCard}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        ))}

      </View>


      {/* LOGOUT BUTTON */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>

  );
}


/* ================= STYLES ================= */

const styles = StyleSheet.create({

container: {
  flex: 1,
  backgroundColor: "#EEF3FA",
  padding: 20
},

adminCard: {
  backgroundColor: "white",
  padding: 18,
  borderRadius: 14,
  marginBottom: 25,
  elevation: 3
},

title: {
  fontSize: 22,
  fontWeight: "700",
  marginBottom: 4
},

email: {
  color: "#6B7C93"
},

section: {
  marginBottom: 25
},

sectionTitle: {
  fontSize: 18,
  fontWeight: "600",
  marginBottom: 12
},

userCard: {
  backgroundColor: "white",
  padding: 16,
  borderRadius: 12,
  marginBottom: 10,
  elevation: 2
},

userName: {
  fontSize: 16,
  fontWeight: "600"
},

userEmail: {
  color: "#6B7C93",
  marginTop: 3
},

logoutButton: {
  marginTop: 20,
  backgroundColor: "#D32F2F",
  height: 55,
  borderRadius: 28,
  justifyContent: "center",
  alignItems: "center"
},

logoutText: {
  color: "white",
  fontSize: 16,
  fontWeight: "600"
}

});