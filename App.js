import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

const icon = require("./assets/icon.png");

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Image
        //fadeDuration={500}
        //blurRadius={15}
        source={icon}
        style={{ width: 100, height: 100, resizeMode: "center" }}
      />
      <Image
        source={{
          uri: "https://media.vandal.net/i/640x360/10-2023/17/202310171652270_5.jpg.webp",
        }}
        style={{ width: 640, height: 360, resizeMode: "center" }}
      />
      <Text style={{ color: "white" }}>Testing App</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
});
