import { View, Text, StyleSheet, Image } from "react-native";
import { useAssets } from "expo-asset";
import React from "react";
import { defaultStyles } from "@/constants/Styles";

const HeaderBanner = ({ title }: { title: string }) => {
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logo}>
          {assets && (
            <Image
              source={{
                uri: assets[0].uri,
              }}
              style={[styles.logo]}
              resizeMode="cover"
            />
          )}
        </View>
        <Text style={styles.title}>
          {title.length > 24 ? title.substring(0, 24) : title}
        </Text>
        <View style={{ width: 45 }} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    width: "95%",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 10,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
  },
  title: {
    marginTop: 5,
    color: "black",
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    fontSize: 20,
  },
  logo: {
    width: 50,
    height: 50,
  },
});

export default HeaderBanner;
