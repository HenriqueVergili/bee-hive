import { useAssets } from "expo-asset";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { defaultStyles } from "@/constants/Styles";

const Page = () => {
  const [assets] = useAssets([require("@/assets/logos/default.png")]);
  const [email, setEmail] = React.useState("");

  return (
    <SafeAreaView style={styles.container}>
      {assets && (
        <Image
          source={{
            uri: assets[0].uri,
          }}
          style={styles.logo}
        />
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

        <TextInput
          style={{
            height: 47,
            width: "100%",
            borderRadius: 10,
            marginBottom: 2,
            backgroundColor: "#F3F3F3",
            paddingLeft: 15,
            fontFamily: "Poppins_400Regular",
            fontSize: 16,
            textAlignVertical: "center",
          }}
          placeholderTextColor={"#CDCDCD"}
          placeholder="Senha"
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="always"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Text
          style={{
            color: "#FFB300",
            alignSelf: "flex-end",
            fontFamily: "Poppins_500Medium",
          }}
        >
          Esqueci minha senha
        </Text>

        <Link
          href="/monitoringLanding"
          style={[defaultStyles.button, defaultStyles.shadow, { width: "90%" }]}
          asChild
        >
          <TouchableOpacity>
            <Text style={styles.buttonText}>Entrar</Text>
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
          Não tem uma conta?{" "}
          <Link
            href="/signup"
            style={{
              color: "#FFB300",
              alignSelf: "flex-end",
              fontFamily: "Poppins_600SemiBold",
            }}
          >
            Cadastre-se
          </Link>
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
  logo: {
    width: "90%",
    height: "40%",
    marginTop: 20,
    alignSelf: "center",
  },
  signupContainer: {
    backgroundColor: "#FFF",
    paddingStart: "5%",
    paddingEnd: "5%",
    width: "85%",
    alignSelf: "center",
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 20,
    paddingBottom: 10,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    marginTop: 10,
    fontFamily: "Poppins_900Black",
  },
});

export default Page;
