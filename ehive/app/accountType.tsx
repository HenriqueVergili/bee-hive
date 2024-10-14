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
  Alert,
  ActivityIndicator,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { defaultStyles } from "@/constants/Styles";
import PasswordInput from "@/components/PasswordInput";
import { useAuth } from "./context/AuthContext";
import { useUser } from "./context/UserContext";
import { StatusBar } from "expo-status-bar";

const Page = () => {
  const { onLogin } = useAuth();
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { setUser } = useUser();
  const [loading, setLoading] = React.useState(false);

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleLogin = async () => {
    console.log("Email:", email);
    console.log("Password:", password);

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Login", "Digite um email válido");
      return;
    }

    if (!email || !password) {
      Alert.alert("Login", "Preencha todos os campos antes de continuar");
      return;
    }

    if (onLogin) {
      setLoading(true);
      Keyboard.dismiss();
      const response = await onLogin(email, password);
      setLoading(false);
      if (response.error === true) {
        Alert.alert("Erro ao logar", response.msg);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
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
                marginTop: 25,
                marginBottom: 20,
              }}
            >
              Entre na sua conta
            </Text>
            <Link
                href="/signup"
                style={[styles.button, styles.shadow,{ marginBottom: 20 }]}
                asChild
                >
                <TouchableOpacity>
                    <Text style={styles.buttonText}>Locatário</Text>
                </TouchableOpacity>
            </Link>

            <Link
                href="/signup"
                style={[styles.button, styles.shadow,{ marginBottom: 20 }]}
                asChild
                >
                <TouchableOpacity>
                    <Text style={styles.buttonText}>Proprietário</Text>
                </TouchableOpacity>
            </Link>

            <Text
              style={{
                color: "#000",
                fontFamily: "Poppins_400Regular",
                marginTop: 20,
                fontSize: 16,
              }}
            >
              Está em duvida?{" "}
              <Link
                href="/"
                style={{
                  color: "#FFB300",
                  alignSelf: "flex-end",
                  fontFamily: "Poppins_600SemiBold",
                }}
                disabled={loading}
              >
                Clique Aqui
              </Link>
            </Text>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
      <StatusBar
        style="dark"
        backgroundColor={"transparent"}
        translucent={true}
        animated={true}
        hideTransitionAnimation={"fade"}
        networkActivityIndicatorVisible={false}
      />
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
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    justifyContent: "center",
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
  button: {
    backgroundColor: "#FFB300",
    borderRadius: 15,
    width: "90%",
    height: 50,
    marginTop: 20,
    alignSelf: "center",
    justifyContent: "center",
  },
  shadow: {
    // Configuração de sombra para iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    // Configuração de elevação para Android
    elevation: 5,
  },
});

export default Page;
