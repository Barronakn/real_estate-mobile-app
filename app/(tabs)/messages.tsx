import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

const MESSAGES = [
  {
    id: "1",
    name: "Sophie D.",
    lastMessage: "Bonjour, la visite est possible mercredi.",
    time: "09:42",
    unread: true,
  },
  {
    id: "2",
    name: "Agence Riviera",
    lastMessage: "Merci pour votre dossier complet.",
    time: "Hier",
    unread: false,
  },
  {
    id: "3",
    name: "Marc L.",
    lastMessage: "La maison est encore disponible.",
    time: "Lun",
    unread: false,
  },
];

const MessagesScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}> 
      <Text style={styles.title}>Messages</Text>
      <FlatList
        data={MESSAGES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.messageCard}
            onPress={() => router.push(`/messages/${item.id}`)}
          >
            <View style={styles.avatar}>
              <Ionicons name="chatbubble-ellipses" size={18} color="#FFFFFF" />
            </View>
            <View style={styles.messageBody}>
              <View style={styles.messageHeader}>
                <Text style={styles.messageTitle}>{item.name}</Text>
                <Text style={styles.messageTime}>{item.time}</Text>
              </View>
              <Text style={styles.messageText} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
            {item.unread && <View style={styles.unreadDot} />}
          </Pressable>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default MessagesScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFF6EE",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1D1C1A",
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 24,
  },
  messageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#FFE2D4",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#00A7A7",
    alignItems: "center",
    justifyContent: "center",
  },
  messageBody: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  messageTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  messageTime: {
    fontSize: 11,
    color: "#8B8B8B",
  },
  messageText: {
    fontSize: 12,
    color: "#6B6B6B",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF6B3D",
  },
});
