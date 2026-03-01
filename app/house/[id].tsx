import { useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { HOUSES } from "../data/houses";
import { useApp } from "../_context/AppContext";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

const HouseDetailsScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { favoriteIds, toggleFavorite, showToast } = useApp();
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  const house = useMemo(
    () => HOUSES.find((item) => item.id === id),
    [id]
  );

  if (!house) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top + 12 }]}> 
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#1D1C1A" />
        </Pressable>
        <Text style={styles.title}>Maison introuvable</Text>
      </View>
    );
  }

  const isFavorite = favoriteIds.includes(house.id);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}> 
      <View style={styles.detailsHeaderRow}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#1D1C1A" />
        </Pressable>
        <Text style={styles.detailsHeaderTitle}>Détails</Text>
        <View style={{ width: 36 }} />
      </View>

      <FlatList
        data={[house]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <FlatList
              data={item.images}
              keyExtractor={(uri, index) => `${item.id}-${index}`}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.galleryList}
              renderItem={({ item: uri }) => (
                <Pressable onPress={() => setZoomImage(uri)}>
                  <Image source={{ uri }} style={styles.galleryImage} />
                </Pressable>
              )}
            />
            <Pressable
              style={styles.favoriteFloating}
              onPress={() => toggleFavorite(item.id)}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={20}
                color={isFavorite ? "#FF6B3D" : "#FFFFFF"}
              />
            </Pressable>
            <View style={styles.detailsHeader}>
              <Text style={styles.detailsTitle}>{item.title}</Text>
              <Text style={styles.price}>
                {formatPrice(item.pricePerMonth)} / mois
              </Text>
            </View>
            <Text style={styles.subtitle}>
              {item.neighborhood}, {item.city}
            </Text>
            <View style={styles.metricsRow}>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>{item.beds}</Text>
                <Text style={styles.metricLabel}>Chambres</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>{item.baths}</Text>
                <Text style={styles.metricLabel}>Salles de bain</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricValue}>{item.areaM2}</Text>
                <Text style={styles.metricLabel}>m2</Text>
              </View>
            </View>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.bodyText}>{item.description}</Text>
            <Text style={styles.sectionTitle}>Équipements</Text>
            <View style={styles.chipRow}>
              {item.amenities.map((amenity) => (
                <View key={amenity} style={styles.chip}>
                  <Text style={styles.chipText}>{amenity}</Text>
                </View>
              ))}
            </View>
            <View style={styles.actionRow}>
              <Pressable
                style={styles.secondaryButton}
                onPress={() => showToast("error", "Impossible d'envoyer le message.")}
              >
                <Text style={styles.secondaryButtonText}>Signaler</Text>
              </Pressable>
              <Pressable
                style={styles.primaryButton}
                onPress={() => showToast("success", "Message envoyé au propriétaire.")}
              >
                <Text style={styles.primaryButtonText}>Contacter</Text>
              </Pressable>
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />

      <Modal transparent visible={zoomImage !== null} animationType="fade">
        <View style={styles.zoomOverlay}>
          <Pressable style={styles.zoomClose} onPress={() => setZoomImage(null)}>
            <Ionicons name="close" size={22} color="#FFFFFF" />
          </Pressable>
          <ScrollView
            maximumZoomScale={3}
            minimumZoomScale={1}
            contentContainerStyle={styles.zoomContainer}
            centerContent
          >
            {zoomImage && (
              <Image
                source={{ uri: zoomImage }}
                style={{ width: screenWidth, height: screenHeight * 0.7 }}
                resizeMode="contain"
              />
            )}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default HouseDetailsScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFF6EE",
    paddingHorizontal: 20,
  },
  detailsHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  detailsHeaderTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B1B1B",
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  galleryList: {
    paddingBottom: 12,
  },
  galleryImage: {
    width: 220,
    height: 160,
    borderRadius: 16,
    marginRight: 12,
  },
  favoriteFloating: {
    position: "absolute",
    top: 18,
    right: 18,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  detailsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  detailsTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1D1C1A",
    flex: 1,
    marginRight: 12,
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#6D6D6D",
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 12,
    marginRight: 10,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  metricLabel: {
    fontSize: 11,
    color: "#7A7A7A",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B1B1B",
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 14,
    color: "#5B5B5B",
    lineHeight: 20,
    marginBottom: 16,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 24,
  },
  chip: {
    backgroundColor: "#FFE2D4",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    fontSize: 12,
    color: "#9E3A1F",
    fontWeight: "600",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 24,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#FF6B3D",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFC3AD",
  },
  secondaryButtonText: {
    color: "#FF6B3D",
    fontWeight: "700",
    fontSize: 14,
  },
  zoomOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  zoomClose: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 2,
  },
  zoomContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1B1B1B",
    marginTop: 20,
  },
});
