import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import Modal from "react-native-modal";
import { Hive } from "@/types/Hive";
import {
  TextInput,
  TouchableWithoutFeedback,
} from "react-native-gesture-handler";
import ImagePickerModal from "./ImagePickerModal";
import * as ImagePicker from "expo-image-picker";

interface ModalProps {
  isVisible: boolean;
  hive: Hive;
  onClose: (updatedHive: Hive) => void;
}

const ModalComponent: React.FC<ModalProps> = ({ isVisible, onClose, hive }) => {
  const [details, setDetails] = React.useState(hive.details);
  const [image, setImage] = React.useState(hive.imageUrl);
  const [isModalChoicesVisible, setModalChoicesVisible] = React.useState(false);

  const handleSave = () => {
    const updatedHive = { ...hive, details, imageUrl: image };
    onClose(updatedHive);
  };

  const toggleModalChoices = () => {
    if (Keyboard.isVisible()) {
      Keyboard.dismiss();
      return;
    }
    setModalChoicesVisible(!isModalChoicesVisible);
  };

  const saveImage = async (imageSelected: any) => {
    const formData = new FormData();
    // @ts-expect-error
    formData.append("image", {
      uri: imageSelected,
      name: "image.jpg",
      type: "image/jpg",
    });

    try {
      const response = await fetch(
        `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-add-image-to-hive/${hive.id}`,
        {
          method: "POST",
          body: formData,
          headers: {},
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao enviar imagem");
      }

      const data = await response.json();
      console.log("Imagem enviada com sucesso", data.imageUrl);
      setImage(data.imageUrl);
    } catch (error) {
      console.error("Erro ao enviar imagem:", error);
      Alert.alert("Erro", `Erro ao enviar imagem: ${error}`);
    }
  };

  const pickImage = async () => {
    let result: any = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      console.log(result.assets[0].uri);
      setImage(result.assets[0].uri);
      setModalChoicesVisible(false);
      await saveImage(result.assets[0].uri);
    }
  };

  const openCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (permissionResult.granted === false) {
      alert("Permissão para acessar a câmera é necessária!");
      return;
    }

    let result: any = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.cancelled) {
      setImage(result.assets[0].uri);
      setModalChoicesVisible(false);
      await saveImage(result.assets[0].uri);
    }
  };

  if (!hive) return null;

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
          <TouchableWithoutFeedback
            style={styles.imageContainer}
            onPress={toggleModalChoices}
          >
            {image ? (
              <Image
                source={{ uri: image }}
                style={styles.image}
                contentFit="cover"
                placeholder={require("@/assets/images/adaptive-icon.png")}
              />
            ) : (
              <View>
                <Text style={styles.placeholder}>Adicionar Imagem</Text>
              </View>
            )}
          </TouchableWithoutFeedback>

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
      <ImagePickerModal
        isVisible={isModalChoicesVisible}
        onClose={toggleModalChoices}
        onGalleryPress={pickImage}
        onCameraPress={openCamera}
      />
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
  imageContainer: {
    width: 250,
    height: 170,
    borderColor: "#606060",
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  image: {
    width: 250,
    height: 170,
    borderRadius: 10,
  },
  placeholder: {
    color: "#606060",
    fontSize: 20,
    fontFamily: "Poppins_400Regular",
  },
});

export default ModalComponent;
