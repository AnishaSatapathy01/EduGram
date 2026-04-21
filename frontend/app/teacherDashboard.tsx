import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter, Stack } from "expo-router";

export default function TeacherDashboard() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView style={styles.container}>
        {/* Title */}
        <Text style={styles.title}>Teacher Dashboard</Text>
        <Text style={styles.subtitle}>
          Manage your classes and students
        </Text>

        {/* Section */}
        <Text style={styles.section}>Actions</Text>

        {/* Add Content */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/createContent")}
        >
          <Text style={styles.cardText}>📚 Add Study Content</Text>
        </TouchableOpacity>

        {/* Create Quiz */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/createQuiz")}
        >
          <Text style={styles.cardText}>🧠 Create Quiz</Text>
        </TouchableOpacity>

        {/* View Students */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/students")}
        >
          <Text style={styles.cardText}>👨‍🎓 View Students</Text>
        </TouchableOpacity>

        {/* Logout */}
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
    backgroundColor: "#ffffff",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#FF6B00",
  },

  subtitle: {
    fontSize: 16,
    color: "#444",
    marginBottom: 20,
  },

  section: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#FF6B00",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  cardText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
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