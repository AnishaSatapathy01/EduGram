import { useLocalSearchParams, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import db from "../src/db/sqlite";

export default function ContentScreen() {
  const { id } = useLocalSearchParams();
  const [content, setContent] = useState<any>(null);

  useEffect(() => {
    const result = db.getAllSync(
      "SELECT * FROM content WHERE id = ?",
      [String(id)]
    ) as any[];
    if (result.length > 0) setContent(result[0]);
  }, [id]);

  if (!content) return <Text style={{ padding: 20 }}>Loading...</Text>;

  return (
    <>
      <Stack.Screen options={{ title: content.title }} />
      <ScrollView style={styles.container}>
        <Text style={styles.title}>{content.title}</Text>
        <Text style={styles.description}>{content.description}</Text>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "800", color: "#FF6B00", marginBottom: 16 },
  description: { fontSize: 16, color: "#333", lineHeight: 26 },
});