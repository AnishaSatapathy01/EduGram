import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { initDB } from "../src/db/sqlite";
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useEffect } from 'react';

export const unstable_settings = {
  anchor: '(tabs)',
};



export default function RootLayout() {
  useEffect(() => {
    initDB();
  }, []);
  const colorScheme = useColorScheme();

  return (
    <>
      <Stack>
           <Stack.Screen name="RegisterScreen" options={{ headerShown: false }} />
        <Stack.Screen name="LoginScreen" options={{ headerShown: false }} />
        <Stack.Screen name="teacherDashboard" options={{ headerShown: false }} />
        <Stack.Screen name="studentDash" options={{ headerShown: false }} />
        <Stack.Screen name="createQuiz" options={{ headerShown: false }} />
        <Stack.Screen name="createContent" options={{ headerShown: false }} />
        <Stack.Screen name="ContentScreen" options={{ headerShown: false }} />
        <Stack.Screen name="students" options={{ headerShown: false }} />
        <Stack.Screen name="QuizScreens" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ headerShown: false }} />
    </Stack>
    <StatusBar style="light" />
    </>
  );
}
