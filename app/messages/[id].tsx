import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";

const THREADS = {
  "1": {
    name: "Sophie D.",
    messages: [
      { id: "1", from: "them", text: "Bonjour, la visite est possible mercredi." },
      { id: "2", from: "me", text: "Parfait, mercredi 18h me va." },
      { id: "3", from: "them", text: "Je vous envoie l'adresse par message." },
    ],
  },
  "2": {
    name: "Agence Riviera",
    messages: [
      { id: "1", from: "them", text: "Merci pour votre dossier complet." },
      { id: "2", from: "me", text: "Merci, j'attends votre retour." },
    ],
  },
  "3": {
    name: "Marc L.",
    messages: [
      { id: "1", from: "them", text: "La maison est encore disponible." },
      { id: "2", from: "me", text: "Puis-je passer vendredi ?" },
    ],
  },
} as const;

const ChatScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const thread = useMemo(() => THREADS[id ?? "1"], [id]);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(thread?.messages ?? []);

  useEffect(() => {
    setMessages(thread?.messages ?? []);
  }, [thread]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={insets.top + 20}
    >
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}> 
        <Pressable style={styles.back} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#1D1C1A" />
        </Pressable>
        <View>
          <Text style={styles.title}>{thread?.name ?? "Message"}</Text>
          <Text style={styles.subtitle}>En ligne</Text>
        </View>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.from === "me" ? styles.bubbleMe : styles.bubbleThem,
            ]}
          >
            <Text
              style={
                item.from === "me" ? styles.bubbleTextMe : styles.bubbleTextThem
              }
            >
              {item.text}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />

      <View style={[styles.inputRow, { paddingBottom: insets.bottom + 10 }]}> 
        <TextInput
          placeholder="Écrire un message..."
          value={input}
          onChangeText={setInput}
          style={styles.input}
          multiline
        />
        <Pressable
          style={styles.sendButton}
          onPress={() => {
            if (!input.trim()) return;
            setMessages((current) => [
              ...current,
              { id: `${Date.now()}`, from: "me", text: input.trim() },
            ]);
            setInput("");
          }}
        >
          <Ionicons name="send" size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6EE",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  subtitle: {
    fontSize: 12,
    color: "#FF6B3D",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 10,
  },
  bubble: {
    maxWidth: "80%",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  bubbleMe: {
    alignSelf: "flex-end",
    backgroundColor: "#FF6B3D",
  },
  bubbleThem: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FFE2D4",
  },
  bubbleTextMe: {
    color: "#FFFFFF",
    fontSize: 13,
  },
  bubbleTextThem: {
    color: "#1D1C1A",
    fontSize: 13,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F3DACC",
    backgroundColor: "#FFF6EE",
  },
  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#FFD0BC",
  },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FF6B3D",
    alignItems: "center",
    justifyContent: "center",
  },
});
