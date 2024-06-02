import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Alert,
  Platform,
} from "react-native";
import { useRef, useEffect, useState } from "react";
import LoadingAnimation from "@/components/LoadingAnimation";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextInput } from "react-native-gesture-handler";
import { defaultStyles } from "@/constants/Styles";
import { router } from "expo-router";

const Page = () => {
  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);
  const [recoverEmail, setRecoverEmail] = useState("");
  const emailInputRef = useRef<TextInput>(null);

  const handleRecover = () => {
    console.log("Recuperar senha - enviar requisição para o backend");
    console.log("Email:", recoverEmail);

    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

    if (!emailRegex.test(recoverEmail)) {
      Alert.alert("Email inválido", "Por favor, insira um email válido");
      return;
    }

    setTimeout(() => {
      console.log("Email enviado");
      router.back();
    }, 2000);
  };
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={[styles.box, defaultStyles.shadow]}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 120 : 1}
      >
        <Text style={styles.title}>Precisamos do e-mail da sua conta</Text>
        <TextInput
          ref={emailInputRef}
          placeholder="Email"
          style={{
            borderWidth: 1,
            borderColor: "#FFB300",
            height: 40,
            borderRadius: 5,
            paddingLeft: 10,
            fontFamily: "Poppins_500Medium",
            fontSize: 16,
            marginTop: 10,
          }}
          value={recoverEmail}
          onChangeText={(text) => setRecoverEmail(text)}
        />
        <Text
          style={{
            fontFamily: "Poppins_400Regular",
            fontSize: 14,
            marginTop: 10,
            textAlign: "justify",
          }}
        >
          Enviaremos um e-mail com instruções para recuperar a sua senha, caso o
          e-mail esteja cadastrado.
        </Text>

        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity
            style={[
              defaultStyles.button,
              defaultStyles.shadow,
              { width: "90%" },
            ]}
            onPress={handleRecover}
          >
            <Text style={styles.buttonText}>Recuperar senha</Text>
          </TouchableOpacity>
          <LoadingAnimation width={50} height={50} />
        </View>
        <View style={{ height: 20 }} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
    paddingStart: "5%",
    paddingEnd: "5%",
  },
  box: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 20,
  },
  title: {
    fontFamily: "Poppins_700Bold",
    color: "black",
    fontSize: 18,
    justifyContent: "center",
    textAlign: "left",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    justifyContent: "center",
    fontSize: 20,
    fontFamily: "Poppins_900Black",
  },
});

export default Page;
