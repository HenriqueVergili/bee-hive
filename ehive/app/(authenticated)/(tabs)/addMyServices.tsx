import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ActivityIndicator,
  TextInput,
} from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { defaultStyles } from "@/constants/Styles";
import { setServiceAvailability } from "@/services/apiService";
import { useUser } from "@/app/context/UserContext";
import { useRouter } from "expo-router";

const AddMyServices = () => {
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const [initialLoading, setInitialLoading] = useState(true);
  const [pricePerHour, setPricePerHour] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Qualquer ação de carregamento inicial
    setInitialLoading(false);
  }, []);

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const publishService = async () => {
    setLoading(true);
    if (!pricePerHour) {
      Alert.alert("Erro", "Por favor, insira o valor por hora");
      setLoading(false);
      return;
    }
    try {
      if (!user) {
        throw new Error("Usuário não autenticado");
      }

      const serviceData = {
        userId: user.id,
        pricePerHour: parseFloat(pricePerHour),
      };

      await setServiceAvailability(serviceData)
        .then(() => {
          Alert.alert("Sucesso", "Serviço publicado com sucesso");
          router.push("/(authenticated)/(tabs)/home");
        })
        .catch((error: any) => {
          Alert.alert("Erro", `Erro ao publicar serviço: ${error}`);
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (error) {
      Alert.alert("Erro", `Erro ao publicar serviço: ${error}`);
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <SafeAreaView style={styles.container}>
        <MainHeader title="Oferecer Serviços" />
        {initialLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FFF" />
          </View>
        ) : (
          <View>
            <View style={styles.mainContainer}>
              {/* Texto Informativo */}
              <Text style={styles.infoText}>
                Aqui, você estará disponível para ser contatado por outros
                apicultores interessados em serviços de manutenção de colmeias.
              </Text>

              {/* Valor por Hora */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Valor por Hora (R$)</Text>
                <TextInput
                  placeholder="Informe o valor por hora"
                  placeholderTextColor="#606060"
                  onChangeText={(text) => setPricePerHour(text)}
                  value={pricePerHour}
                  keyboardType="numeric"
                  style={styles.textInput}
                />
              </View>

              {/* ID do Usuário */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Informações do Usuário</Text>
                <TextInput
                  value={user ? user.id : ""}
                  editable={false}
                  style={[styles.textInput, { backgroundColor: "#E0E0E0" }]}
                />
                <TextInput
                  value={user ? user.name : ""}
                  editable={false}
                  style={[
                    styles.textInput,
                    { backgroundColor: "#E0E0E0", marginTop: 10 },
                  ]}
                />
              </View>

              {/* Botão Publicar */}
              <TouchableOpacity
                style={[styles.addButton, defaultStyles.shadow]}
                onPress={publishService}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="white" size={"large"} />
                ) : (
                  <Text style={styles.addButtonText}>Publicar</Text>
                )}
              </TouchableOpacity>
            </View>
            <View style={{ height: 20 }}></View>
          </View>
        )}
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  mainContainer: {
    marginTop: 15,
    backgroundColor: "#FFF",
    width: "95%",
    alignSelf: "center",
    borderRadius: 20,
    padding: 20,
  },
  infoText: {
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontFamily: "Poppins_700Bold",
    marginBottom: 5,
  },
  textInput: {
    backgroundColor: "#F3F3F3",
    color: "#000",
    fontSize: 18,
    width: "100%",
    height: 47,
    borderRadius: 10,
    textAlign: "left",
    paddingLeft: 20,
  },
  addButton: {
    backgroundColor: "#FFB300",
    borderRadius: 15,
    width: "80%",
    height: 50,
    marginTop: 20,
    alignSelf: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    marginTop: 2,
    fontFamily: "Poppins_900Black",
  },
});

export default AddMyServices;
