import { Link } from "expo-router";
import { cssInterop } from "nativewind";
import { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Genre } from "./Genre";

const StyledPressable = cssInterop(Pressable, {
  className: "style",
});

export function GameCard({ game }) {
  return (
    <Link href={`/${game.id}`} asChild>
      <StyledPressable className="active:opacity-70 border border-black active:border-white/50 bg-gray-500/10 rounded-xl ">
        <View
          key={game.id}
          className="flex-row bg-gray-500/50 p-4 rounded-xl gap-4"
        >
          <Image source={{ uri: game.thumbnail }} style={styles.image} />
          <View className="flex-shrink">
            <Text style={styles.title}>{game.title}</Text>
            <Genre genre={game.genre} />
            <Text className="text-sm " style={styles.description}>
              {game.short_description}
            </Text>
          </View>
        </View>
      </StyledPressable>
    </Link>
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
    objectFit: "contain",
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
