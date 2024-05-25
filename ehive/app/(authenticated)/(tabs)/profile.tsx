import {
  View,
  Text,
  Button,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { router, useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { defaultStyles } from "@/constants/Styles";
import { useUser } from "@/app/context/UserContext";
import { getHiveByUserEmail } from "@/services/apiService";

const Page = () => {
  const data = {
    user: {
      name: "Joel Ribeiro",
      description: "Sou um Apicultor amador com colmeias no jardim.",
      avatar: "https://i.pravatar.cc/100",
    },
  };
  const { onLogout } = useAuth();
  const { user } = useUser();
  const [hives, setHives] = useState(3);
  const [bees, setBees] = useState(2);

  const countUniqueBeeSpeciesTotal = (apiaries: any[]) => {
    const uniqueSpeciesSet: Set<string> = new Set();

    for (const apiary of apiaries) {
      uniqueSpeciesSet.add(apiary.beeSpeciesId);
    }

    return uniqueSpeciesSet.size;
  };

  const getHivesAndBeesCount = async () => {
    if (!user) return;
    await getHiveByUserEmail(user.email)
      .then((data) => {
        setHives(data.length);
        setBees(countUniqueBeeSpeciesTotal(data));
      })
      .catch((error) => {
        console.error("Erro ao obter dados do apiário:", error);
        // Trate o erro aqui
      });
  };

  const handleLogout = async () => {
    if (!onLogout) return;
    await onLogout();
    router.replace("/login");
  };

  const logout = async () => {
    Alert.alert("Logout", "Deseja realmente sair?", [
      { text: "Não" },
      { text: "Sim", onPress: handleLogout },
    ]);
  };

  useEffect(() => {
    getHivesAndBeesCount();
  }, [user]);

  return (
    <SafeAreaView style={styles.container}>
      <MainHeader title="Perfil do Usuário" />
      <View style={styles.mainContainer}>
        <View style={styles.userInfoContainer}>
          <View
            style={{
              width: "50%",
            }}
          >
            <Text style={{ fontSize: 20 }}>{user?.name}</Text>
            <Text style={styles.textDescription}>{user?.description}</Text>
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: user?.avatar }}
              style={styles.avatarImage}
              resizeMethod="resize"
              resizeMode="contain"
            />
          </View>
        </View>

        {hives !== 0 ? (
          <>
            <View style={[styles.firstBanner]}>
              <Text style={styles.bannerText}>Não há apiários registrados</Text>
            </View>

            <View style={[styles.secondBanner]}>
              <Text style={styles.bannerText}>Não há espécies de abelhas</Text>
            </View>
          </>
        ) : (
          <>
            <View style={[styles.firstBanner]}>
              <Text style={styles.bannerText}>
                {hives} Apiários registrados
              </Text>
            </View>

            <View style={[styles.secondBanner]}>
              {bees > 1 ? (
                <Text style={styles.bannerText}>
                  {bees} Espécies de abelhas
                </Text>
              ) : (
                <Text style={styles.bannerText}>{bees} Espécie de abelha</Text>
              )}
            </View>
          </>
        )}

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, defaultStyles.shadow]}
            onPress={() => router.push("../editProfile")}
          >
            <Text style={styles.buttonText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              defaultStyles.shadow,
              { backgroundColor: "#C30a0a" },
            ]}
            onPress={logout}
          >
            <Text style={styles.buttonText}>Sair</Text>
          </TouchableOpacity>
        </View>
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
  imageContainer: { width: "50%", alignItems: "center" },
  userInfoContainer: { flexDirection: "row", justifyContent: "space-between" },
  avatarImage: { width: 100, height: 100, borderRadius: 50 },
  textDescription: { fontSize: 16, color: "gray", flexWrap: "wrap" },
  firstBanner: {
    marginTop: 50,
    borderWidth: 0.5,
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: "95%",
    height: 47,
  },
  secondBanner: {
    marginTop: 25,
    borderWidth: 0.5,
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: "95%",
    height: 47,
  },
  bannerText: {
    fontSize: 20,
    textAlign: "center",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#FFB300",
    borderRadius: 10,
    width: "25%",
    height: 40,
    marginTop: 20,
    alignSelf: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    marginTop: 5,
    fontFamily: "Poppins_900Black",
  },
});
export default Page;
