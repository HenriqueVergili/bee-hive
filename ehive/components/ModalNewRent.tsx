import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import Modal from "react-native-modal";
import DropDownPicker from "react-native-dropdown-picker";

interface ModalNewProps {
  isVisible: boolean;
  onClose: () => void;
  email: string;
  hiveId: string;
  totalValueToPay: number;
}

type Step = "selectTime" | "finalizing" | "success";

const ModalNewRent: React.FC<ModalNewProps> = ({
  isVisible,
  onClose,
  email,
  hiveId,
  totalValueToPay,
}) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const [items, setItems] = useState([
    { label: "1 mês", value: "1" },
    { label: "2 meses", value: "2" },
    { label: "3 meses", value: "3" },
    { label: "6 meses", value: "6" },
    { label: "12 meses", value: "12" },
  ]);

  const [step, setStep] = useState<Step>("selectTime");
  const [isPaying, setIsPaying] = useState(false);
  const [creatingContract, setCreatingContract] = useState(false);

  const handleContinue = () => {
    if (!selectedValue) return;
    setStep("finalizing");
  };

  const handlePay = async () => {
    setIsPaying(true);
    setTimeout(async () => {
      setIsPaying(false);
      // Pagamento simulado concluído, agora cria o contrato
      await createContract();
    }, 2000);
  };

  const createContract = async () => {
    try {
      setCreatingContract(true);
      const url = `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-create-contract/${email}`;
      const body = {
        expiresAfterMonthsMinimum: Number(selectedValue),
        type: "BEE_HIVE",
        totalValueToPay,
        hiveId,
      };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erro ao criar contrato: ${errorText}`);
      }

      const data = await response.json();
      console.log("Contrato criado com sucesso:", data);
      setStep("success");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
      setStep("finalizing"); // Volta para o passo finalizando se erro
    } finally {
      setCreatingContract(false);
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      animationIn="zoomIn"
      animationOut="zoomOut"
    >
      <View style={styles.modalContainer}>
        {step === "selectTime" && (
          <>
            <Text style={styles.title}>Quase lá</Text>
            <Text style={styles.message}>
              Agora selecione o tempo que pretende ficar com as colméias:
            </Text>

            <DropDownPicker
              open={openDropdown}
              value={selectedValue}
              items={items}
              setOpen={setOpenDropdown}
              setValue={setSelectedValue}
              setItems={setItems}
              placeholder="Selecione uma opção"
              style={styles.dropdown}
            />

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: "#25D366" }]}
              onPress={handleContinue}
              disabled={!selectedValue}
            >
              <Text style={styles.actionButtonText}>Continuar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </>
        )}

        {step === "finalizing" && !creatingContract && (
          <>
            <Text style={styles.title}>Finalizando</Text>
            <Text style={styles.message}>
              Você está finalizando a compra, assim que realizar o pagamento
              enviaremos o contrato para o locador, ele entrará em contato, caso
              ele decline você receberá seu dinheiro de volta.
            </Text>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: "#25D366" }]}
              onPress={handlePay}
              disabled={isPaying}
            >
              {isPaying ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.actionButtonText}>Pagar</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
              disabled={isPaying}
            >
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </>
        )}

        {step === "finalizing" && creatingContract && (
          <View style={{ alignItems: "center" }}>
            <Text style={styles.message}>Criando contrato, aguarde...</Text>
            <ActivityIndicator size="large" color="#000" />
          </View>
        )}

        {step === "success" && (
          <>
            <Text style={styles.title}>Finalizado</Text>
            <Text style={styles.successText}>
              Pagamento realizado e contrato criado com sucesso!
            </Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </>
        )}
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

export default ModalNewRent;
