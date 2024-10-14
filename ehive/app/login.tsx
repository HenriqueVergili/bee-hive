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
                marginTop: 20,
                marginBottom: 20,
              }}
            >
              Entre na sua conta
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
              placeholder="Email"
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="always"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            <PasswordInput placeholder="Senha" onChangeText={setPassword} />

            <Link
              href="/recoverPassword"
              style={{ alignSelf: "flex-end" }}
              disabled={loading}
            >
              <Text
                style={{
                  color: "#FFB300",
                  alignSelf: "flex-end",
                  fontFamily: "Poppins_500Medium",
                }}
              >
                Esqueci minha senha
              </Text>
            </Link>

            <TouchableOpacity
              style={[
                defaultStyles.button,
                defaultStyles.shadow,
                { width: "90%" },
              ]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" size={"large"} />
              ) : (
                <Text style={styles.buttonText}>Entrar</Text>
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
              Não tem uma conta?{" "}
              <Link
                href="/accountType"
                style={{
                  color: "#FFB300",
                  alignSelf: "flex-end",
                  fontFamily: "Poppins_600SemiBold",
                }}
                disabled={loading}
              >
                Cadastre-se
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
});

export default Page;
