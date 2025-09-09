import { Stack } from "expo-router";
import AppPaperProvider from "../src/providers/PaperProvider";

export default function Layout() {
  return (
    <AppPaperProvider>
      <Stack />
    </AppPaperProvider>
  );
}
