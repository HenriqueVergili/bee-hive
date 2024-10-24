import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Linking,
} from "react-native";
import { Image } from "expo-image";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { router, useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { defaultStyles } from "@/constants/Styles";
import { useUser } from "@/app/context/UserContext";
import { getHivesByUserEmail } from "@/services/apiService";
import { Skeleton } from "moti/skeleton";
import ModalApiaries from "@/components/ModalApiaries";
import ModalBees from "@/components/ModalBees";
import { Ionicons } from "@expo/vector-icons";

interface Bee {
  id: string;
  name: string;
  code: string;
  imageUrl: string;
  details: string;
  temperature: string;
  humidity: string;
  sound: string;
  weight: string;
  beeSpecies: string;
  baselineHumidity: string;
  baselineTemperature: string;
  baselineSound: string;
  baselineWeight: string;
}

const Page = () => {
  const { onLogout } = useAuth();
  const [isModalApiaries, setModalApiaries] = useState(false);
  const [isModalBees, setModalBees] = useState(false);
  const { user } = useUser();
  const [hives, setHives] = useState(null);
  const [bees, setBees] = useState<Bee[]>([]);
  const [hivesQuantity, setHivesQuantity] = useState(0);
  const [rentalQuantity, setRentalQuantity] = useState(0);
  const [beesQuantity, setBeesQuantity] = useState(0);
  const [loading, setLoading] = useState(true);

  const countUniqueBeeSpeciesTotal = (apiaries: any) => {
    const uniqueSpeciesSet = new Set();
    for (const apiary of apiaries) {
      uniqueSpeciesSet.add(apiary.beeSpecies);
    }
    return uniqueSpeciesSet.size;
  };

  const getHivesAndBeesCount = async () => {
    if (!user) return;
    try {
      const data = await getHivesByUserEmail(user.email);
      console.log(data);
      if (data.message?.includes("Verifique e tente novamente")) {
        setHivesQuantity(0);
        setRentalQuantity(0); // Defina o valor de colmeias locadas como 0
        return;
      }
      setHives(data);
      setBees(data);
      setHivesQuantity(data.length);
      
      // Calcula a quantidade de colmeias locadas
      const rentedHivesCount = data.filter((hive: any) => hive.isRented).length;
      setRentalQuantity(rentedHivesCount); // Atualiza o estado com a quantidade de colmeias locadas
  
      setBeesQuantity(countUniqueBeeSpeciesTotal(data));
    } catch (error) {
      console.error("Erro ao obter dados do colmeia:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!onLogout) return;
    await onLogout();
    router.replace("/login");
  };

  const logout = () => {
    Alert.alert("Logout", "Deseja realmente sair?", [
      { text: "Não" },
      { text: "Sim", onPress: handleLogout },
    ]);
  };

  useFocusEffect(
    React.useCallback(() => {
      getHivesAndBeesCount();
      console.log("HIVES", user);
    }, [user])
  );

  const toggleModalApiaries = () => {
    setModalApiaries(!isModalApiaries);
  };

  const toggleModalBees = () => {
    setModalBees(!isModalBees);
  };

  const whatsappHelp = () => {
    Linking.openURL("whatsapp://app");
  };
  return (
    <SafeAreaView style={styles.container}>
      <MainHeader title="Perfil do Usuário" />
      <View style={styles.mainContainer}>
        <View style={styles.userInfoContainer}>
          <View style={{ width: "50%" }}>
            {loading ? (
              <Skeleton height={30} width={"80%"} colorMode="light" />
            ) : (
              <Text style={{ fontSize: 20 }}>{user?.name}</Text>
            )}
            {loading ? (
              <View style={{ marginTop: 10 }}>
                <Skeleton height={20} width={"90%"} colorMode="light" />
              </View>
            ) : user?.description === null || user?.description === "" ? (
              <Text style={styles.textDescription}>
                Ainda não adicionou uma descrição
              </Text>
            ) : (
              <Text style={styles.textDescription}>{user?.description}</Text>
            )}
          </View>
          <View style={styles.imageContainer}>
            {loading ? (
              <Skeleton
                height={100}
                width={100}
                colorMode="light"
                radius="round"
              />
            ) : user?.imageUrl === "" ||
              user?.imageUrl === undefined ||
              user?.imageUrl === null ? (
              <Image
                source={require("@/assets/logos/default.png")}
                style={[
                  styles.avatarImage,
                  {
                    borderRadius: 50,
                    borderWidth: 1,
                    tintColor: "#777",
                    borderColor: "#777",
                  },
                ]}
              />
            ) : (
              <Image
                source={{ uri: user?.imageUrl }}
                style={styles.avatarImage}
                placeholder={{
                  uri: require("@/assets/logos/default.png"),
                }}
              />
            )}
          </View>
        </View>
        {loading ? (
          <>
            <View style={[styles.firstBanner, { borderWidth: 0 }]}>
              <Skeleton colorMode="light" width={"100%"} height={47} />
            </View>
            <View style={[styles.secondBanner, { borderWidth: 0 }]}>
              <Skeleton colorMode="light" width={"100%"} height={47} />
            </View>
          </>
        ) : hivesQuantity === 0 ? (
          <>
            <View style={[styles.firstBanner]}>
              <Text style={styles.bannerText}>Não há colmeias registradas</Text>
            </View>
            <View style={[styles.secondBanner]}>
              <Text style={styles.bannerText}>Não há colmeias locadas</Text>
            </View>
            <View style={[styles.secondBanner]}>
              <Text style={styles.bannerText}>Não há espécies de abelhas</Text>
            </View>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.firstBanner]}
              onPress={toggleModalApiaries}
            >
              <Text style={styles.bannerText}>
                {hivesQuantity} Colmeias registradas
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.secondBanner]}
              onPress={toggleModalBees}
            >
              {beesQuantity > 1 ? (
                <Text style={styles.bannerText}>
                  {beesQuantity} Espécies de abelhas
                </Text>
              ) : beesQuantity === 1 ? (
                <Text style={styles.bannerText}>
                  {beesQuantity} Espécie de abelha
                </Text>
              ) : (
                <Text style={styles.bannerText}>
                  Não há espécies de abelhas
                </Text>
              )}
            </TouchableOpacity>
            <View style={[styles.secondBanner]}>
              <Text style={styles.bannerText}>
                {rentalQuantity > 0
                  ? `${rentalQuantity} Colmeia${
                      rentalQuantity > 1 ? "s" : ""
                    } locada${rentalQuantity > 1 ? "s" : ""}`
                  : "Não há colmeias locadas"}
              </Text>
            </View>
          </>
        )}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, defaultStyles.shadow]}
            onPress={() => router.push("../editProfile")}
            disabled={loading}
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
      <TouchableOpacity
        style={[
          styles.buttonSupport,
          defaultStyles.shadow,
          { backgroundColor: "green", width: "35%" },
        ]}
        onPress={() => whatsappHelp()}
        disabled={loading}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons
            name="chatbox-ellipses"
            size={20}
            color="white"
            style={{ marginRight: 5 }}
          />
          <Text style={[styles.buttonText, { marginTop: 0 }]}>Suporte</Text>
        </View>
      </TouchableOpacity>

      {hives && (
        <>
          <ModalApiaries
            isVisible={isModalApiaries}
            hives={hives}
            onClose={toggleModalApiaries}
          />
          <ModalBees
            isVisible={isModalBees}
            onClose={toggleModalBees}
            bees={bees}
            beesQuantity={beesQuantity}
          />
        </>
      )}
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
  buttonSupport: {
    backgroundColor: "#FFB300",
    borderRadius: 10,
    height: 40,
    position: "absolute",
    bottom: 10,
    right: 10,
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
