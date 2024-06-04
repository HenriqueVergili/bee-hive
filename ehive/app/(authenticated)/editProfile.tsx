import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
} from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "../context/UserContext";
import { defaultStyles } from "@/constants/Styles";
import * as ImagePicker from "expo-image-picker";
import HeaderBanner from "@/components/HeaderBanner";
import { updateUserProfile } from "@/services/apiService";
import { useAssets } from "expo-asset";
import { useNavigation } from "expo-router";

const EditProfile = () => {
  const navigation = useNavigation();
  const { user, updateUser } = useUser();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    imageUrl: "",
  });
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (user) {
      const { name, description, imageUrl } = user;
      setFormData({
        name: name || "",
        description: description || "",
        imageUrl: imageUrl || "",
      });
    }
  }, [user]);

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      updateUser({ ...user, ...formData });
      const updatedImageUrl =
        formData.imageUrl && !formData.imageUrl.startsWith("https://")
          ? formData.imageUrl
          : "";

      console.log("avatarrr2222", updatedImageUrl);

      const updatedData = {
        ...formData,
        imageUrl: updatedImageUrl,
      };

      await updateUserProfile(
        user!.email,
        updatedData.name,
        updatedData.description,
        updatedData.imageUrl
      );

      navigation.goBack();
    } catch (error) {
      Alert.alert("Erro", "Erro ao atualizar perfil" + error);
    } finally {
      setLoading(false);
    }
  };
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.75,
    });

    if (!result.canceled) {
      handleChange("imageUrl", result.assets[0].uri);
    }
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleScroll = (event: {
    nativeEvent: { contentOffset: { y: any } };
  }) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsScrolled(offsetY > 15);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
        <SafeAreaView style={styles.container}>
          <HeaderBanner title="Editar Perfil" removeBorderRadius={isScrolled} />
          <ScrollView
            contentContainerStyle={styles.scrollViewContent}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            <View
              style={[
                styles.mainContainer,
                isScrolled && styles.noTopBorderRadius,
              ]}
            >
              <TouchableOpacity
                onPress={pickImage}
                style={styles.avatarContainer}
              >
                {formData.imageUrl ? (
                  <Image
                    source={{ uri: formData.imageUrl }}
                    style={styles.avatar}
                  />
                ) : user?.imageUrl ? (
                  <Image
                    source={{ uri: user?.imageUrl }}
                    style={styles.avatar}
                  />
                ) : (
                  assets && (
                    <Image
                      source={{ uri: assets[0].uri }}
                      style={styles.avatar}
                    />
                  )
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
          </ScrollView>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
    marginBottom: -35,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: "flex-start",
  },
  mainContainer: {
    marginTop: 15,
    backgroundColor: "#FFF",
    width: "95%",
    alignSelf: "center",
    borderRadius: 20,
    padding: 20,
  },
  noTopBorderRadius: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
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
});

export default EditProfile;
