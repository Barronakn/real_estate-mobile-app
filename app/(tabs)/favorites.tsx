import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useApp } from "../_context/AppContext";
import { HOUSES } from "../data/houses";

const FavoritesScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favoriteIds, toggleFavorite, showToast } = useApp();
  const favorites = HOUSES.filter((house) => favoriteIds.includes(house.id));

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}> 
      <Text style={styles.title}>Favoris</Text>
      {favorites.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Aucune maison sauvegardée</Text>
          <Text style={styles.cardText}>
            Ajoutez vos coups de coeur pour les retrouver ici.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={styles.favoriteCard}
              onPress={() => router.push(`/house/${item.id}`)}
            >
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardText}>
                  {item.neighborhood}, {item.city}
                </Text>
                <Pressable
                  style={styles.removeButton}
                  onPress={(event) => {
                    event.stopPropagation();
                    toggleFavorite(item.id);
                    showToast("info", "Retiré des favoris.");
                  }}
                >
                  <Ionicons name="heart-dislike" size={16} color="#FFFFFF" />
                  <Text style={styles.removeButtonText}>Retirer</Text>
                </Pressable>
              </View>
            </Pressable>
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

export default FavoritesScreen;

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
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#FFE2D4",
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
  listContent: {
    paddingBottom: 24,
  },
  favoriteCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 16,
    overflow: "hidden",
    flexDirection: "row",
  },
  image: {
    width: 120,
    height: 120,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  removeButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FF6B3D",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  removeButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
  },
});
