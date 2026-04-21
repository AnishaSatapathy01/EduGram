import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { Stack } from "expo-router";

const dummyStudents = [
  { id: "1", name: "Rahul", grade: "8th" },
  { id: "2", name: "Ananya", grade: "9th" },
  { id: "3", name: "Arjun", grade: "10th" },
];

export default function Students() {
  return (
    <>
      <Stack.Screen options={{ title: "Students" }} />

      <View style={styles.container}>
        <Text style={styles.title}>👨‍🎓Students</Text>

        <FlatList
          data={dummyStudents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.grade}>Class {item.grade}</Text>
            </View>
          )}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  card: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: { fontWeight: "700" },
  grade: { color: "#555" },
});