// ModalApiaries.tsx
import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Share } from "react-native";
import Modal from "react-native-modal";

interface Hive {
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
}

interface ModalProps {
  isVisible: boolean;
  hives: Hive[];
  onClose: () => void;
}

const ModalApiaries: React.FC<ModalProps> = ({ isVisible, onClose, hives }) => {
  if (
    !hives ||
    hives.length === 0 ||
    hives.message?.includes("Verifique e tente novamente")
  ) {
    console.log("CAIU AUQI");
    return (
      <Modal
        isVisible={isVisible}
        onBackdropPress={onClose}
        animationIn={"zoomIn"}
        animationOut={"zoomOut"}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Nenhuma colmeia registrada</Text>
          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }

  let maxWeightHive = hives[0];
  let averageTemperature = 0;
  let averageHumidity = 0;
  let averageSound = 0;

  useEffect(() => {
    if (
      !hives ||
      hives.length === 0 ||
      hives.message?.includes("Verifique e tente novamente")
    ) {
      maxWeightHive = hives.reduce(
        (maxHive, hive) =>
          parseFloat(hive.weight) > parseFloat(maxHive.weight) ? hive : maxHive,
        hives[0]
      );

      const calculateAverage = (key: keyof Hive) => {
        const total = hives.reduce((sum, hive) => {
          const value = parseFloat(hive[key]);
          return !isNaN(value) ? sum + value : sum;
        }, 0);
        return total / hives.length;
      };

      const averageTemperature = calculateAverage("temperature").toFixed(2);
      const averageHumidity = calculateAverage("humidity").toFixed(2);
      const averageSound = calculateAverage("sound").toFixed(2);
    }
  }, [hives]);

  const shareInfo = () => {
    Share.share({
      message: `Estou usando o APP E-Hive, e tenho ${hives.length} colmeias. Dentre elas, a com maior número de mel é a ${maxWeightHive.name} com ${maxWeightHive.weight}kg, a temperatura média é de ${averageTemperature} °C, a umidade média é de ${averageHumidity} % e o som ambiente médio é de ${averageSound} dB. Baixe o APP E-Hive e comece a monitorar suas colmeias!`,
    });
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      animationIn={"zoomIn"}
      animationOut={"zoomOut"}
    >
      <View style={styles.modalContainer}>
        <Text style={styles.title}>
          Olá produtor!{"\n"}Você possui {hives.length} colmeias.
        </Text>
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            textAlign: "left",
            width: "80%",
          }}
        >
          A com maior número de mel é a
          <Text style={{ fontFamily: "Poppins_700Bold" }}>
            {" "}
            {maxWeightHive.name}
          </Text>
          <Text style={{ fontFamily: "Poppins_400Regular" }}>
            {" "}
            com {maxWeightHive.weight}kg
          </Text>
          .
        </Text>
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            marginTop: 10,
            textAlign: "left",
            width: "80%",
          }}
        >
          Informações adicionais sobre suas colmeias:
        </Text>
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            textAlign: "left",
            width: "80%",
          }}
        >
          Temperatura média:{" "}
          <Text style={{ fontFamily: "Poppins_700Bold" }}>
            {averageTemperature} °C
          </Text>
        </Text>
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            textAlign: "left",
            width: "80%",
          }}
        >
          Umidade média:{" "}
          <Text style={{ fontFamily: "Poppins_700Bold" }}>
            {averageHumidity} %
          </Text>
        </Text>
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            textAlign: "left",
            width: "80%",
          }}
        >
          Som ambiente médio:{" "}
          <Text style={{ fontFamily: "Poppins_700Bold" }}>
            {averageSound} dB
          </Text>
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
    width: "90%",
    alignSelf: "center",
  },
  title: {
    fontSize: 18,
    fontFamily: "Poppins_700Bold",
    marginBottom: 10,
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

export default ModalApiaries;
