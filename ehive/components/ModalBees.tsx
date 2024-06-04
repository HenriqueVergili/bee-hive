// ModalBees.tsx
import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Share } from "react-native";
import Modal from "react-native-modal";

interface Bee {
  id: string;
  name: string;
  code: string;
  imageUrl: string;
  details: string;
  temperature: string;
  humidity: string;
  sound: string;
  weight: string;
  beeSpecies: string;
  baselineHumidity: string;
  baselineTemperature: string;
  baselineSound: string;
  baselineWeight: string;
}

interface ModalProps {
  isVisible: boolean;
  bees: Bee[];
  onClose: () => void;
  beesQuantity: number;
}

const ModalBees: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  bees,
  beesQuantity,
}) => {
  if (
    !bees ||
    bees.length === 0 ||
    bees.message?.includes("Verifique e tente novamente")
  ) {
    return (
      <Modal
        isVisible={isVisible}
        onBackdropPress={onClose}
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Nenhuma abelha registrada</Text>
          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }

  const shareInfo = () => {
    Share.share({
      message: `Eu possuo ${beesQuantity} espécie de abelhas nas minhas colmeias! 🐝`,
    });
  };

  let speciesCount: { [key: string]: number } = {};
  let speciesWeight: { [key: string]: number } = {};
  let maxWeightSpecies: string = "";
  useEffect(() => {
    if (
      bees.length === 0 ||
      bees.message?.includes("Verifique e tente novamente")
    ) {
      // Contando as espécies de abelhas
      speciesCount = bees.reduce((acc: { [key: string]: number }, bee) => {
        acc[bee.beeSpecies] = (acc[bee.beeSpecies] || 0) + 1;
        return acc;
      }, {});

      // Calculando a espécie que mais produz mel
      speciesWeight = bees.reduce((acc: { [key: string]: number }, bee) => {
        acc[bee.beeSpecies] =
          (acc[bee.beeSpecies] || 0) + parseFloat(bee.weight);
        return acc;
      }, {});

      maxWeightSpecies = Object.keys(speciesWeight).reduce((a, b) =>
        speciesWeight[a] > speciesWeight[b] ? a : b
      );
    }
  }, [bees]);

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      animationIn={"zoomIn"}
      animationOut={"zoomOut"}
    >
      <View style={styles.modalContainer}>
        <Text style={styles.title}>Olá produtor!</Text>
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            marginTop: 10,
            textAlign: "left",
            width: "75%",
          }}
        >
          Informações sobre suas abelhas:
        </Text>
        {Object.keys(speciesCount).map((species) => (
          <Text
            key={species}
            style={{
              fontFamily: "Poppins_400Regular",
              textAlign: "left",
              width: "75%",
            }}
          >
            Espécie:{" "}
            <Text style={{ fontFamily: "Poppins_700Bold" }}>{species}</Text> -{" "}
            <Text style={{ fontFamily: "Poppins_700Bold" }}>
              {speciesCount[species]} colmeias
            </Text>
          </Text>
        ))}
        <Text style={{ fontFamily: "Poppins_400Regular", marginTop: 10 }}>
          A espécie que mais tem mel produzido é a{" "}
          <Text style={{ fontFamily: "Poppins_700Bold" }}>
            {maxWeightSpecies} com {speciesWeight[maxWeightSpecies]}kg
            armazenados no momento.
          </Text>
          .
        </Text>
        <TouchableOpacity style={styles.button} onPress={shareInfo}>
          <Text style={styles.buttonText}>Compartilhar</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FFB300",
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    fontFamily: "Poppins_600SemiBold",
    color: "#FFF",
  },
});

export default ModalBees;
