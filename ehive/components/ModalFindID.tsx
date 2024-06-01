// ModalComponent.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import Modal from "react-native-modal";

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const ModalComponent: React.FC<ModalProps> = ({ isVisible, onClose }) => {
  const whatsappHelp = () => {
    Linking.openURL("whatsapp://app");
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
          Está precisando de ajuda para encontrar o ID?
        </Text>
        <Text style={{ fontFamily: "Poppins_400Regular" }}>
          Para encontrar o ID, pegue a caixa do sensor e procure pela placa de
          identificação.{" "}
          <Text style={{ fontFamily: "Poppins_700Bold" }}>
            O ID é um código de 6 caracteres{" "}
          </Text>{" "}
          que se encontra na lateral da caixa.
        </Text>

        <Text style={{ fontFamily: "Poppins_400Regular", marginTop: 10 }}>
          Se você não encontrar o ID, entre em contato com o suporte técnico.
        </Text>

        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            marginTop: 10,
            fontSize: 12,
          }}
        >
          Suporte Técnico: 0800 123 4567
        </Text>

        <TouchableOpacity style={styles.button} onPress={whatsappHelp}>
          <Text style={styles.buttonText}>WhatsApp</Text>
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
    marginBottom: 10,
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

export default ModalComponent;
