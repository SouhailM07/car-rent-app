import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: "#161b20",
          paddingHorizontal: 24,
        },
      }}
    >
      <Stack.Screen
        name="selection/index"
        options={{ contentStyle: { padding: 0, backgroundColor: "#161b20" } }}
      />
    </Stack>
  );
}
