import { Stack } from "expo-router";
import AppPaperProvider from "../src/providers/PaperProvider";
import { StatusBar, View } from "react-native";
import tw from "../src/lib/tw";
import * as NavigationBar from "expo-navigation-bar";
import { useEffect } from "react";

export default function Layout() {
  useEffect(() => {
    // Hide navigation bar (3 buttons)
    NavigationBar.setVisibilityAsync("hidden");
    NavigationBar.setBehaviorAsync("inset-swipe");
  }, []);
  return (
    <AppPaperProvider>
      <Stack
        screenOptions={{
          header: () => (
            <View
              style={[
                { height: (StatusBar.currentHeight || 0) + 10 },
                tw`bg-[#161b20]`,
              ]}
            />
          ),
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            // #252b30
            contentStyle: { paddingHorizontal: 24, backgroundColor: "#161b20" },
          }}
        />
      </Stack>
    </AppPaperProvider>
  );
}
