import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";
import { useApp } from "../_context/AppContext";
import * as ImagePicker from "expo-image-picker";

const ProfileScreen = () => {
  const insets = useSafeAreaInsets();
  const { showToast } = useApp();
  const [password, setPassword] = useState("");
  const [avatarUri, setAvatarUri] = useState(
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop"
  );

  const handlePickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      showToast("error", "Autorisez l'accès aux photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setAvatarUri(result.assets[0].uri);
      showToast("success", "Photo de profil mise à jour.");
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Image
          source={{
            uri: avatarUri,
          }}
          style={styles.avatar}
        />
        <View style={styles.headerInfo}>
          <Text style={styles.title}>Profil</Text>
          <Text style={styles.subtitle}>Bienvenue, Alex Martin</Text>
        </View>
        <Pressable
          style={styles.changeAvatarButton}
          onPress={handlePickAvatar}
        >
          <Ionicons name="camera" size={16} color="#FFFFFF" />
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Vues</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>4</Text>
          <Text style={styles.statLabel}>Messages</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Favoris</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sécurité</Text>
        <Text style={styles.cardText}>Modifiez votre mot de passe.</Text>
        <TextInput
          placeholder="Nouveau mot de passe"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          secureTextEntry
        />
        <Pressable
          style={styles.primaryButton}
          onPress={() => showToast("success", "Mot de passe mis à jour.")}
        >
          <Ionicons name="key" size={16} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Mettre à jour</Text>
        </Pressable>
        <Pressable
          style={styles.dangerButton}
          onPress={() => showToast("error", "Compte supprimé.")}
        >
          <Ionicons name="trash" size={16} color="#D62828" />
          <Text style={styles.dangerButtonText}>Supprimer le compte</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Préférences</Text>
        <View style={styles.preferenceRow}>
          <Ionicons name="notifications" size={18} color="#FF6B3D" />
          <Text style={styles.preferenceText}>Alertes nouvelles maisons</Text>
        </View>
        <View style={styles.preferenceRow}>
          <Ionicons name="home" size={18} color="#FF6B3D" />
          <Text style={styles.preferenceText}>Recherche sauvegardée</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFF6EE",
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  headerInfo: {
    flex: 1,
  },
  changeAvatarButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#FF6B3D",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 22,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#6B6B6B",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFE2D4",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  statLabel: {
    marginTop: 6,
    fontSize: 12,
    color: "#6B6B6B",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#FFE2D4",
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  cardText: {
    marginTop: 6,
    fontSize: 13,
    color: "#6B6B6B",
  },
  input: {
    backgroundColor: "#FFF6EE",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#FFD0BC",
    marginTop: 12,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FF6B3D",
    borderRadius: 14,
    paddingVertical: 12,
    marginTop: 12,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  dangerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 10,
    backgroundColor: "#FFE3E3",
    borderRadius: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#FFB3B3",
  },
  dangerButtonText: {
    color: "#D62828",
    fontWeight: "700",
    fontSize: 13,
  },
  preferenceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
  preferenceText: {
    fontSize: 13,
    color: "#6B6B6B",
  },
});
