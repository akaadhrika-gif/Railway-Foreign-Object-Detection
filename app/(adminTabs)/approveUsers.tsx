import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useEffect, useState } from "react";

import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

export default function ApproveUsersScreen() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const snap = await getDocs(collection(db, "users"));

    const list: any[] = [];

    snap.forEach((d) => {
      list.push({ id: d.id, ...d.data() });
    });

    setUsers(list);
  };

  const approveUser = async (user: any) => {
    await addDoc(collection(db, "approved_users"), user);

    await deleteDoc(doc(db, "users", user.id));

    Alert.alert("Approved", "User approved successfully");

    loadUsers();
  };

  const rejectUser = async (user: any) => {
    await addDoc(collection(db, "rejected_users"), user);

    await deleteDoc(doc(db, "users", user.id));

    Alert.alert("Rejected", "User rejected");

    loadUsers();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pending User Approvals</Text>

      {users.map((u) => (
        <View key={u.id} style={styles.card}>
          <Text style={styles.name}>{u.name}</Text>
          <Text>{u.email}</Text>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.approve}
              onPress={() => approveUser(u)}
            >
              <Text style={styles.btnText}>Approve</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.reject}
              onPress={() => rejectUser(u)}
            >
              <Text style={styles.btnText}>Reject</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  card: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 10,
  },

  name: {
    fontWeight: "600",
  },

  buttons: {
    flexDirection: "row",
    marginTop: 10,
  },

  approve: {
    backgroundColor: "green",
    padding: 8,
    borderRadius: 6,
    marginRight: 10,
  },

  reject: {
    backgroundColor: "red",
    padding: 8,
    borderRadius: 6,
  },

  btnText: {
    color: "white",
  },
});
