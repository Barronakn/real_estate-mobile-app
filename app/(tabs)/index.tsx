import { useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useApp } from "../_context/AppContext";
import { CATEGORIES, HOUSES, House } from "../data/houses";
import { SkeletonCard } from "../../components/Skeleton";

const PAGE_SIZE = 4;

const formatPrice = (value: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);

const priceFilters = [
  { label: "Tous", value: null },
  { label: "<= 2000€", value: 2000 },
  { label: "<= 2500€", value: 2500 },
  { label: "<= 3000€", value: 3000 },
];

const bedFilters = [
  { label: "Tous", value: null },
  { label: "2+", value: 2 },
  { label: "3+", value: 3 },
  { label: "4+", value: 4 },
];

const OWNERS = [
  {
    id: "o1",
    name: "Claire M.",
    city: "Paris",
    rating: 4.9,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "o2",
    name: "Agence Riviera",
    city: "Nice",
    rating: 4.7,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "o3",
    name: "Marc L.",
    city: "Lyon",
    rating: 4.8,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
  },
];

const REVIEWS = Array.from({ length: 30 }).map((_, index) => ({
  id: `${index + 1}`,
  author: index % 2 === 0 ? "Sarah" : "Thomas",
  city: index % 2 === 0 ? "Bordeaux" : "Lille",
  rating: 4 + ((index % 3) * 0.3),
  text:
    index % 2 === 0
      ? "Accueil chaleureux, dossier traité rapidement."
      : "Très bonne expérience, maison conforme aux photos.",
}));

type SelectKey = "price" | "beds" | null;

