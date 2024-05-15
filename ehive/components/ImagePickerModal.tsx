import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Modal from "react-native-modal";

interface ImagePickerModalProps {
  isVisible: boolean;
  onClose: () => void;
  onGalleryPress: () => void;
  onCameraPress: () => void;
}

const ImagePickerModal: React.FC<ImagePickerModalProps> = ({
  isVisible,
  onClose,
  onGalleryPress,
  onCameraPress,
}) => {
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      animationIn={"zoomIn"}
      animationOut={"zoomOut"}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Escolher uma Opção</Text>
          <TouchableOpacity style={styles.button} onPress={onGalleryPress}>
            <Text style={styles.buttonText}>Escolher da Galeria</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={onCameraPress}>
            <Text style={styles.buttonText}>Tirar Foto</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 30,
  },
  title: {
    fontSize: 20,
    fontFamily: "Poppins_700Bold",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FFB300",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontFamily: "Poppins_600SemiBold",
  },
  closeButton: {
    backgroundColor: "#DDDDDD",
    borderRadius: 5,
    padding: 10,
    alignItems: "center",
  },
  closeButtonText: {
    color: "black",
    fontSize: 16,
  },
});

export default ImagePickerModal;
