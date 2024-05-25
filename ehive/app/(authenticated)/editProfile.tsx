import { useAssets } from "expo-asset";
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "../context/UserContext";
import { defaultStyles } from "@/constants/Styles";
import * as ImagePicker from "expo-image-picker";
import HeaderBanner from "@/components/HeaderBanner";

const EditProfile = () => {
  const { user, updateUser } = useUser();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    avatar: "",
  });
  const [assets] = useAssets([require("@/assets/logos/default.png")]);

  useEffect(() => {
    console.log("User", user);
    if (user) {
      const { name, description, avatar } = user;
      setFormData({
        name: name || "",
        description: description || "",
        avatar: avatar || "",
      });
    }
  }, [user]);

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      updateUser(formData);
      // fazer requisição para o backend
      console.log(
        "[TODO] Enviando requisição para: Atualizando perfil",
        formData
      );
      Alert.alert("Sucesso", "Perfil atualizado com sucesso");
    } catch (error) {
      Alert.alert("Erro", "Erro ao atualizar perfil");
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      handleChange("avatar", result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBanner title="Editar Perfil" />
      <View style={styles.mainContainer}>
        <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
          {formData.avatar === "" && assets ? (
            <Image
              source={{
                uri: assets[0].uri,
              }}
              style={styles.avatar}
              resizeMethod="resize"
              resizeMode="contain"
            />
          ) : (
            <Image
              source={{ uri: formData.avatar }}
              style={styles.avatar}
              resizeMethod="resize"
              resizeMode="contain"
            />
          )}

          <Text style={styles.changeAvatarText}>Alterar Avatar</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={formData.name}
          onChangeText={(text) => handleChange("name", text)}
          placeholderTextColor={"#ccc"}
        />
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Descrição"
          value={formData.description}
          onChangeText={(text) => handleChange("description", text)}
          placeholderTextColor={"#ccc"}
          multiline
        />
        <TouchableOpacity
          style={[styles.button, defaultStyles.shadow]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" size="large" />
          ) : (
            <Text style={styles.buttonText}>Atualizar</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
  mainContainer: {
    marginTop: 15,
    backgroundColor: "#FFF",
    width: "95%",
    alignSelf: "center",
    borderRadius: 20,
    padding: 20,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  changeAvatarText: {
    color: "#FFB300",
    marginTop: 10,
  },
  input: {
    backgroundColor: "#F3F3F3",
    color: "#000",
    fontSize: 20,
    width: "100%",
    height: 47,
    borderRadius: 10,
    textAlign: "left",
    paddingLeft: 20,
    marginBottom: 20,
  },
  descriptionInput: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#FFB300",
    borderRadius: 10,
    width: "80%",
    height: 47,
    justifyContent: "center",
    alignSelf: "center",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    fontFamily: "Poppins_900Black",
  },
  skeletonContainer: {
    alignItems: "center",
    padding: 20,
  },
  skeletonAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  skeletonInput: {
    width: "100%",
    height: 47,
    borderRadius: 10,
    marginBottom: 20,
  },
  skeletonButton: {
    width: "100%",
    height: 47,
    borderRadius: 10,
  },
});

export default EditProfile;
