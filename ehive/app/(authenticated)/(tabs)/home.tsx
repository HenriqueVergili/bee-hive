import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import MainHeader from "@/components/MainHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";
import Circle from "@/components/CircleBorder";
import { router } from "expo-router";
import Push from "@/components/Push";
import { LinearGradient } from "expo-linear-gradient";
import { defaultStyles } from "@/constants/Styles";
import ModalHiveInfo from "@/components/ModalHiveInfo";
import { Hive } from "@/types/Hive";

const hivess: Hive[] = [
  {
    id: 1,
    name: "Apiário Sorocaba",
    temperature: 28,
    humidity: 40,
    sound: 55,
    weight: 8,
    imageUrl: "https://picsum.photos/1000/700",
    details: "Detalhes da colmeia 1...",
  },
  {
    id: 2,
    name: "Apiário São Paulo",
    temperature: 30,
    humidity: 35,
    sound: 60,
    weight: 10,
    imageUrl: "https://picsum.photos/1000/700",
    details: "Detalhes da colmeia 2...",
  },
  // Adicione mais colmeias conforme necessário
];

const Page = () => {
  const [infoModal, setInfoModal] = useState(false);
  const [selectedHive, setSelectedHive] = useState<Hive | null>(null);
  const [hives, setHives] = useState<Hive[]>(hivess);

  const toggleInfoModal = (hive: Hive) => {
    setSelectedHive(hive);
    setInfoModal(!infoModal);
  };

  const handleModalClose = (updatedHive: Hive) => {
    setInfoModal(false);
    setSelectedHive(null);

    const updatedHives = hives.map((h) =>
      h.id === updatedHive.id ? updatedHive : h
    );
    setHives(updatedHives);

    // TODO: mandar o request para o backend para update o details
    console.log(
      "[TODO] Patch para atualizar o campo details da hive no backend",
      updatedHives
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentInsetAdjustmentBehavior="always">
        <MainHeader title="Bem vindo, usuário" />

        {hives.map((hive) => (
          <View
            key={hive.id}
            style={[styles.mainContainer, defaultStyles.shadow]}
          >
            <View style={styles.textContainer}>
              <Text style={styles.text}>{hive.name}</Text>
            </View>
            <LinearGradient
              colors={["#FFB300", "#FFC948"]}
              style={styles.insideContainer}
            >
              <TouchableOpacity
                onPress={() => router.push("../tempMonitoring")}
              >
                <View>
                  <Circle
                    type="temperatura"
                    value={hive.temperature}
                    unit="ºC"
                  />
                </View>
                <Text style={styles.infoText}>Temperatura</Text>
              </TouchableOpacity>
            </LinearGradient>

            <LinearGradient
              colors={["#FFB300", "#FFC948"]}
              style={styles.insideContainer}
            >
              <View>
                <Circle type="umidade" value={hive.humidity} unit="%" />
              </View>
              <Text style={styles.infoText}>Umidade</Text>
            </LinearGradient>
            <LinearGradient
              colors={["#FFB300", "#FFC948"]}
              style={styles.insideContainer}
            >
              <View>
                <Circle type="som" value={hive.sound} unit="dB" />
              </View>
              <Text style={styles.infoText}>Som</Text>
            </LinearGradient>
            <LinearGradient
              colors={["#FFB300", "#FFC948"]}
              style={styles.insideContainer}
            >
              <View>
                <Circle type="peso" value={hive.weight} unit="kg" />
              </View>
              <Text style={styles.infoText}>Produção</Text>
            </LinearGradient>

            <View style={styles.textContainer}>
              <TouchableOpacity
                style={[styles.infoButton, defaultStyles.shadow]}
                onPress={() => toggleInfoModal(hive)}
              >
                <Text style={styles.infoButtonText}>Detalhes</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
      <Push />
      {selectedHive && (
        <ModalHiveInfo
          isVisible={infoModal}
          hive={selectedHive}
          onClose={handleModalClose}
        />
      )}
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
  infoText: {
    fontSize: 15,
    textAlign: "center",
    marginTop: 4,
    fontFamily: "Poppins_400Regular",
  },
  infoButton: {
    backgroundColor: "#FFB300",
    borderRadius: 10,
    width: "80%",
    height: 40,
    marginTop: 10,
    alignSelf: "center",
    justifyContent: "center",
  },
  infoButtonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    marginTop: 5,
    fontFamily: "Poppins_900Black",
  },
});

export default Page;
