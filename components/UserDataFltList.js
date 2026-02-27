import React from 'react'
import { FlatList, View,Text,StyleSheet } from 'react-native'
 
const users= [
    {id:1, name:"Steve",age:22},
    {id:2, name:"Jonathan",age:20},
    {id:3, name:"Dustin",age:19}
]
 
const styles= StyleSheet.create({
    container:{
        padding:80
    },
    row:{
        flexDirection:'row'
    },
    header:{
        flex:1,
        fontWeight:'bold',
        borderWidth:1,
        padding:10,
        color:'white'
    },
    cell:{
        flex:1,
        borderWidth:1,
        padding:10,
        color:'white'
 
    }
})
export default function UserDatFlatList() {
  return (
    <View style={styles.container}>UserDatFlatList
 
        <View style={styles.row}>
            <Text style={styles.header}>Id</Text>
            <Text style={styles.header}>Name</Text>
            <Text style={styles.header}>Age</Text>
        </View>
 
        <FlatList data={users} keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
            <View style={styles.row}>
                <Text style={styles.cell}>{item.id}</Text>
                <Text style={styles.cell}>{item.name}</Text>
                <Text style={styles.cell}>{item.age}</Text>
            </View>    
        )}
        />
    </View>
  )
}