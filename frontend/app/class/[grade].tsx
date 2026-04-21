import { useLocalSearchParams, Stack } from "expo-router";
import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function ClassScreen() {
  const { grade } = useLocalSearchParams();

  // 📚 Data (can expand later)
  const data: any = {
    "5th": {
      Math: ["Fractions", "Decimals"],
      Science: ["Plants", "Animals"],
    },
    "6th": {
      Math: ["Integers", "Algebra"],
      Science: ["Food", "Materials"],
    },
    "7th": {
      Math: ["Rational Numbers", "Geometry"],
      Science: ["Heat", "Motion"],
    },
    "8th": {
      Math: ["Linear Equations", "Mensuration"],
      Science: ["Force", "Friction"],
    },
    "9th": {
      Physics: ["Motion", "Force"],
      Chemistry: ["Atoms", "Matter"],
    },
    "10th": {
      Math: ["Quadratics", "Trigonometry"],
      Physics: ["Light", "Electricity"],
    },
  };

  const subjects = data[grade as string];

  return (
    <>
      <Stack.Screen options={{ title: `Class ${grade}` }} />

      <ScrollView style={styles.container}>
        {subjects &&
          Object.entries(subjects).map(([subject, topics]) => (
            <View key={subject} style={styles.card}>
              <Text style={styles.subject}>{subject}</Text>

              {(topics as string[]).map((topic) => (
                <Text key={topic} style={styles.topic}>
                  • {topic}
                </Text>
              ))}
            </View>
          ))}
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
  card: {
    backgroundColor: "#c8c8c8",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  subject: {
    color: "#FF6B00",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  topic: {
    color: "#000000",
    marginBottom: 4,
  },
});