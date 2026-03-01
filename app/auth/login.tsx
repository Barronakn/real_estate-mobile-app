import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useApp } from "../_context/AppContext";

const LoginScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { showToast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      showToast("error", "Veuillez remplir tous les champs.");
      return;
    }
    showToast("success", "Connexion réussie.");
    router.back();
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 20 }]}> 
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color="#1D1C1A" />
      </Pressable>
      <Text style={styles.title}>Connexion</Text>
      <Text style={styles.subtitle}>Accédez à vos favoris et messages.</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="ex: nom@email.com"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={styles.label}>Mot de passe</Text>
        <TextInput
          placeholder="Votre mot de passe"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          secureTextEntry
        />
      </View>

      <Pressable style={styles.primaryButton} onPress={handleLogin}>
        <Text style={styles.primaryButtonText}>Se connecter</Text>
      </Pressable>

      <Pressable style={styles.googleButton} onPress={() => showToast("info", "Connexion Google en cours...")}> 
        <Ionicons name="logo-google" size={18} color="#1D1C1A" />
        <Text style={styles.googleButtonText}>Continuer avec Google</Text>
      </Pressable>

      <Pressable style={styles.link} onPress={() => router.replace("/auth/register")}> 
        <Text style={styles.linkText}>Pas de compte ? Inscription</Text>
      </Pressable>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFF6EE",
    paddingHorizontal: 20,
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    color: "#6B6B6B",
  },
  form: {
    marginTop: 20,
  },
  label: {
    fontSize: 12,
    color: "#6B6B6B",
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#FFD0BC",
    marginBottom: 14,
  },
  primaryButton: {
    backgroundColor: "#FF6B3D",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#FFD0BC",
    marginTop: 12,
  },
  googleButtonText: {
    fontWeight: "700",
    color: "#1D1C1A",
    fontSize: 13,
  },
  link: {
    marginTop: 16,
    alignSelf: "center",
  },
  linkText: {
    color: "#FF6B3D",
    fontWeight: "600",
  },
});
