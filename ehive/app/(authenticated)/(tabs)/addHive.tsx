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
} from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { TextInput } from "react-native-gesture-handler";
import ModalFindID from "@/components/ModalFindID";
import DropDownPicker from "react-native-dropdown-picker";
import * as ImagePicker from "expo-image-picker";
import { defaultStyles } from "@/constants/Styles";
import ImagePickerModal from "@/components/ImagePickerModal";
import { Skeleton } from "moti/skeleton";
import { setUserHive } from "@/services/apiService";
import { useUser } from "@/app/context/UserContext";
import { Ionicons } from "@expo/vector-icons";
import { router, useNavigation } from "expo-router";

const Page = () => {
  const navigation = useNavigation() as any;
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const [initialLoading, setInitialLoading] = useState(true);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [items, setItems] = useState([
    { label: "abelha 1", value: "abelha" },
    { label: "anbelha 2", value: "anbelha" },
    { label: "albelha 3", value: "albelha" },
  ]);

  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalChoicesVisible, setModalChoicesVisible] = useState(false);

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
    }
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const toggleModalChoices = () => {
    setModalChoicesVisible(!isModalChoicesVisible);
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const addHive = async () => {
    setLoading(true);
    if (!id || !name || !value) {
      Alert.alert(
        "Erro",
        "Preencha todos os campos de texto antes de continuar"
      );
      setLoading(false);
      return;
    }
    try {
      console.log("Adicionando colmeia");
      console.log("ID:", id);
      console.log("Nome:", name);
      console.log("Tipo de abelha:", value);
      console.log("Imagem:", image);
      if (!user) {
        throw new Error("Usuário não autenticado para adicionar colmeia");
      }
      await setUserHive(name, id, value, user.id)
        .then(async (data) => {
          if (image) {
            console.log("Enviando imagem");
            const formData = new FormData();
            formData.append("image", {
              uri: image,
              name: "image.jpg",
              type: "image/jpg",
            } as any);

            try {
              const response = await fetch(
                `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-add-image-to-hive/${data.id}`,
                {
                  method: "POST",
                  body: formData,
                  headers: {},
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

          Alert.alert("Sucesso", "Colmeia adicionada com sucesso");
          setId("");
          setName("");
          setValue(null);
          setImage(null);
          router.push("/(authenticated)/(tabs)/home");
        })
        .catch((error) => {
          Alert.alert("Erro", `Erro ao adicionar colmeia: ${error}`);
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (error) {
      Alert.alert("Erro", `Erro ao adicionar colmeia: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchBeeSpecies = async () => {
      try {
        const response = await fetch(
          `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-get-bee-species`
        );
        const data = await response.json();
        const formattedData = data.map((item: any) => ({
          label: item.name,
          value: item.id,
        }));
        setItems(formattedData);
        setInitialLoading(false);
      } catch (error) {
        Alert.alert("Erro", "Erro ao carregar espécies de abelhas" + error);
      }
    };

    fetchBeeSpecies();
  }, []);

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <SafeAreaView style={styles.container}>
        <MainHeader title="Adicionar Colmeia" />
        {initialLoading ? (
          <View style={styles.mainContainer}>
            <View style={styles.idContainer}>
              <View style={{ width: "50%", justifyContent: "center" }}>
                <Skeleton
                  height={47}
                  width={"100%"}
                  colorMode="light"
                ></Skeleton>
              </View>
              <View
                style={{
                  width: "50%",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  marginTop: 5,
                  marginLeft: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: 15,
                    fontFamily: "Poppins_400Regular",
                    color: "lightgray",
                  }}
                >
                  Não sei meu ID
                </Text>
                <TouchableOpacity
                  style={{
                    width: "100%",
                    alignItems: "flex-start",
                    justifyContent: "center",
                  }}
                  onPress={toggleModal}
                >
                  <Text
                    style={{
                      color: "#F1F1F1",
                      fontSize: 14,
                      fontFamily: "Poppins_700Bold",
                    }}
                  >
                    Clique aqui
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View
              style={{
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
                marginTop: 20,
              }}
            >
              <Skeleton height={47} width={"100%"} colorMode="light"></Skeleton>
            </View>

            <View
              style={{
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
                marginTop: 20,
              }}
            >
              <Skeleton height={47} width={"100%"} colorMode="light"></Skeleton>
            </View>

            <View
              style={{
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
                marginTop: 20,
              }}
            >
              <Skeleton height={200} width={200} colorMode="light"></Skeleton>
            </View>

            <TouchableOpacity
              style={[
                styles.addButton,
                defaultStyles.shadow,
                { backgroundColor: "lightgray" },
              ]}
              disabled={true}
            >
              <ActivityIndicator color="white" size={"large"} />
            </TouchableOpacity>
          </View>
        ) : (
          <KeyboardAwareScrollView>
            <View style={styles.mainContainer}>
              {/* Linha do ID */}
              <View style={styles.idContainer}>
                <View
                  style={{
                    width: "50%",
                    justifyContent: "center",
                  }}
                >
                  <TextInput
                    placeholder="ID"
                    placeholderTextColor={"#606060"}
                    onChangeText={(text) => setId(text)}
                    value={id}
                    maxLength={6}
                    style={{
                      backgroundColor: "#F3F3F3",
                      color: "#000",
                      fontSize: 20,
                      width: "80%",
                      height: 47,
                      borderRadius: 10,
                      textAlign: "center",
                    }}
                  />
                </View>
                <View
                  style={{
                    width: "50%",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    marginTop: 5,
                  }}
                >
                  <Text
                    style={{ fontSize: 15, fontFamily: "Poppins_400Regular" }}
                  >
                    Não sei meu ID
                  </Text>
                  <TouchableOpacity
                    style={{
                      width: "100%",
                      alignItems: "flex-start",
                      justifyContent: "center",
                    }}
                    onPress={toggleModal}
                  >
                    <Text
                      style={{
                        color: "#FFB300",
                        fontSize: 14,
                        fontFamily: "Poppins_700Bold",
                      }}
                    >
                      Clique aqui
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Linha do nome */}
              <View
                style={{
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: 20,
                }}
              >
                <TextInput
                  placeholder="Nome"
                  placeholderTextColor={"#606060"}
                  onChangeText={(text) => setName(text)}
                  value={name}
                  style={{
                    backgroundColor: "#F3F3F3",
                    color: "#000",
                    fontSize: 20,
                    width: "100%",
                    height: 47,
                    borderRadius: 10,
                    textAlign: "left",
                    paddingLeft: 20,
                  }}
                />
              </View>

              {/* Linha do dropdown tipo de abelha */}
              <DropDownPicker
                open={open}
                value={value}
                items={items}
                setOpen={setOpen}
                setValue={setValue}
                setItems={setItems}
                style={{
                  backgroundColor: "#F3F3F3",
                  marginTop: 20,
                  borderWidth: 0,
                  paddingLeft: 20,
                }}
                textStyle={{ fontSize: 20 }}
                placeholderStyle={{
                  color: "#606060",
                }}
                placeholder="Tipo de abelha"
              />

              {/* Linha de escolher imagem */}
              <View
                style={{ width: "100%", alignItems: "center", marginTop: 20 }}
              >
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

              {/* Botão de concluir */}
              <TouchableOpacity
                style={[styles.addButton, defaultStyles.shadow]}
                onPress={addHive}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="white" size={"large"} />
                ) : (
                  <Text style={styles.addButtonText}>Salvar</Text>
                )}
              </TouchableOpacity>
            </View>
            <View style={{ height: 20 }}></View>
            <ModalFindID isVisible={isModalVisible} onClose={toggleModal} />
            <ImagePickerModal
              isVisible={isModalChoicesVisible}
              onClose={toggleModalChoices}
              onGalleryPress={pickImage}
              onCameraPress={openCamera}
            />
            <View
              style={[
                {
                  flex: 1,
                  flexDirection: "column",
                  backgroundColor: "#FFF",
                  width: "95%",
                  alignSelf: "center",
                  borderRadius: 20,
                  padding: 20,
                },
              ]}
            >
              <Text style={{ fontFamily: "Poppins_700Bold", fontSize: 18 }}>
                Quer ser um prestador de serviços?
              </Text>
              <TouchableOpacity
                style={[styles.addButton, defaultStyles.shadow]}
                onPress={() => {
                  router.push("addMyServices" as any);
                }}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="white" size={"large"} />
                ) : (
                  <Text style={styles.addButtonText}>Divulgar meu serviço</Text>
                )}
              </TouchableOpacity>
            </View>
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
  headerSkeleton: {
    width: "80%",
    height: 40,
    borderRadius: 10,
    marginBottom: 20,
  },
  idContainerSkeleton: {
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
  textInputSkeleton: {
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
  dropdownSkeleton: {
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
  imageSkeleton: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonSkeleton: {
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginBottom: 20,
  },
  mainContainer: {
    marginTop: 15,
    backgroundColor: "#FFF",
    width: "95%",
    alignSelf: "center",
    borderRadius: 20,
    padding: 20,
  },
  helpContainer: { width: "50%" },
  idContainer: { flexDirection: "row", justifyContent: "space-between" },
  avatarImage: { width: 100, height: 100, borderRadius: 50 },
  textDescription: { fontSize: 16, color: "gray", flexWrap: "wrap" },
  firstBanner: {
    marginTop: 50,
    borderWidth: 0.5,
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: "95%",
    height: 47,
  },
  secondBanner: {
    marginTop: 25,
    borderWidth: 0.5,
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: "95%",
    height: 47,
  },
  bannerText: {
    fontSize: 20,
    textAlign: "center",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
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
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFB300",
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
});
export default Page;
