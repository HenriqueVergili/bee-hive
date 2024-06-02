import { useAssets } from "expo-asset";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ActivityIndicator,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router } from "expo-router";
import { defaultStyles } from "@/constants/Styles";
import PasswordInput from "@/components/PasswordInput";
import HeaderBanner from "@/components/HeaderBanner";
import { useRoute } from "@react-navigation/native";
import { useAuth } from "./context/AuthContext";

const Page = () => {
  const route = useRoute();
  const [loading, setLoading] = React.useState(false);
  const { email, name } = route.params as { email: string; name: string };
  const { onRegister } = useAuth();
  console.log("passou", email, name);
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  const [senha1, setSenha1] = React.useState("");
  const [senha2, setSenha2] = React.useState("");
  // const [error, setError] = React.useState("");

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleSignup = async () => {
    if (senha1 !== senha2) {
      Alert.alert("Criação de Conta", "As senhas não correspondem");
      return;
    }

    if (senha1.length < 6) {
      Alert.alert(
        "Criação de Conta",
        "A senha deve ter no mínimo 6 caracteres"
      );
      return;
    }

    if (Keyboard.isVisible()) Keyboard.dismiss();

    if (onRegister) {
      setLoading(true);
      const response = await onRegister(email, name, senha1);
      setLoading(false);
      if (response === 200) {
        router.push("/login");
      } else {
        Alert.alert("Erro", response);
        console.error("Erro ao criar conta", response);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBanner title="Criação de Conta" />
      <TouchableWithoutFeedback onPress={dismissKeyboard}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 1}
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
              Escolha sua senha
            </Text>
            <Text style={styles.description}>
              Agora está na hora de escolher sua senha! Certifique-se de ser uma
              senha segura para proteger sua conta
            </Text>
            <View style={styles.password}>
              <PasswordInput placeholder="Senha" onChangeText={setSenha1} />
            </View>

            <View style={styles.password}>
              <PasswordInput
                placeholder="Repita sua senha"
                onChangeText={setSenha2}
              />
            </View>

            {/* {error !== "" && <Text style={{ color: "red" }}>{error}</Text>} */}
            <TouchableOpacity
              onPress={handleSignup}
              style={[defaultStyles.button, defaultStyles.shadow]}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator
                  size="large"
                  color="white"
                  style={styles.buttonText}
                />
              ) : (
                <Text style={styles.buttonText}>Criar Conta</Text>
              )}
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
  password: {
    height: 47,
    width: "100%",
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: "#F3F3F3",
    paddingLeft: 15,
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    textAlignVertical: "center",
  },
});

export default Page;
