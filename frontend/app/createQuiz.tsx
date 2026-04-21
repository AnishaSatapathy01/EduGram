import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Stack } from "expo-router";
import db from "@/src/db/sqlite";

export default function createQuiz() {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    answer: "",
  });

  // ➕ Add question to local list
  const addQuestion = () => {
    const { question, option1, option2, option3, option4, answer } = form;

    if (!question || !option1 || !option2 || !option3 || !option4 || !answer) {
      setMessage("Fill all fields");
      return;
    }

    // optional safety check
    if (![option1, option2, option3, option4].includes(answer)) {
      setMessage("Answer must match one of the options");
      return;
    }

    setQuestions([...questions, form]);

    setForm({
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      answer: "",
    });

    setMessage("Question added");
  };

  // 💾 Save full quiz
  const saveQuiz = () => {
  if (!title) { setMessage("Enter quiz title"); return; }
  if (questions.length === 0) { setMessage("Add at least one question"); return; }

  const result = db.runSync("INSERT INTO quizzes (title) VALUES (?)", [title]);
  const quizId = result.lastInsertRowId;

  questions.forEach((q) => {
    db.runSync(
      `INSERT INTO questions (quizId, question, option1, option2, option3, option4, answer)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [quizId, q.question, q.option1, q.option2, q.option3, q.option4, q.answer]
    );
  });

  setMessage("Quiz saved successfully!");
  setTitle("");
  setQuestions([]);
}; 

  return (
    <>
      <Stack.Screen options={{ title: "Create Quiz" }} />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Create Quiz</Text>

        {/* 📌 Quiz Title */}
        <TextInput
          placeholder="Quiz Title"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />

        {/* ❓ Question */}
        <TextInput
          placeholder="Question"
          style={styles.input}
          value={form.question}
          onChangeText={(t) => setForm({ ...form, question: t })}
        />

        {/* 🔘 Options */}
        <TextInput
          placeholder="Option 1"
          style={styles.input}
          value={form.option1}
          onChangeText={(t) => setForm({ ...form, option1: t })}
        />
        <TextInput
          placeholder="Option 2"
          style={styles.input}
          value={form.option2}
          onChangeText={(t) => setForm({ ...form, option2: t })}
        />
        <TextInput
          placeholder="Option 3"
          style={styles.input}
          value={form.option3}
          onChangeText={(t) => setForm({ ...form, option3: t })}
        />
        <TextInput
          placeholder="Option 4"
          style={styles.input}
          value={form.option4}
          onChangeText={(t) => setForm({ ...form, option4: t })}
        />

        {/* ✅ Correct Answer */}
        <TextInput
          placeholder="Correct Answer"
          style={styles.input}
          value={form.answer}
          onChangeText={(t) => setForm({ ...form, answer: t })}
        />

        {/* ➕ Add Question */}
        <TouchableOpacity style={styles.addBtn} onPress={addQuestion}>
          <Text style={{ fontWeight: "700" }}>Add Question</Text>
        </TouchableOpacity>

        <Text style={{ marginBottom: 10 }}>
          Total Questions: {questions.length}
        </Text>

        {/* 💾 Save Quiz */}
        <TouchableOpacity style={styles.saveBtn} onPress={saveQuiz}>
          <Text style={{ fontWeight: "700" }}>Save Quiz</Text>
        </TouchableOpacity>

        {message ? <Text style={{ marginTop: 10 }}>{message}</Text> : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 15 },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },

  addBtn: {
    backgroundColor: "#ccc",
    padding: 12,
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 8,
  },

  saveBtn: {
    backgroundColor: "#FF6B00",
    padding: 14,
    alignItems: "center",
    borderRadius: 10,
  },
});