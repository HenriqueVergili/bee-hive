import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import MainHeader from "@/components/MainHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";
import Circle from "@/components/CircleBorder";
import { router } from "expo-router";
import Push from "@/components/Push";

const Page = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <MainHeader title="Bem vindo, usuário" />
        {/* <TouchableOpacity onPress={() => router.push("../hiveMonitoring")}>
          <View style={styles.mainContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.text}>Apiário Rio</Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="temperatura" value={34} unit="ºC" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Temperatura
              </Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="umidade" value={55} unit="%" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Umidade
              </Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="som" value={40} unit="dB" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Som
              </Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="peso" value={12} unit="kg" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Produção
              </Text>
            </View>
          </View>
        </TouchableOpacity> */}

        <View style={styles.mainContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.text}>Apiário Sorocaba</Text>
          </View>
          <View style={styles.insideContainer}>
            <TouchableOpacity onPress={() => router.push("../tempMonitoring")}>
              <View>
                <Circle type="temperatura" value={28} unit="ºC" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Temperatura
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.insideContainer}>
            <View>
              <Circle type="umidade" value={40} unit="%" />
            </View>
            <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
              Umidade
            </Text>
          </View>
          <View style={styles.insideContainer}>
            <View>
              <Circle type="som" value={55} unit="dB" />
            </View>
            <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
              Som
            </Text>
          </View>
          <View style={styles.insideContainer}>
            <View>
              <Circle type="peso" value={8} unit="kg" />
            </View>
            <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
              Produção
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => router.push("../hiveMonitoring")}>
          <View style={styles.mainContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.text}>Apiário Congo</Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="temperatura" value={39} unit="ºC" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Temperatura
              </Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="umidade" value={70} unit="%" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Umidade
              </Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="som" value={65} unit="dB" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Som
              </Text>
            </View>
            <View style={styles.insideContainer}>
              <View>
                <Circle type="peso" value={90} unit="kg" />
              </View>
              <Text style={{ fontSize: 15, textAlign: "center", marginTop: 4 }}>
                Produção
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
      <Push />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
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
    borderRadius: 15,
    padding: 20,
  },

  textContainer: {
    width: "100%",
    alignItems: "flex-start",
  },
  text: {
    fontSize: 25,
    textAlign: "center",
  },
});

export default Page;
