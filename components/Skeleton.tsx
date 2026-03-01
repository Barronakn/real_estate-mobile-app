import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

export const SkeletonCard = () => {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const opacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.75],
  });

  return (
    <View style={styles.card}>
      <Animated.View style={[styles.image, { opacity }]} />
      <View style={styles.body}>
        <Animated.View style={[styles.lineLong, { opacity }]} />
        <Animated.View style={[styles.lineShort, { opacity }]} />
        <Animated.View style={[styles.lineMeta, { opacity }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
  },
  image: {
    height: 150,
    backgroundColor: "#E9E2D8",
  },
  body: {
    padding: 16,
  },
  lineLong: {
    height: 16,
    backgroundColor: "#E9E2D8",
    borderRadius: 8,
    marginBottom: 10,
  },
  lineShort: {
    height: 12,
    backgroundColor: "#E9E2D8",
    borderRadius: 8,
    width: "60%",
    marginBottom: 16,
  },
  lineMeta: {
    height: 12,
    backgroundColor: "#E9E2D8",
    borderRadius: 8,
    width: "80%",
  },
});
