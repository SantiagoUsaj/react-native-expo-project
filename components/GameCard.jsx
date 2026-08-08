import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";

export function GameCard({ game }) {
  return (
    <View key={game.id} className="bg-indigo-700">
      <Image source={{ uri: game.thumbnail }} style={styles.image} />
      <Text style={styles.title}>{game.title}</Text>
      <Text style={styles.platform}>{game.platform}</Text>
      <Text style={styles.description}>{game.short_description}</Text>
    </View>
  );
}

export function AnimatedGameCard({ game, index }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      delay: index * 500,
      useNativeDriver: true,
    }).start();
  }, [opacity, index]);

  return (
    <Animated.View style={{ opacity }}>
      <GameCard game={game} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },
  image: {
    width: 107,
    height: 147,
    borderRadius: 10,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
  platform: {
    color: "#fff",
    fontSize: 12,
    marginTop: 5,
  },
  description: {
    color: "#fff",
    fontSize: 14,
    marginTop: 5,
  },
});
