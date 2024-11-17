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
  title: string;
  message: string;
  whatsappNumber: string;
}

const ModalAcceptContract: React.FC<ModalProps> = ({
  isVisible,
  onClose,
  title,
  message,
  whatsappNumber,
}) => {
  const openWhatsApp = () => {
    const url = `whatsapp://send?phone=${whatsappNumber}`;
    Linking.openURL(url).catch(() => {
      alert("Não foi possível abrir o WhatsApp");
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
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>

        <TouchableOpacity style={styles.button} onPress={openWhatsApp}>
          <Text style={styles.buttonText}>Entrar em Contato via WhatsApp</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Fechar</Text>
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
  button: {
    backgroundColor: "#25D366", // Cor do WhatsApp
    padding: 10,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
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
});

export default ModalAcceptContract;
