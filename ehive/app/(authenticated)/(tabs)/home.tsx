import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import MainHeader from "@/components/MainHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";
import Circle from "@/components/CircleBorder";
import { router } from "expo-router";
import Push from "@/components/Push";
import { LinearGradient } from "expo-linear-gradient";
import { defaultStyles } from "@/constants/Styles";

const Page = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentInsetAdjustmentBehavior="always">
        <MainHeader title="Bem vindo, usuário" />

        <View style={[styles.mainContainer, defaultStyles.shadow]}>
          <View style={styles.textContainer}>
            <Text style={styles.text}>Apiário Sorocaba</Text>
          </View>
          <LinearGradient
            colors={["#FFB300", "#FFC948"]}
            style={styles.insideContainer}
          >
            <TouchableOpacity onPress={() => router.push("../tempMonitoring")}>
              <View>
                <Circle type="temperatura" value={28} unit="ºC" />
              </View>
              <Text
                style={{
                  fontSize: 15,
                  textAlign: "center",
                  marginTop: 4,
                  fontFamily: "Poppins_400Regular",
                }}
              >
                Temperatura
              </Text>
            </TouchableOpacity>
          </LinearGradient>

          <LinearGradient
            colors={["#FFB300", "#FFC948"]}
            style={styles.insideContainer}
          >
            <View>
              <Circle type="umidade" value={40} unit="%" />
            </View>
            <Text
              style={{
                fontSize: 15,
                textAlign: "center",
                marginTop: 4,
                fontFamily: "Poppins_400Regular",
              }}
            >
              Umidade
            </Text>
          </LinearGradient>
          <LinearGradient
            colors={["#FFB300", "#FFC948"]}
            style={styles.insideContainer}
          >
            <View>
              <Circle type="som" value={55} unit="dB" />
            </View>
            <Text
              style={{
                fontSize: 15,
                textAlign: "center",
                marginTop: 4,
                fontFamily: "Poppins_400Regular",
              }}
            >
              Som
            </Text>
          </LinearGradient>
          <LinearGradient
            colors={["#FFB300", "#FFC948"]}
            style={styles.insideContainer}
          >
            <View>
              <Circle type="peso" value={8} unit="kg" />
            </View>
            <Text
              style={{
                fontSize: 15,
                textAlign: "center",
                marginTop: 4,
                fontFamily: "Poppins_400Regular",
              }}
            >
              Produção
            </Text>
          </LinearGradient>
        </View>
      </ScrollView>
      <Push />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
    marginBottom: -35,
  },
  mainContainer: {
    marginTop: 20,
    backgroundColor: "#FFF",
    width: "85%",
    alignSelf: "center",
    borderRadius: 10,
    padding: 15,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  insideContainer: {
    marginTop: 20,
    marginHorizontal: 10,
    backgroundColor: "#FFB300",
    width: "43%",
    alignSelf: "center",
    borderRadius: 10,
    padding: 10,
  },

  textContainer: {
    width: "100%",
    alignItems: "flex-start",
  },
  text: {
    fontFamily: "Poppins_400Regular",
    fontSize: 24,
    textAlign: "center",
  },
});

export default Page;
