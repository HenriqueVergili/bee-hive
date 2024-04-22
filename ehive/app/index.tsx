import { useAssets } from "expo-asset";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as SplashScreen from "expo-splash-screen";
import {
  useFonts,
  Poppins_100Thin,
  Poppins_100Thin_Italic,
  Poppins_200ExtraLight,
  Poppins_200ExtraLight_Italic,
  Poppins_300Light,
  Poppins_300Light_Italic,
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_500Medium_Italic,
  Poppins_600SemiBold,
  Poppins_600SemiBold_Italic,
  Poppins_700Bold,
  Poppins_700Bold_Italic,
  Poppins_800ExtraBold,
  Poppins_800ExtraBold_Italic,
  Poppins_900Black,
  Poppins_900Black_Italic,
} from "@expo-google-fonts/poppins";
import { useEffect } from "react";
import { Link } from "expo-router";

const Page = () => {
  const [assets] = useAssets([require("@/assets/landing/monitoring.png")]);
  let [fontsLoaded] = useFonts({
    Poppins_100Thin,
    Poppins_100Thin_Italic,
    Poppins_200ExtraLight,
    Poppins_200ExtraLight_Italic,
    Poppins_300Light,
    Poppins_300Light_Italic,
    Poppins_400Regular,
    Poppins_400Regular_Italic,
    Poppins_500Medium,
    Poppins_500Medium_Italic,
    Poppins_600SemiBold,
    Poppins_600SemiBold_Italic,
    Poppins_700Bold,
    Poppins_700Bold_Italic,
    Poppins_800ExtraBold,
    Poppins_800ExtraBold_Italic,
    Poppins_900Black,
    Poppins_900Black_Italic,
  });

  useEffect(() => {
    const prepare = async () => {
      try {
        await SplashScreen.preventAutoHideAsync(); // Impede a tela de splash de ser ocultada automaticamente
      } catch (e) {
        console.warn(e);
      }
    };

    prepare();
  }, []);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync(); // Oculta a tela de splash quando as fontes são carregadas
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // Mantenha a tela de splash até que as fontes estejam carregadas
  }

  return (
    <View style={styles.container}>
      <View style={[styles.titleBanner, styles.shadow]}>
        <Text style={styles.title}>Monitoramento</Text>
      </View>

      {assets && (
        <Image
          source={{
            uri: assets[0].uri,
          }}
          style={{ width: "70%", height: "30%", marginTop: 20 }}
        />
      )}

      <View style={[styles.infoContainer, styles.shadow]}>
        <Text style={styles.subTitle}>+Qualidade +Produção</Text>
        <Text style={styles.description}>
          Nossa interface intuitiva permite que você visualize rapidamente as
          condições essenciais de cada colmeia. Com dados visuais claros e
          atualizados, você tem o controle necessário para garantir o bem-estar
          das abelhas e a produtividade do seu apiário.
        </Text>

        <Link
          href="/landing/notification"
          style={[styles.button, styles.shadow]}
          asChild
        >
          <TouchableOpacity>
            <Text style={styles.buttonText}>Próximo</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
    alignItems: "center",
    justifyContent: "space-evenly",
  },
  infoContainer: {
    backgroundColor: "#FFF",
    paddingStart: "5%",
    paddingEnd: "5%",
    width: "85%",
    borderRadius: 20,
    marginTop: 20,
    paddingBottom: 20,
  },
  titleBanner: {
    backgroundColor: "#FFF",
    width: "85%",
    height: 53,
    borderRadius: 15,
  },
  title: {
    color: "black",
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    marginTop: 10,
    fontSize: 20,
  },
  subTitle: {
    color: "black",
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    marginTop: 10,
    fontSize: 20,
  },
  description: {
    color: "#AAAAAA",
    textAlign: "justify",
    marginTop: 10,
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
  },
  button: {
    backgroundColor: "#FFB300",
    borderRadius: 15,
    width: "80%",
    height: 50,
    marginTop: 20,
    alignSelf: "center",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    marginTop: 10,
    fontFamily: "Poppins_900Black",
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
