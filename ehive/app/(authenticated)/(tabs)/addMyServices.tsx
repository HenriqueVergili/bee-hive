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
import { useUser } from "@/app/context/UserContext";
import { useRouter } from "expo-router";
import Modal from "react-native-modal";
import DropDownPicker from "react-native-dropdown-picker";

type Step = "selectTime" | "finalizing" | "success";

const AddMyServices = () => {
  const { user } = useUser();
  const router = useRouter();

  const [initialLoading, setInitialLoading] = useState(true);
  const [pricePerHour, setPricePerHour] = useState("");
  const [loading, setLoading] = useState(false);

  // Estados do modal
  const [isModalVisible, setModalVisible] = useState(false);
  const [step, setStep] = useState<Step>("selectTime");
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const [items, setItems] = useState([
    { label: "1 mês", value: "1" },
    { label: "2 meses", value: "2" },
    { label: "3 meses", value: "3" },
    { label: "6 meses", value: "6" },
    { label: "12 meses", value: "12" },
  ]);

  const [isPaying, setIsPublishing] = useState(false);

  useEffect(() => {
    setInitialLoading(false);
  }, []);

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  // Simplesmente abre o modal ao clicar em publicar, sem fazer chamada de API
  const publishService = async () => {
    if (!pricePerHour) {
      Alert.alert("Erro", "Por favor, insira o valor por hora");
      return;
    }
    setModalVisible(true);
  };

  const handleContinue = () => {
    if (!selectedValue) return;
    setStep("finalizing");
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    const url = `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-create-contract/${user?.email}`;
    const body = {
      expiresAfterMonthsMinimum: Number(selectedValue),
      type: "SERVICE",
      totalValueToPay: Number(pricePerHour),
      lessorPhone: "19971621181",
      title: "Serviço de Manutenção de Colmeias",
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Erro ao criar contrato:", errorText);
      throw new Error(`Erro ao criar contrato: ${errorText}`);
    }

    const data = await response.json();
    console.log("Contrato criado com sucesso:", data);
    setStep("success");
  };

  const closeModal = () => {
    setModalVisible(false);
    setStep("selectTime");
    setSelectedValue(null);
    router.push("/(authenticated)/(tabs)/home");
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

        {/* Modal com os steps */}
        <Modal
          isVisible={isModalVisible}
          onBackdropPress={closeModal}
          animationIn="zoomIn"
          animationOut="zoomOut"
        >
          <View style={modalStyles.modalContainer}>
            {step === "selectTime" && (
              <>
                <Text style={modalStyles.title}>Quase lá</Text>
                <Text style={modalStyles.message}>
                  Agora selecione o tempo que pretende oferecer o serviço:
                </Text>

                <DropDownPicker
                  open={openDropdown}
                  value={selectedValue}
                  items={items}
                  setOpen={setOpenDropdown}
                  setValue={setSelectedValue}
                  setItems={setItems}
                  placeholder="Selecione uma opção"
                  style={modalStyles.dropdown}
                />

                <TouchableOpacity
                  style={[
                    modalStyles.actionButton,
                    { backgroundColor: "#FFB300" },
                  ]}
                  onPress={handleContinue}
                  disabled={!selectedValue}
                >
                  <Text style={modalStyles.actionButtonText}>Continuar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={modalStyles.closeButton}
                  onPress={closeModal}
                >
                  <Text style={modalStyles.closeButtonText}>Fechar</Text>
                </TouchableOpacity>
              </>
            )}

            {step === "finalizing" && (
              <>
                <Text style={modalStyles.title}>Finalizando</Text>
                <Text style={modalStyles.message}>
                  Você está finalizando a criação do seu serviço. Assim que
                  confirmar estará publicado.
                </Text>

                <TouchableOpacity
                  style={[
                    modalStyles.actionButton,
                    { backgroundColor: "#FFB300" },
                  ]}
                  onPress={handlePublish}
                  disabled={isPaying}
                >
                  {isPaying ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <Text style={modalStyles.actionButtonText}>Confirmar</Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={modalStyles.closeButton}
                  onPress={closeModal}
                  disabled={isPaying}
                >
                  <Text style={modalStyles.closeButtonText}>Fechar</Text>
                </TouchableOpacity>
              </>
            )}

            {step === "success" && (
              <>
                <Text style={modalStyles.title}>Finalizado</Text>
                <Text style={modalStyles.successText}>
                  Anúncio realizado com sucesso!
                </Text>
                <TouchableOpacity
                  style={modalStyles.closeButton}
                  onPress={closeModal}
                >
                  <Text style={modalStyles.closeButtonText}>Fechar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </Modal>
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

const modalStyles = StyleSheet.create({
  modalContainer: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontFamily: "Poppins_700Bold",
    marginBottom: 10,
    textAlign: "center",
  },
  message: {
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  dropdown: {
    backgroundColor: "#F3F3F3",
    width: "100%",
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 0,
  },
  actionButton: {
    padding: 10,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  actionButtonText: {
    fontFamily: "Poppins_600SemiBold",
    color: "#FFF",
    fontSize: 16,
  },
  closeButton: {
    backgroundColor: "#CCC",
    padding: 10,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  closeButtonText: {
    fontFamily: "Poppins_600SemiBold",
    color: "#333",
    fontSize: 16,
  },
  successText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: "green",
    marginBottom: 20,
    textAlign: "center",
  },
});

export default AddMyServices;
