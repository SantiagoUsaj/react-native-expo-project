import { Link } from "expo-router";
import { Pressable, ScrollView, Text } from "react-native";
import { HomeIcon } from "../../components/Icons";
import Screen from "../../components/Screen";

export default function About() {
  return (
    <Screen>
      <ScrollView className="pt-24 bg-black">
        <Text className="text-2xl font-bold text-white">About</Text>

        <Text className="text-white text-justify mt-4">
          This app is a simple game review app that uses the Metacritic API to
          fetch game data. It is built using React Native and Expo, and it uses
          the Expo Router for navigation. The app displays a list of games with
          their titles, genres, and short descriptions. Users can click on a
          game to view more details about it.
        </Text>

        <Link asChild href="/">
          <Pressable>
            <HomeIcon />
          </Pressable>
        </Link>
      </ScrollView>
    </Screen>
  );
}
