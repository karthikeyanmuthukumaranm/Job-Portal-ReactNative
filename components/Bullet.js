import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

export default function TaskList() {

  const tasks = [
    "Learn React Native",
    "Practice FlatList",
    "Build Mini Project",
    "Push to GitHub",
  ];

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.text}>{item}</Text>
    </View>
  );

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  bullet: {
    fontSize: 20,
    marginRight: 10,
  },
  text: {
    fontSize: 16,
  },
});