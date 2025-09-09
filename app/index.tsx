import { Text, View } from "react-native";
import tw from "../src/lib/tw";

export default function Home() {
  return (
    <View style={tw`flex-1 justify-center items-center`}>
      <Text>Welcome to the absolute shadow</Text>
    </View>
  );
}
