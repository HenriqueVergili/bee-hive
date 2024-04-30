import { useAssets } from "expo-asset";
import { View, Text, StyleSheet, Image, TextInput } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const Page = () => {
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  return (
    <SafeAreaView style={styles.container}>
      {assets && (
        <Image
          source={{
            uri: assets[0].uri,
          }}
          style={styles.logo}
        />
      )}

      <View style={styles.signupContainer}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginTop: 20,
            marginBottom: 20,
          }}
        >
          Entre na sua conta
        </Text>

        <TextInput
          style={{
            height: 40,
            width: "100%",
            borderColor: "gray",
            borderWidth: 1,
            borderRadius: 10,
            marginBottom: 20,
            backgroundColor: "gray",
          }}
          placeholder="Email"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
  logo: {
    width: "90%",
    height: "40%",
    marginTop: 20,
    alignSelf: "center",
  },
  signupContainer: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingStart: "5%",
    paddingEnd: "5%",
    width: "85%",
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 20,
  },
});

export default Page;
