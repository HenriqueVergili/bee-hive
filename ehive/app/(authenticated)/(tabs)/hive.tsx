import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";

const Page = () => {
  return (
    <SafeAreaView style={styles.container}>
      <MainHeader title="Adicionar Apiário" />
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
