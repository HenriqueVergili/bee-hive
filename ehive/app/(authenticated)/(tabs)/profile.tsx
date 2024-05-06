import { View, Text, Button, StyleSheet } from "react-native";
import React from "react";
import { useAuth } from "@/app/context/AuthContext";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";

const Page = () => {
  const { onLogout } = useAuth();

  const logout = async () => {
    if (!onLogout) return;
    await onLogout();
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <MainHeader title="Perfil do Usuário" />
      <Text>Page</Text>
      <Button title="Logout" onPress={logout} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
});
export default Page;
