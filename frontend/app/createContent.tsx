import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import db from "../src/db/sqlite";
export default function CreateContent() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [message, setMessage] = useState("");

const handleSave = () => {
  if (!title || !desc) {
    setMessage("Please fill all fields");
    return;
  }

  db.runSync(
    "INSERT INTO content (title, description) VALUES (?, ?)",
    [title, desc]
  );

  setMessage("Content saved successfully!");
  setTitle("");
  setDesc("");
};

  return (
    <>
      <Stack.Screen options={{ title: "Add Content" }} />

      <View style={styles.container}>
        <Text style={styles.title}>📚 Add Study Content</Text>

        <TextInput
          placeholder="Title"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          placeholder="Description"
          style={[styles.input, { height: 100 }]}
          multiline
          value={desc}
          onChangeText={setDesc}
        />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.btnText}>Save</Text>
        </TouchableOpacity>

        {message ? <Text style={styles.msg}>{message}</Text> : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#FF6B00",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: { fontWeight: "700" },
  msg: { marginTop: 10, color: "green" },
});