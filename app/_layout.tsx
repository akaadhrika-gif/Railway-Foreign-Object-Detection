import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      
      <Stack.Screen name="splash" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />

      {/* User App */}
      <Stack.Screen name="(tabs)" />

      {/* Admin App */}
      <Stack.Screen name="(adminTabs)" />

      {/* Other Screens */}
      <Stack.Screen name="alert" />
      <Stack.Screen name="location" />

    </Stack>
  );
}