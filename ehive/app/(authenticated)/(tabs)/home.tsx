import { View, Text, StyleSheet } from "react-native";
import React from "react";
import MainHeader from "@/components/MainHeader";
import { SafeAreaView } from "react-native-safe-area-context";

const Page = () => {
  return (
    <SafeAreaView style={styles.container}>
      <MainHeader title="E-Hive" />
      <Text>Page</Text>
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
