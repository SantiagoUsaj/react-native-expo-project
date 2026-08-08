import { View, Text } from "react-native";

export function Genre({ genre }) {
  const getColors = () => {
    if (genre === "Shooter") {
      return "bg-red-500";
    } else if (genre === "MMORPG") {
      return "bg-blue-500";
    } else if (genre === "Strategy") {
      return "bg-green-500";
    } else if (genre === "RPG") {
      return "bg-yellow-500";
    } else if (genre === "Racing") {
      return "bg-purple-500";
    } else if (genre === "Sports") {
      return "bg-pink-500";
    } else if (genre === "Battle Royale") {
      return "bg-indigo-500";
    }
  };

  const className = getColors();

  return (
    <View
      className={`${className} w-1/2 justify-center items-center  rounded-full`}
    >
      <Text className="text-white text-sm">{genre}</Text>
    </View>
  );
}
