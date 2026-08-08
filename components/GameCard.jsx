import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";
import { Genre } from "./Genre";

export function GameCard({ game }) {
  return (
    <View
      key={game.id}
      className="flex-row bg-gray-500/50 p-4 rounded-xl gap-4 mb-10"
    >
      <Image source={{ uri: game.thumbnail }} style={styles.image} />
      <View className="max-w-[200px]">
        <Text style={styles.title}>{game.title}</Text>
        <Genre genre={game.genre} />
        <Text className="text-sm text-justify" style={styles.description}>
          {game.short_description}
        </Text>
      </View>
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
  genre: {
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