const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favoriteIds, toggleFavorite, showToast } = useApp();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(2500);
  const [minBeds, setMinBeds] = useState<number | null>(2);
  const [showFilters, setShowFilters] = useState(false);
  const [openSelect, setOpenSelect] = useState<SelectKey>(null);
  const [reviewCount, setReviewCount] = useState(4);
  const [ownerCount, setOwnerCount] = useState(2);
  const reviewListRef = useRef<FlatList | null>(null);
  const ownerListRef = useRef<FlatList | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOUSES.filter((house) => {
      if (q) {
        const haystack = [
          house.title,
          house.city,
          house.neighborhood,
          house.amenities.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (activeCategory && house.category !== activeCategory) return false;
      if (maxPrice && house.pricePerMonth > maxPrice) return false;
      if (minBeds && house.beds < minBeds) return false;
      return true;
    });
  }, [activeCategory, maxPrice, minBeds, query]);

  const paginated = results.slice(0, visibleCount);
  const visibleReviews = REVIEWS.slice(0, reviewCount);
  const visibleOwners = OWNERS.slice(0, ownerCount);

  const resetPagination = () => setVisibleCount(PAGE_SIZE);

  const handleFavorite = (id: string) => {
    const { added } = toggleFavorite(id);
    showToast(
      "success",
      added ? "Ajouté aux favoris." : "Retiré des favoris."
    );
  };

  const priceLabel =
    priceFilters.find((filter) => filter.value === maxPrice)?.label || "Tous";
  const bedLabel =
    bedFilters.find((filter) => filter.value === minBeds)?.label || "Tous";

  useEffect(() => {
    const interval = setInterval(() => {
      if (REVIEWS.length === 0) return;
      setReviewCount((count) => {
        if (count >= REVIEWS.length) {
          reviewListRef.current?.scrollToOffset({ offset: 0, animated: false });
          return 4;
        }
        return Math.min(count + 1, REVIEWS.length);
      });
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (reviewCount <= 4) return;
    reviewListRef.current?.scrollToEnd({ animated: true });
  }, [reviewCount]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (OWNERS.length === 0) return;
      setOwnerCount((count) => {
        if (count >= OWNERS.length) {
          ownerListRef.current?.scrollToOffset({ offset: 0, animated: false });
          return 2;
        }
        return Math.min(count + 1, OWNERS.length);
      });
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (ownerCount <= 2) return;
    ownerListRef.current?.scrollToEnd({ animated: true });
  }, [ownerCount]);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}> 
      <FlatList
        data={loading ? Array.from({ length: 3 }) : paginated}
        keyExtractor={(_, index) => `${index}`}
        renderItem={({ item }) => {
          if (loading) {
            return <SkeletonCard />;
          }
          const house = item as House;
          const isFavorite = favoriteIds.includes(house.id);
          return (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/house/${house.id}`)}
            >
              <Image source={{ uri: house.image }} style={styles.cardImage} />
              <Pressable
                style={styles.favoriteBadge}
                onPress={(event) => {
                  event.stopPropagation();
                  handleFavorite(house.id);
                }}
              >
                <Ionicons
                  name={isFavorite ? "heart" : "heart-outline"}
                  size={18}
                  color={isFavorite ? "#FF6B3D" : "#FFFFFF"}
                />
              </Pressable>
              <View style={styles.cardBody}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{house.title}</Text>
                  <Text style={styles.rating}>★ {house.rating.toFixed(1)}</Text>
                </View>
                <Text style={styles.cardSubtitle}>
                  {house.neighborhood}, {house.city}
                </Text>
                <View style={styles.cardMeta}>
                  <Text style={styles.cardMetaText}>
                    {house.beds} ch • {house.baths} sdb • {house.areaM2} m2
                  </Text>
                  <Text style={styles.price}>
                    {formatPrice(house.pricePerMonth)} / mois
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        }}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View style={styles.topRow}>
                <View style={styles.logo}>
                  <Text style={styles.logoText}>LM</Text>
                </View>
                <Pressable
                  style={styles.iconButton}
                  onPress={() => router.push("/auth/login")}
                >
                  <Ionicons name="log-in" size={16} color="#FFFFFF" />
                  <Text style={styles.iconButtonText}>Connexion</Text>
                </Pressable>
              </View>
              <Text style={styles.title}>Trouvez votre maison</Text>
              <Text style={styles.subtitle}>
                Recherche rapide, filtres et favoris
              </Text>
            </View>
            <TextInput
              placeholder="Ville, quartier, équipement..."
              value={query}
              onChangeText={(value) => {
                setQuery(value);
                resetPagination();
              }}
              style={styles.searchInput}
              placeholderTextColor="#8E8E8E"
            />
            <View style={styles.filtersHeader}>
              <Text style={styles.sectionTitle}>Filtres</Text>
              <Pressable
                style={styles.filterToggle}
                onPress={() => setShowFilters((current) => !current)}
              >
                <Ionicons name="filter" size={16} color="#FFFFFF" />
                <Text style={styles.filterToggleText}>Filtrer</Text>
              </Pressable>
            </View>
            {showFilters && (
              <View style={styles.filtersPanel}>
                <View style={styles.selectRow}>
                  <View style={styles.selectBlock}>
                    <Text style={styles.filterLabel}>Prix</Text>
                    <Pressable
                      style={styles.selectButton}
                      onPress={() => setOpenSelect("price")}
                    >
                      <Text style={styles.selectText}>{priceLabel}</Text>
                      <Ionicons name="chevron-down" size={16} color="#FF6B3D" />
                    </Pressable>
                  </View>
                  <View style={styles.selectBlock}>
                    <Text style={styles.filterLabel}>Chambres</Text>
                    <Pressable
                      style={styles.selectButton}
                      onPress={() => setOpenSelect("beds")}
                    >
                      <Text style={styles.selectText}>{bedLabel}</Text>
                      <Ionicons name="chevron-down" size={16} color="#FF6B3D" />
                    </Pressable>
                  </View>
                </View>
              </View>
            )}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Catégories</Text>
              <Pressable
                onPress={() => {
                  setActiveCategory(null);
                  resetPagination();
                }}
              >
                <Text style={styles.clearText}>Tout voir</Text>
              </Pressable>
            </View>
            <FlatList
              data={CATEGORIES}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
              renderItem={({ item }) => {
                const active = item.id === activeCategory;
                return (
                  <Pressable
                    style={[styles.categoryCard, active && styles.categoryCardActive]}
                    onPress={() => {
                      setActiveCategory(active ? null : item.id);
                      resetPagination();
                    }}
                  >
                    <ImageBackground
                      source={{ uri: item.image }}
                      style={styles.categoryImage}
                      imageStyle={styles.categoryImageRadius}
                    >
                      <View style={styles.categoryOverlay}>
                        <Text style={styles.categoryText}>{item.title}</Text>
                      </View>
                    </ImageBackground>
                  </Pressable>
                );
              }}
            />
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Nos meilleurs propriétaires</Text>
            </View>
            <FlatList
              ref={(ref) => {
                ownerListRef.current = ref;
              }}
              data={visibleOwners}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.ownerList}
              renderItem={({ item }) => (
                <View style={styles.ownerCard}>
                  <Image source={{ uri: item.avatar }} style={styles.ownerAvatar} />
                  <Text style={styles.ownerName}>{item.name}</Text>
                  <Text style={styles.ownerMeta}>{item.city}</Text>
                  <Text style={styles.ownerRating}>★ {item.rating.toFixed(1)}</Text>
                </View>
              )}
            />
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsCount}>
                {results.length} maison{results.length > 1 ? "s" : ""} trouvée
                {results.length > 1 ? "s" : ""}
              </Text>
              <Text style={styles.resultsHint}>Location longue durée</Text>
            </View>
          </View>
        }
        ListFooterComponent={
          <View>
            {!loading && visibleCount < results.length ? (
              <Pressable
                style={styles.loadMore}
                onPress={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                <Text style={styles.loadMoreText}>Charger plus</Text>
              </Pressable>
            ) : (
              <View style={styles.footerSpacer} />
            )}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Avis</Text>
            </View>
            <FlatList
              ref={(ref) => {
                reviewListRef.current = ref;
              }}
              data={visibleReviews}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.reviewList}
              renderItem={({ item }) => (
                <View style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewAuthor}>{item.author}</Text>
                    <Text style={styles.reviewCity}>{item.city}</Text>
                  </View>
                  <Text style={styles.reviewRating}>★ {item.rating.toFixed(1)}</Text>
                  <Text style={styles.reviewText}>{item.text}</Text>
                </View>
              )}
            />
            <View style={styles.footerSpacer} />
          </View>
        }
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Aucun résultat</Text>
              <Text style={styles.emptyText}>
                Essayez un autre mot-clé ou modifiez les filtres.
              </Text>
            </View>
          ) : null
        }
        onEndReached={() => {
          if (reviewCount < REVIEWS.length) {
            setReviewCount((count) => Math.min(count + 1, REVIEWS.length));
          }
        }}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />

      <Modal transparent visible={openSelect !== null} animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setOpenSelect(null)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {openSelect === "price" ? "Prix" : "Chambres"}
            </Text>
            {(openSelect === "price" ? priceFilters : bedFilters).map((filter) => (
              <Pressable
                key={filter.label}
                style={styles.modalOption}
                onPress={() => {
                  if (openSelect === "price") {
                    setMaxPrice(filter.value as number | null);
                  } else {
                    setMinBeds(filter.value as number | null);
                  }
                  resetPagination();
                  setOpenSelect(null);
                }}
              >
                <View style={styles.modalOptionRow}>
                  <Text style={styles.modalOptionText}>{filter.label}</Text>
                  {(openSelect === "price"
                    ? filter.value === maxPrice
                    : filter.value === minBeds) && (
                    <Ionicons name="checkmark" size={18} color="#FF6B3D" />
                  )}
                </View>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFF6EE",
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 16,
    gap: 8,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#FF6B3D",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 1,
  },
  iconButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1B1B1B",
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  iconButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 11,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1B1B1B",
  },
  subtitle: {
    fontSize: 13,
    color: "#6D6D6D",
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#F0D7C5",
    marginBottom: 14,
  },
  filtersHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  filterToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1B1B1B",
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  filterToggleText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
  },
  filtersPanel: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FFE2D4",
    marginBottom: 10,
  },
  selectRow: {
    flexDirection: "row",
    gap: 12,
  },
  selectBlock: {
    flex: 1,
  },
  filterLabel: {
    fontSize: 12,
    color: "#5B5B5B",
    fontWeight: "600",
    marginBottom: 6,
  },
  selectButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF6EE",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#FFD0BC",
  },
  selectText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1B1B1B",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B1B1B",
    marginBottom: 10,
  },
  modalOption: {
    paddingVertical: 10,
  },
  modalOptionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalOptionText: {
    fontSize: 14,
    color: "#1B1B1B",
    fontWeight: "600",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B1B1B",
  },
  clearText: {
    fontSize: 12,
    color: "#FF6B3D",
    fontWeight: "600",
  },
  categoryList: {
    paddingBottom: 8,
  },
  categoryCard: {
    width: 140,
    height: 86,
    marginRight: 12,
  },
  categoryCardActive: {
    transform: [{ scale: 1.02 }],
  },
  categoryImage: {
    flex: 1,
    justifyContent: "flex-end",
  },
  categoryImageRadius: {
    borderRadius: 16,
  },
  categoryOverlay: {
    backgroundColor: "rgba(0,0,0,0.45)",
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    padding: 8,
  },
  categoryText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  ownerList: {
    paddingBottom: 8,
  },
  ownerCard: {
    width: 140,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginRight: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFE2D4",
  },
  ownerAvatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    marginBottom: 8,
  },
  ownerName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1B1B1B",
  },
  ownerMeta: {
    fontSize: 11,
    color: "#6B6B6B",
    marginTop: 2,
  },
  ownerRating: {
    fontSize: 12,
    color: "#FF6B3D",
    fontWeight: "700",
    marginTop: 4,
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 10,
  },
  resultsCount: {
    fontSize: 14,
    color: "#3A3A3A",
    fontWeight: "600",
  },
  resultsHint: {
    fontSize: 12,
    color: "#FF6B3D",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  listContent: {
    paddingBottom: 30,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardImage: {
    width: "100%",
    height: 160,
  },
  favoriteBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardBody: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F1F1F",
    flex: 1,
    marginRight: 8,
  },
  rating: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFB000",
  },
  cardSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#707070",
  },
  cardMeta: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardMetaText: {
    fontSize: 12,
    color: "#5F5F5F",
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1D1C1A",
  },
  loadMore: {
    backgroundColor: "#1B1B1B",
    borderRadius: 18,
    paddingVertical: 12,
    alignItems: "center",
    marginVertical: 16,
  },
  loadMoreText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
  reviewCard: {
    width: 220,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#FFE2D4",
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  reviewAuthor: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1B1B1B",
  },
  reviewCity: {
    fontSize: 11,
    color: "#6B6B6B",
  },
  reviewRating: {
    marginTop: 6,
    fontSize: 12,
    color: "#FF6B3D",
    fontWeight: "700",
  },
  reviewText: {
    marginTop: 4,
    fontSize: 12,
    color: "#6B6B6B",
  },
  reviewList: {
    paddingBottom: 12,
  },
  footerSpacer: {
    height: 24,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 32,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B1B1B",
  },
  emptyText: {
    marginTop: 6,
    fontSize: 13,
    color: "#6B6B6B",
    textAlign: "center",
  },
});
