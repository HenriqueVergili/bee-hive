import { useAssets } from "expo-asset";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Button,
  Alert,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router } from "expo-router";
import { defaultStyles } from "@/constants/Styles";
import HeaderBanner from "@/components/HeaderBanner";

const Page = () => {
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleLogin = () => {
    if (!name || !email) {
      Alert.alert("Oops", "Preencha todos os campos antes de continuar");
      return;
    }
    if (Keyboard.isVisible()) Keyboard.dismiss();

    router.push(
      `/signupsenha?email=${encodeURIComponent(
        email
      )}&name=${encodeURIComponent(name)}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBanner title="Criação de Conta" />
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {assets && (
            <View style={styles.logo}>
              <Image
                source={{
                  uri: assets[0].uri,
                }}
                style={{
                  width: "90%",
                  height: "90%",
                }}
                resizeMode="contain"
              />
            </View>
          )}

          <View style={styles.signupContainer}>
            <Text
              style={{
                fontSize: 24,
                fontFamily: "Poppins_800ExtraBold",
                marginTop: 20,
              }}
            >
              Vamos começar!
            </Text>
            <Text style={styles.description}>
              Digite seu nome e seu melhor endereço de e-mail, se precisar
              redefinir sua senha no futuro, ele será necessário
            </Text>

            <TextInput
              style={{
                height: 47,
                width: "100%",
                borderRadius: 10,
                marginBottom: 20,
                backgroundColor: "#F3F3F3",
                paddingLeft: 15,
                fontFamily: "Poppins_400Regular",
                fontSize: 16,
                textAlignVertical: "center",
              }}
              placeholderTextColor={"#CDCDCD"}
              placeholder="Nome"
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="always"
              keyboardType="email-address"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={{
                height: 47,
                width: "100%",
                borderRadius: 10,
                marginBottom: 5,
                backgroundColor: "#F3F3F3",
                paddingLeft: 15,
                fontFamily: "Poppins_400Regular",
                fontSize: 16,
                textAlignVertical: "center",
              }}
              placeholderTextColor={"#CDCDCD"}
              placeholder="Email"
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="always"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            <TouchableOpacity
              onPress={handleLogin}
              style={[defaultStyles.button, defaultStyles.shadow]}
            >
              <Text style={styles.buttonText}>Próximo</Text>
            </TouchableOpacity>

            <Text
              style={{
                color: "#000",
                fontFamily: "Poppins_400Regular",
                marginTop: 20,
                fontSize: 16,
              }}
            >
              Já tem uma conta?{" "}
              <Link
                href="/login"
                style={{
                  color: "#FFB300",
                  alignSelf: "flex-end",
                  fontFamily: "Poppins_600SemiBold",
                }}
              >
                Entrar
              </Link>
            </Text>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
  logo: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  signupContainer: {
    backgroundColor: "#FFF",
    paddingStart: "5%",
    paddingEnd: "5%",
    width: "85%",
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 20,
    paddingBottom: 15,
    marginBottom: 10,
  },
  description: {
    color: "#AAAAAA",
    textAlign: "justify",
    marginTop: 10,
    marginBottom: 10,
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    justifyContent: "center",
    fontSize: 20,
    fontFamily: "Poppins_900Black",
  },
  input: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    textAlignVertical: "center",
  },
  icon: {
    paddingRight: 15,
  },
});

export default Page;
