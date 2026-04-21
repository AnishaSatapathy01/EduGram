import React, { useState, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { register } from "../src/services/auth";

type Props = Record<string, never>;

export default function RegisterScreen(_props: Props) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [emailFocused, setEmailFocused] = useState<boolean>(false);
  const [passwordFocused, setPasswordFocused] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const router = useRouter();
  const buttonScale = useRef(new Animated.Value(1)).current;
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [code, setCode] = useState<string>("");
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

  const handleRegister = async () => {
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (role === "teacher" && !code) {
      setError("Teacher code is required.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);
      await register({
        email,
        password,
        role,
        code,
      });
      router.push("/LoginScreen");
    } catch (err: any) {
      const message =
        err?.response?.data?.detail ||
        err?.message ||
        "Registration failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingVertical: 40,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Background accent blob */}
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
            <Text style={styles.cardTitle}>Create Account</Text>
            <Text style={styles.cardSubtitle}>Join the community today</Text>

            {/* Error Message */}
            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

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
            {/* Role Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>ROLE</Text>

              <View style={{ flexDirection: "row", gap: 10 }}>
                <TouchableOpacity
                  onPress={() => setRole("student")}
                  style={{
                    flex: 1,
                    padding: 12,
                    borderRadius: 10,
                    backgroundColor: role === "student" ? "#FF6B00" : "#eee",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: role === "student" ? "#000" : "#555" }}>
                    Student
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setRole("teacher")}
                  style={{
                    flex: 1,
                    padding: 12,
                    borderRadius: 10,
                    backgroundColor: role === "teacher" ? "#FF6B00" : "#eee",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ color: role === "teacher" ? "#000" : "#555" }}>
                    Teacher
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* Teacher Code */}
            {role === "teacher" && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>TEACHER CODE</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter Teacher's code"
                    placeholderTextColor="#d3d3d3"
                    value={code}
                    onChangeText={setCode}
                    editable={!loading}
                  />
                </View>
              </View>
            )}

            {/* Register Button */}
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleRegister}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={1}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#000000" />
                ) : (
                  <>
                    <Text style={styles.buttonText}>Register</Text>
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

            {/* Login Link */}
            <TouchableOpacity
              style={styles.loginLink}
              onPress={() => router.push("/LoginScreen")}
            >
              <Text style={styles.loginLinkText}>
                Already have an account?{" "}
                <Text style={styles.loginLinkBold}>Sign in</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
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

  // Logo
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

  // Card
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

  // Error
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

  // Inputs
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
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#0c0c0c",
    fontSize: 15,
    fontWeight: "400",
  },

  // Button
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

  // Divider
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

  // Login link
  loginLink: {
    alignItems: "center",
  },
  loginLinkText: {
    color: "#666",
    fontSize: 14,
  },
  loginLinkBold: {
    color: "#FF6B00",
    fontWeight: "700",
  },
});
