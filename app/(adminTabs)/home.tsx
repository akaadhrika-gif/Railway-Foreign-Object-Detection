import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";

import { db } from "../firebase";
import { collection, getDocs, doc, deleteDoc, addDoc } from "firebase/firestore";

export default function HomeScreen() {

  const [users, setUsers] = useState<any[]>([]);

  const loadUsers = async () => {

    const querySnapshot = await getDocs(collection(db, "users"));

    const list: any[] = [];

    querySnapshot.forEach((docSnap) => {
      list.push({ id: docSnap.id, ...docSnap.data() });
    });

    setUsers(list);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const approveUser = async (user:any) => {

    await addDoc(collection(db, "approved_users"), {
      name: user.name || "",
      email: user.email || "",
      empId: user.empId || "Not Provided"
    });

    await deleteDoc(doc(db, "users", user.id));

    loadUsers();
  };

  const rejectUser = async (user:any) => {

    await addDoc(collection(db, "rejected_users"), {
      name: user.name || "",
      email: user.email || "",
      empId: user.empId || "Not Provided"
    });

    await deleteDoc(doc(db, "users", user.id));

    loadUsers();
  };

  const renderItem = ({ item }:any) => (

    <View style={styles.card}>

      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.email}</Text>
      <Text>Employee ID: {item.empId || "Not Provided"}</Text>

      <View style={styles.buttons}>

        <TouchableOpacity
          style={styles.approve}
          onPress={() => approveUser(item)}
        >
          <Text style={styles.btnText}>Approve</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reject}
          onPress={() => rejectUser(item)}
        >
          <Text style={styles.btnText}>Reject</Text>
        </TouchableOpacity>

      </View>

    </View>
  );

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Pending User Approvals</Text>

      <FlatList
        data={users}
        keyExtractor={(item)=>item.id}
        renderItem={renderItem}
      />

    </View>

  );
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#EEF3FA",
padding:20
},

title:{
fontSize:22,
fontWeight:"700",
marginBottom:20
},

card:{
backgroundColor:"#FFF",
borderRadius:12,
padding:16,
marginBottom:15
},

name:{
fontSize:16,
fontWeight:"700"
},

buttons:{
flexDirection:"row",
marginTop:10
},

approve:{
backgroundColor:"#2E7D32",
padding:10,
borderRadius:8,
marginRight:10
},

reject:{
backgroundColor:"#C62828",
padding:10,
borderRadius:8
},

btnText:{
color:"#FFF",
fontWeight:"600"
}

});