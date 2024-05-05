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
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link} from "expo-router";
import { defaultStyles } from "@/constants/Styles";
import { Ionicons } from "@expo/vector-icons";
import PasswordInput from "@/components/PasswordInput";

interface PasswordInputProps {
  onChangeText: (text: string) => void;
}

const Page = () => {
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  const [senha1, setSenha1] = React.useState("");
  const [senha2, setSenha2] = React.useState("");
  const [error, setError] = React.useState("");

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const handleLogin = () => {
    if (senha1 !== senha2) {
      setError("As senhas não correspondem");
      return;
    }
    
    // Continuar com o processo de login aqui
  };

  return (
    <SafeAreaView style={styles.container}>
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
              Escolhas sua senha
            </Text>
            <Text style={styles.description}>
              Agora está na hora de escolher sua senha! Certifique-se de ser uma senha segura para proteger sua conta
            </Text>     
            <View style={styles.password}> 
              <PasswordInput onChangeText={setSenha1}/> 
            </View>       

            <View style={styles.password}> 
              <PasswordInput onChangeText={setSenha2}/> 
            </View>  

            {error !== "" && <Text style={{ color: "red" }}>{error}</Text>}
            <Link
              href="/login" // Substitua pelo href da sua tela de login
              style={[defaultStyles.button, defaultStyles.shadow]}
              asChild
            >
              <TouchableOpacity onPress={handleLogin}>
                <Text style={styles.buttonText}>Criar Conta</Text>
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
    marginBottom:10 ,
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    marginTop: 10,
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
  }
});

export default Page;
