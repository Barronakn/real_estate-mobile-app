import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "../app/_context/AppContext";

const toastColors = {
  success: "#00C48C",
  error: "#FF4D4F",
  info: "#3D8BFF",
};

export const Toast = () => {
  const { toast } = useApp();
  const insets = useSafeAreaInsets();
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(-12)).current;

  useEffect(() => {
    if (!toast) return;

    opacity.setValue(0);
    translate.setValue(-12);

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(translate, {
        toValue: 0,
        useNativeDriver: true,
        tension: 120,
        friction: 14,
      }),
    ]).start();
  }, [opacity, toast, translate]);

  if (!toast) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { paddingTop: insets.top + 8, opacity, transform: [{ translateY: translate }] },
      ]}
      pointerEvents="none"
    >
      <View style={[styles.toast, { borderLeftColor: toastColors[toast.type] }]}> 
        <Text style={styles.toastTitle}>
          {toast.type === "success"
            ? "Succès"
            : toast.type === "error"
            ? "Erreur"
            : "Info"}
        </Text>
        <Text style={styles.toastMessage}>{toast.message}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 20,
  },
  toast: {
    width: "88%",
    backgroundColor: "#0F0F10",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderLeftWidth: 4,
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  toastTitle: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  toastMessage: {
    marginTop: 4,
    color: "#EAEAEA",
    fontSize: 12,
  },
});
