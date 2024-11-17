import {
  useFonts,
  Poppins_100Thin,
  Poppins_100Thin_Italic,
  Poppins_200ExtraLight,
  Poppins_200ExtraLight_Italic,
  Poppins_300Light,
  Poppins_300Light_Italic,
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_500Medium_Italic,
  Poppins_600SemiBold,
  Poppins_600SemiBold_Italic,
  Poppins_700Bold,
  Poppins_700Bold_Italic,
  Poppins_800ExtraBold,
  Poppins_800ExtraBold_Italic,
  Poppins_900Black,
  Poppins_900Black_Italic,
} from "@expo-google-fonts/poppins";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { UserProvider } from "./context/UserContext";
import LoadingAnimation from "@/components/LoadingAnimation";
import MapLocation from "./(authenticated)/mapLocation";
export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const InitialLayout = () => {
  const [loaded, error] = useFonts({
    Poppins_100Thin,
    Poppins_100Thin_Italic,
    Poppins_200ExtraLight,
    Poppins_200ExtraLight_Italic,
    Poppins_300Light,
    Poppins_300Light_Italic,
    Poppins_400Regular,
    Poppins_400Regular_Italic,
    Poppins_500Medium,
    Poppins_500Medium_Italic,
    Poppins_600SemiBold,
    Poppins_600SemiBold_Italic,
    Poppins_700Bold,
    Poppins_700Bold_Italic,
    Poppins_800ExtraBold,
    Poppins_800ExtraBold_Italic,
    Poppins_900Black,
    Poppins_900Black_Italic,
  });
  const router = useRouter();
  const { authState } = useAuth();
  const segments = useSegments();

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded && authState?.isLoaded) {
      setTimeout(() => {
        SplashScreen.hideAsync();
      }, 1000);
    }
  }, [loaded, authState?.isLoaded]);

  useEffect(() => {
    console.log("InitialLayout", loaded, authState?.isLoaded);
    console.log("segments", segments);
    console.log("authState", authState);
    if (!loaded || authState?.isLoaded === false) return;

    const publicRoutes = [
      "/login",
      "/signup",
      "/signupsenha",
      "/monitoringLanding",
      "/notifyLanding",
      "/index",
      "/recoverPassword",
    ];

    const inAuthGroup = segments[0] === "(authenticated)";

    if (authState?.authenticated && !inAuthGroup) {
      console.log("Redirecting to /authenticated/tabs/home");
      router.replace("/(authenticated)/(tabs)/home");
    } else if (
      !authState?.authenticated &&
      publicRoutes.includes(segments.join("/"))
    ) {
      console.log("Redirecting to /login");
      router.replace("/login");
    }
  }, [loaded, authState, segments]);

  if (!loaded || authState?.isLoaded === false) {
    return <LoadingAnimation />;
  }

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen name="monitoringLanding" options={{ headerShown: false }} />
      <Stack.Screen name="notifyLanding" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
      <Stack.Screen name="signupsenha" options={{ headerShown: false }} />

      <Stack.Screen
        name="(authenticated)/tempMonitoring"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="(authenticated)/humidityMonitoring"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="(authenticated)/soundMonitoring"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="(authenticated)/weightMonitoring"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="recoverPassword"
        options={{ title: "Esqueci minha senha", presentation: "modal" }}
      />

      <Stack.Screen
        name="(authenticated)/(tabs)"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="(authenticated)/editProfile"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="(authenticated)/mapLocation"
        options={{ title: "Localização da Colméia" }}
      />
      <Stack.Screen
        name="(authenticated)/rentHive"
        options={{ headerShown: false }}
      />
    </Stack>
  );
};

const RootLayoutNav = () => {
  return (
    <UserProvider>
      <AuthProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <StatusBar style="light" />
          <InitialLayout />
        </GestureHandlerRootView>
      </AuthProvider>
    </UserProvider>
  );
};

export default RootLayoutNav;
