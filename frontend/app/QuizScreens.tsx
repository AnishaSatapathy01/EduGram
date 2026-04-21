import { useLocalSearchParams, Stack } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import db from "../src/db/sqlite";

export default function QuizScreens() {
  const { id } = useLocalSearchParams();

  const [questions, setQuestions] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const result = db.getAllSync("SELECT * FROM questions WHERE quizId = ?", [
      String(id),
    ]);
    setQuestions(result as any[]);
  }, [id]);

  if (questions.length === 0) {
    return <Text>Loading...</Text>;
  }

  const question = questions[current];

  const handleAnswer = (opt: string) => {
    setSelected(opt);
    if (opt === question.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setShowResult(true);

      db.runSync("INSERT INTO progress (quizId, score) VALUES (?, ?)", [
        String(id),
        score,
      ]);
    }
  };

  if (showResult) {
    return (
      <View style={styles.container}>
        <Text>
          Score: {score}/{questions.length}
        </Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: "Quiz" }} />

      <View style={styles.container}>
        <Text>{question.question}</Text>

        {[
          question.option1,
          question.option2,
          question.option3,
          question.option4,
        ].map((opt: string) => (
          <TouchableOpacity
            key={opt}
            style={[
              styles.option,
              selected === opt && {
                backgroundColor: opt === question.answer ? "green" : "red",
              },
            ]}
            onPress={() => handleAnswer(opt)}
            disabled={!!selected}
          >
            <Text>{opt}</Text>
          </TouchableOpacity>
        ))}

        {selected && (
          <TouchableOpacity onPress={next} style={styles.nextBtn}>
            <Text>{current === questions.length - 1 ? "Finish" : "Next"}</Text>
          </TouchableOpacity>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  option: {
    padding: 12,
    backgroundColor: "#eee",
    marginBottom: 10,
    borderRadius: 8,
  },
  nextBtn: {
    backgroundColor: "#FF6B00",
    padding: 12,
    alignItems: "center",
  },
});
