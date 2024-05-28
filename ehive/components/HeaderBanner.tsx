import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const HeaderBanner = ({
  title = "",
  apiaryName = "",
  removeBorderRadius = false,
  graphicPage = false,
}) => {
  const router = useRouter();
  return (
    <View
      style={[
        styles.container,
        removeBorderRadius ? styles.noBorderRadius : null,
      ]}
    >
      <View style={styles.content}>
        <TouchableOpacity
          onPress={() => {
            router.back();
          }}
        >
          <FontAwesome name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        {graphicPage ? (
          <View style={{ flexDirection: "column" }}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subTitle}>{apiaryName}</Text>
          </View>
        ) : (
          <Text style={styles.title}>{title}</Text>
        )}
        <View style={{ width: 20 }}></View>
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
  noBorderRadius: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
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
  subTitle: {
    color: "black",
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
    fontSize: 16,
  },
});

export default HeaderBanner;
