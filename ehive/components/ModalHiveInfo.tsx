// ModalComponent.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Keyboard,
} from "react-native";
import Modal from "react-native-modal";
import { Hive } from "@/types/Hive";
import {
  TextInput,
  TouchableWithoutFeedback,
} from "react-native-gesture-handler";

interface ModalProps {
  isVisible: boolean;
  hive: Hive;
  onClose: (updatedHive: Hive) => void;
}

const ModalComponent: React.FC<ModalProps> = ({ isVisible, onClose, hive }) => {
  const [details, setDetails] = React.useState(hive.details);
  console.log(hive);
  const handleSave = () => {
    console.log("HandleSave");
    const updatedHive = { ...hive, details };
    console.log("Updated Hive: ", updatedHive);
    // Call onClose with the updated hive
    onClose(updatedHive);
    // You can add logic here to save the updated hive to the backend
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={handleSave}
      animationIn={"zoomIn"}
      animationOut={"zoomOut"}
      avoidKeyboard={true}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.modalContainer}>
          <Text style={styles.hiveName}>{hive.name}</Text>

          <Image
            source={{ uri: hive.imageUrl }}
            style={styles.hiveImage}
            resizeMethod="resize"
            resizeMode="cover"
          />

          <TextInput
            style={styles.detailsInput}
            multiline
            value={details}
            onChangeText={(text) => setDetails(text)}
          />

          <Text
            style={{
              fontSize: 12,
              fontFamily: "Poppins_400Regular",
              color: "gray",
            }}
          >
            Qualquer modificação no campo acima será salva automaticamente!
          </Text>
        </View>
      </TouchableWithoutFeedback>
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
  hiveImage: {
    width: "75%",
    height: 170,
    borderRadius: 10,
    marginBottom: 20,
  },
  hiveName: {
    fontSize: 22,
    marginBottom: 10,
    fontFamily: "Poppins_500Medium",
  },
  detailsInput: {
    width: "100%",
    height: 100,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderColor: "orange",
    borderWidth: 1,
    padding: 10,
  },
});

export default ModalComponent;
