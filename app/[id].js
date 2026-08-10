import { Stack, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";
import Screen from "../components/Screen";
import { useEffect, useState } from "react";
import { getGameDetails } from "../lib/metacritic";

export default function Details() {
  const { id } = useLocalSearchParams();
  const [gameInfo, setGameInfo] = useState(null);

  useEffect(() => {
    if (id) {
      getGameDetails(id).then((info) => setGameInfo(info));
    }
  }, [id]);

  return (
    <Screen>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: "#ff0000" },
          headerTintColor: "black",
          headerLeft: () => {},
          headerTitle: `${gameInfo ? gameInfo.title : "Loading..."}`,
          headerRight: () => {},
        }}
      />
      <View>
        {gameInfo === null ? (
          <ActivityIndicator color="white" size="large" />
        ) : (
          <ScrollView>
            <View className="justify-center items-center">
              <Image
                className="mb-4 rounded"
                source={{ uri: gameInfo.thumbnail }}
                style={{ width: 300, height: 200, objectFit: "contain" }}
              />
              <Text className="text-2xl font-bold text-white text-center">
                {gameInfo.title}
              </Text>
              <Text className="text-base text-white/70">
                {gameInfo.short_description}
              </Text>
              <Text className="text-2xl font-bold text-white text-justify">
                {gameInfo.genre}
              </Text>
              <Text className="text-2xl font-bold text-white text-justify">
                {gameInfo.platform}
              </Text>
              <Text className="text-2xl font-bold text-white text-justify">
                {gameInfo.publisher}
              </Text>
              <Text className="text-2xl font-bold text-white text-justify">
                {gameInfo.developer}
              </Text>
              <Text className="text-2xl font-bold text-white text-justify">
                {gameInfo.release_date}
              </Text>
            </View>
          </ScrollView>
        )}
      </View>
    </Screen>
  );
}
