import { View, Text, StyleSheet, FlatList } from "react-native";
import { useEffect, useState } from "react";

import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function AlertHistoryScreen(){

const [alerts,setAlerts] = useState<any[]>([]);

const loadAlerts = async()=>{

const snapshot = await getDocs(collection(db,"alerts"));

const list:any[]=[];

snapshot.forEach((doc)=>{
list.push({id:doc.id,...doc.data()});
});

setAlerts(list);

};

useEffect(()=>{
loadAlerts();
},[]);

return(

<View style={styles.container}>

<Text style={styles.title}>Alert History</Text>

<FlatList
data={alerts}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<View style={styles.card}>
<Text style={styles.object}>{item.object}</Text>
<Text>Location: {item.location}</Text>
</View>
)}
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
marginBottom:15,
borderLeftWidth:5,
borderLeftColor:"#C62828"
},

object:{
fontWeight:"700",
color:"#C62828"
}

});