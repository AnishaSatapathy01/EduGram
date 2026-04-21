import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import db from "../src/db/sqlite";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
type ProgressItem = {
  id: number;
  quizId: string;
  score: number;
};

export default function StudentDashboard() {
  const router = useRouter();
  const [progress] = useState<ProgressItem[]>([]);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [contents, setContents] = useState<any[]>([]);

  const loadContents = () => {
    const result = db.getAllSync("SELECT * FROM content");
    setContents(result as any[]);
  };
   const loadQuizzes = () => {
    const result = db.getAllSync("SELECT * FROM quizzes");
    setQuizzes(result as any);
  };

  useEffect(() => {
    loadQuizzes();
    loadContents();
  }, []);
 
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>DashBoard</Text>
        <Text style={styles.subtitle}>Study today, lead tomorrow. </Text>
        {/* 📚 NCERT Content */}
        <Text style={styles.section}>NCERT Content</Text>
   
        {/* Teacher-added content */}
        {contents.map((item: any) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => router.push(`/ContentScreen?id=${item.id}`)}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.quizArrow}>→</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.divider} />
        {/* 🧠 Quizzes */}
        <Text style={styles.section}>Quizzes</Text>

        {quizzes.map((quiz: any) => (
          <TouchableOpacity
            key={quiz.id}
            style={styles.quizCard}
            onPress={() => router.push(`/QuizScreens?id=${quiz.id}`)}
          >
            <Text style={styles.quizText}>{quiz.title}</Text>
            <Text style={styles.quizArrow}>→</Text>
          </TouchableOpacity>
        ))}
        {/* 📊 Progress */}
        <Text style={styles.section}>Progress</Text>
        {progress.length === 0 ? (
          <Text style={styles.emptyText}>No progress yet</Text>
        ) : (
          progress.map((p) => (
            <View key={p.id} style={styles.progressCard}>
              <Text style={styles.progressText}>
                {p.quizId} → {p.score}/10
              </Text>
            </View>
          ))
        )}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => router.replace("/LoginScreen")}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff", // black theme
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#FF6B00", // orange
  },

  subtitle: {
    fontSize: 18,
    color: "#3b3b3b",
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#e3e0e0",
    marginTop: 20,
  },

  section: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0e0d0d",
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#cfcfcf",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    justifyContent: "space-between",
  },

  cardTitle: {
    color: "#0e0d0d",
    fontWeight: "700",
  },

  cardSubtitle: {
    color: "#4a4a4a",
    marginTop: 5,
  },

  quizCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FF6B00",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  quizText: {
    color: "#000",
    fontWeight: "700",
  },

  quizArrow: {
    color: "#000",
    fontSize: 18,
    fontWeight: "900",
  },

  progressCard: {
    backgroundColor: "#1c1c1c",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  progressText: {
    color: "#fff",
  },

  emptyText: {
    color: "#777",
    fontStyle: "italic",
  },
  logoutBtn: {
    marginTop: 30,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#222",
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontWeight: "700",
  },
});
