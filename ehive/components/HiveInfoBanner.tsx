import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  GestureResponderEvent,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Circle from "@/components/CircleBorder";
import { defaultStyles } from "@/constants/Styles";
import { Hive } from "@/types/Hive";
import { Ionicons } from "@expo/vector-icons";

interface HiveInfoBannerProps {
  hive: Hive;
  onDetailsPress: (event: GestureResponderEvent) => void;
  onRentPress: (event: GestureResponderEvent) => void;
  isRented: boolean;
  onNavigateToTemp: (event: GestureResponderEvent) => void;
  onNavigateToHumidity: (event: GestureResponderEvent) => void;
  onNavigateToSound: (event: GestureResponderEvent) => void;
  onNavigateToWeight: (event: GestureResponderEvent) => void;
  onDeletePress: () => void;
}

const HiveInfoBanner: React.FC<HiveInfoBannerProps> = ({
  hive,
  onDetailsPress,
  onRentPress,
  isRented,
  onNavigateToTemp,
  onNavigateToHumidity,
  onNavigateToSound,
  onNavigateToWeight,
  onDeletePress,
}) => {
  const confirmDeletion = () => {
    Alert.alert(
      "Deletar Colmeia",
      "Você tem certeza que deseja deletar essa colmeia?\n\nSerá possível adicionar novamente, mas todos os dados serão perdidos.",
      [
        {
          text: "Cancelar",
          onPress: () => console.log("Cancelou"),
          style: "cancel",
        },
        { text: "Deletar", onPress: () => onDeletePress() },
      ]
    );
  };

  return (
    <View key={hive.id} style={[styles.mainContainer, defaultStyles.shadow]}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>{hive.name}</Text>
        <TouchableOpacity onPress={confirmDeletion}>
          <Ionicons name="trash-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <LinearGradient
        colors={["#FFB300", "#FFC948"]}
        style={styles.insideContainer}
      >
        <TouchableOpacity onPress={onNavigateToTemp}>
          <View>
            <Circle type="temperatura" value={hive.temperature} unit="ºC" />
          </View>
          <Text style={styles.infoText}>Temperatura</Text>
        </TouchableOpacity>
      </LinearGradient>

      <LinearGradient
        colors={["#FFB300", "#FFC948"]}
        style={styles.insideContainer}
      >
        <TouchableOpacity onPress={onNavigateToHumidity}>
          <View>
            <Circle type="umidade" value={hive.humidity} unit="%" />
          </View>
          <Text style={styles.infoText}>Umidade</Text>
        </TouchableOpacity>
      </LinearGradient>

      <LinearGradient
        colors={["#FFB300", "#FFC948"]}
        style={styles.insideContainer}
      >
        <TouchableOpacity onPress={onNavigateToSound}>
          <View>
            <Circle type="som" value={hive.sound} unit="dB" />
          </View>
          <Text style={styles.infoText}>Som</Text>
        </TouchableOpacity>
      </LinearGradient>

      <LinearGradient
        colors={["#FFB300", "#FFC948"]}
        style={styles.insideContainer}
      >
        <TouchableOpacity onPress={onNavigateToWeight}>
          <View>
            <Circle type="peso" value={hive.weight} unit="kg" />
          </View>
          <Text style={styles.infoText}>Produção</Text>
        </TouchableOpacity>
      </LinearGradient>

      <View style={styles.infoButtonContainer}>
        <TouchableOpacity
          style={[
            styles.infoButton,
            defaultStyles.shadow,
            isRented ? styles.buttonRented : styles.buttonAvailable,
            isRented && styles.buttonDisabled,
          ]}
          onPress={isRented ? undefined : onRentPress}
          disabled={isRented}
        >
          <Text style={styles.infoButtonText}>
            {isRented ? "Alugada" : "Alugar"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.infoButton,
            defaultStyles.shadow,
            { backgroundColor: "#FFB300" },
          ]}
          onPress={onDetailsPress}
        >
          <Text style={styles.infoButtonText}>Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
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
    borderRadius: 10,
    marginHorizontal: "auto",
    width: "40%",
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
  infoButtonContainer: {
    flexDirection: "row",
    width: "100%",

    alignSelf: "center",
    marginTop: 20,
    gap: 10,
  },
  rented: {
    color: "green",
    fontSize: 16,
    marginTop: 5,
    fontFamily: "Poppins_600SemiBold",
  },
  buttonAvailable: {
    backgroundColor: "green",
  },
  buttonRented: {
    backgroundColor: "grey",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});

export default HiveInfoBanner;
