import React, { useState, useRef } from "react";
import { useRouter, Stack } from "expo-router";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Animated,
  StatusBar,
  ActivityIndicator,
  KeyboardAvoidingView,
  ViewStyle,
  TextStyle,
} from "react-native";
import { login } from "../src/services/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const buttonScale = useRef(new Animated.Value(1)).current;
  const passwordFocusedRef = useRef(false);
  const [, forceUpdate] = useState(0);

  const handlePressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      const data = await login(email, password);

      if (data?.error) {
        setError(data.error);
        return;
      }

      // // Store token and navigate
      if (data?.token) {
        await AsyncStorage.setItem("token", data.token);
      }

      if (data.role === "teacher") {
        router.push("/teacherDashboard");
      } else {
        router.push("/studentDash");
      }
    } catch (err: any) {
      const message =
        err?.response?.data?.detail ||
        err?.message ||
        "Login failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.blobTopRight} />
          <View style={styles.blobBottomLeft} />

          <View style={styles.inner}>
            {/* Logo */}
            <View style={styles.logoWrapper}>
              <Text style={styles.logoText}>
                <Text style={styles.logoEdu}>Edu</Text>
                <Text style={styles.logoGram}>Gram</Text>
              </Text>
              <View style={styles.logoDivider} />
              <Text style={styles.tagline}>
                Learning today , Leading tomorrow
              </Text>
            </View>

            {/* Card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Welcome Back</Text>
              <Text style={styles.cardSubtitle}>Sign in to your account</Text>
              <Text style={styles.errorText}>
                {typeof error === "string" ? error : JSON.stringify(error)}
              </Text>
              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>EMAIL</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    emailFocused && styles.inputWrapperFocused,
                  ]}
                >
                  <TextInput
                    style={styles.input}
                    placeholder="you@example.com"
                    placeholderTextColor="#d3d3d3"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setEmailFocused(false)}
                    onBlur={() => setEmailFocused(false)}
                    selectionColor="#FF6B00"
                    editable={!loading}
                  />
                </View>
              </View>
              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>PASSWORD</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    passwordFocused && styles.inputWrapperFocused,
                  ]}
                >
                  <TextInput
                    style={styles.input}
                    placeholder="Min. 8 characters"
                    placeholderTextColor="#d3d3d3"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setPasswordFocused(false)}
                    onBlur={() => setPasswordFocused(false)}
                    selectionColor="#FF6B00"
                    editable={!loading}
                  />
                </View>
              </View>
              {/* Forgot Password */}
              <TouchableOpacity style={styles.forgotWrapper}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
              {/* Button */}
              <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                <TouchableOpacity
                  style={[styles.button, loading && styles.buttonDisabled]}
                  onPress={handleLogin}
                  onPressIn={handlePressIn}
                  onPressOut={handlePressOut}
                  activeOpacity={1}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color="#000000" />
                  ) : (
                    <>
                      <Text style={styles.buttonText}>Sign In</Text>
                      <Text style={styles.buttonArrow}>→</Text>
                    </>
                  )}
                </TouchableOpacity>
              </Animated.View>
              {/* Divider */}
              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>
              {/* Register Link */}
              <TouchableOpacity
                style={styles.registerLink}
                onPress={() => router.push("/RegisterScreen")}
              >
                <Text style={styles.registerLinkText}>
                  Don't have an account?{" "}
                  <Text style={styles.registerLinkBold}>Register</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

interface Styles {
  container: ViewStyle;
  scrollContent: ViewStyle;
  blobTopRight: ViewStyle;
  blobBottomLeft: ViewStyle;
  inner: ViewStyle;
  logoWrapper: ViewStyle;
  logoText: TextStyle;
  logoEdu: TextStyle;
  logoGram: TextStyle;
  logoDivider: ViewStyle;
  tagline: TextStyle;
  card: ViewStyle;
  cardTitle: TextStyle;
  cardSubtitle: TextStyle;
  errorBox: ViewStyle;
  errorText: TextStyle;
  inputGroup: ViewStyle;
  inputLabel: TextStyle;
  inputWrapper: ViewStyle;
  inputWrapperFocused: ViewStyle;
  input: TextStyle;
  forgotWrapper: ViewStyle;
  forgotText: TextStyle;
  button: ViewStyle;
  buttonDisabled: ViewStyle;
  buttonText: TextStyle;
  buttonArrow: TextStyle;
  dividerRow: ViewStyle;
  dividerLine: ViewStyle;
  dividerText: TextStyle;
  registerLink: ViewStyle;
  registerLinkText: TextStyle;
  registerLinkBold: TextStyle;
}

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 40,
  },
  blobTopRight: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#FF6B00",
    opacity: 0.15,
  },
  blobBottomLeft: {
    position: "absolute",
    bottom: -80,
    left: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#FF6B00",
    opacity: 0.1,
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logoWrapper: {
    alignItems: "center",
    marginBottom: 36,
  },
  logoText: {
    fontSize: 48,
    letterSpacing: -1,
    fontWeight: "900",
  },
  logoEdu: {
    color: "#000000",
  },
  logoGram: {
    color: "#ff5100",
  },
  logoDivider: {
    width: 48,
    height: 3,
    backgroundColor: "#FF6B00",
    borderRadius: 2,
    marginTop: 8,
    marginBottom: 8,
  },
  tagline: {
    color: "#777",
    fontSize: 13,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 28,
    borderWidth: 0.5,
    borderColor: "#222",
    elevation: 10,
  },
  cardTitle: {
    color: "#080000",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  cardSubtitle: {
    color: "#555",
    fontSize: 13,
    marginBottom: 28,
  },
  errorBox: {
    backgroundColor: "#fff0ec",
    borderLeftWidth: 3,
    borderLeftColor: "#FF6B00",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  errorText: {
    color: "#cc3300",
    fontSize: 13,
  },
  inputGroup: {
    marginBottom: 18,
  },
  inputLabel: {
    color: "#FF6B00",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#818181",
    paddingHorizontal: 14,
    height: 52,
  },
  inputWrapperFocused: {
    borderColor: "#FF6B00",
    elevation: 4,
  },
  input: {
    flex: 1,
    color: "#0c0c0c",
    fontSize: 15,
    fontWeight: "400",
  },
  forgotWrapper: {
    alignItems: "flex-end",
    marginTop: -8,
    marginBottom: 20,
  },
  forgotText: {
    color: "#FF6B00",
    fontSize: 12,
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#FF6B00",
    borderRadius: 14,
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    elevation: 8,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#000000",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  buttonArrow: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "800",
    marginLeft: 8,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#2a2a2a",
  },
  dividerText: {
    color: "#555",
    fontSize: 12,
    marginHorizontal: 12,
  },
  registerLink: {
    alignItems: "center",
  },
  registerLinkText: {
    color: "#666",
    fontSize: 14,
  },
  registerLinkBold: {
    color: "#FF6B00",
    fontWeight: "700",
  },
});
