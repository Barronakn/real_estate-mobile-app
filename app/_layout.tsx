import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppProvider } from "./_context/AppContext";
import { Toast } from "../components/Toast";

const RootLayout = () => {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="auth" />
        </Stack>
        <Toast />
      </AppProvider>
    </SafeAreaProvider>
  );
};

export default RootLayout;
