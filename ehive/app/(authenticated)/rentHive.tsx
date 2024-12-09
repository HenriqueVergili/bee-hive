import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ActivityIndicator,
  TextInput,
} from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import DropDownPicker from "react-native-dropdown-picker";
import * as ImagePicker from "expo-image-picker";
import { defaultStyles } from "@/constants/Styles";
import ImagePickerModal from "@/components/ImagePickerModal";
import { setHiveForRental } from "@/services/apiService";
import { useUser } from "@/app/context/UserContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import HeaderBanner from "@/components/HeaderBanner";

const RentHive = () => {
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const [initialLoading, setInitialLoading] = useState(true);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [phone, setPhone] = useState("");
  const [rentalDuration, setRentalDuration] = useState(null);
  const [image, setImage] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [rentalDurationItems, setRentalDurationItems] = useState([
    { label: "1 mês", value: "1" },
    { label: "2 meses", value: "2" },
    { label: "3 meses", value: "3" },
    { label: "6 meses", value: "6" },
    { label: "12 meses", value: "12" },
  ]);

  const [isModalChoicesVisible, setModalChoicesVisible] = useState(false);

  const router = useRouter();
  const { hive } = useLocalSearchParams();

  useEffect(() => {
    if (hive) {
      setId(hive as string);
    }
    setInitialLoading(false);
  }, [hive]);

  const pickImage = async () => {
    let result: any = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setModalChoicesVisible(false);
    }
  };

  const openCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (permissionResult.granted === false) {
      alert("Permissão para acessar a câmera é necessária!");
      return;
    }

    let result: any = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setModalChoicesVisible(false);
    }
  };

  const toggleModalChoices = () => {
    setModalChoicesVisible(!isModalChoicesVisible);
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const publishRental = async () => {
    setLoading(true);
    if (!id || !name || !price || !rentalDuration || !phone) {
      Alert.alert("Erro", "Preencha todos os campos antes de continuar");
      setLoading(false);
      return;
    }
    try {
      if (!user) {
        throw new Error("Usuário não autenticado");
      }

      // Preparar os dados do anúncio
      const rentalData = {
        hiveId: id,
        totalValueToPay: parseFloat(price),
        type: "BEE_HIVE",
        expiresAfterMonthsMinimum: parseInt(rentalDuration),
        title: name,
        lessorPhone: phone,
      };

      await setHiveForRental(rentalData, user?.email)
        .then(async (data) => {
          // Se precisar fazer upload da imagem
          if (image) {
            const formData = new FormData();
            // @ts-expect-error
            formData.append("image", {
              uri: image,
              name: "image.jpg",
              type: "image/jpg",
            });

            try {
              const response = await fetch(
                `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-add-image-to-contract/${data.id}`, // TODO: IMPLEMENTAR
                {
                  method: "POST",
                  body: formData,
                  headers: {
                    "Content-Type": "multipart/form-data",
                  },
                }
              );

              if (!response.ok) {
                throw new Error("Erro ao enviar imagem");
              }

              console.log("Imagem enviada com sucesso");
            } catch (error) {
              console.error("Erro ao enviar imagem:", error);
              Alert.alert("Erro", `Erro ao enviar imagem: ${error}`);
            }
          }

          Alert.alert("Sucesso", "Anúncio publicado com sucesso");
          router.push("/(authenticated)/(tabs)/rentals");
        })
        .catch((error) => {
          Alert.alert("Erro", `Erro ao publicar anúncio: ${error}`);
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (error) {
      Alert.alert("Erro", `Erro ao publicar anúncio: ${error}`);
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <SafeAreaView style={styles.container}>
        <HeaderBanner title="Criar Anúncio de Locação" />
        {initialLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FFF" />
          </View>
        ) : (
          <KeyboardAwareScrollView>
            <View style={styles.mainContainer}>
              {/* ID da Colmeia - pré-preenchido, somente leitura */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>ID da Colmeia</Text>
                <TextInput
                  value={id}
                  editable={false}
                  style={[styles.textInput, { backgroundColor: "#E0E0E0" }]}
                />
              </View>

              {/* Título do Anúncio */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Título</Text>
                <TextInput
                  placeholder="Título do Anúncio"
                  placeholderTextColor="#606060"
                  onChangeText={(text) => setName(text)}
                  value={name}
                  style={styles.textInput}
                />
              </View>

              {/* Preço */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Valor (R$)</Text>
                <TextInput
                  placeholder="Preço por mês"
                  placeholderTextColor="#606060"
                  onChangeText={(text) => setPrice(text)}
                  value={price}
                  keyboardType="numeric"
                  style={styles.textInput}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Telefone para Contato</Text>
                <TextInput
                  placeholder="Seu número de telefone"
                  placeholderTextColor="#606060"
                  onChangeText={(text) => setPhone(text)}
                  value={phone}
                  keyboardType="numeric"
                  style={styles.textInput}
                />
              </View>

              {/* Tempo Mínimo de Locação */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Tempo Mínimo de Locação</Text>
                <DropDownPicker
                  open={openDropdown}
                  value={rentalDuration}
                  items={rentalDurationItems}
                  setOpen={setOpenDropdown}
                  setValue={setRentalDuration}
                  setItems={setRentalDurationItems}
                  style={styles.dropdown}
                  placeholder="Selecione a duração"
                  zIndex={5000}
                  zIndexInverse={1000}
                />
              </View>

              {/* Campo de Imagem */}
              <View style={styles.imagePickerContainer}>
                <TouchableOpacity
                  style={styles.imageContainer}
                  onPress={toggleModalChoices}
                >
                  {image ? (
                    <Image
                      source={{ uri: image }}
                      style={styles.image}
                      resizeMethod="resize"
                      resizeMode="cover"
                    />
                  ) : (
                    <View>
                      <Text style={styles.placeholder}>Adicionar Imagem</Text>
                      <Text
                        style={[
                          styles.placeholder,
                          { fontSize: 16, textAlign: "center" },
                        ]}
                      >
                        (Opcional)
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>

                {image && (
                  <TouchableOpacity
                    style={[styles.removeButton, defaultStyles.shadow]}
                    onPress={() => setImage(null)}
                  >
                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <Ionicons
                        name="image"
                        size={24}
                        color="white"
                        style={{ marginRight: 5 }}
                      />
                      <Text style={styles.removeButtonText}>Remover</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>

              {/* Botão Publicar */}
              <TouchableOpacity
                style={[styles.addButton, defaultStyles.shadow]}
                onPress={publishRental}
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
            <ImagePickerModal
              isVisible={isModalChoicesVisible}
              onClose={toggleModalChoices}
              onGalleryPress={pickImage}
              onCameraPress={openCamera}
            />
          </KeyboardAwareScrollView>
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
  inputContainer: {
    marginBottom: 20,
    zIndex: 1, // Para o DropDownPicker funcionar corretamente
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
  dropdown: {
    backgroundColor: "#F3F3F3",
    borderWidth: 0,
  },
  imagePickerContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  imageContainer: {
    width: 200,
    height: 150,
    borderColor: "#606060",
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  placeholder: {
    fontSize: 20,
    color: "#606060",
  },
  removeButton: {
    backgroundColor: "red",
    borderRadius: 10,
    width: "40%",
    height: 40,
    marginTop: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  removeButtonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontFamily: "Poppins_900Black",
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

export default RentHive;
