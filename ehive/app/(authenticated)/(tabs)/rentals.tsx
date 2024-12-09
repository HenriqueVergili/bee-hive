import React, { useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { router } from "expo-router";
import { Skeleton } from "moti/skeleton";
import { StatusBar } from "expo-status-bar";
import { defaultStyles } from "@/constants/Styles";
import { useUser } from "@/app/context/UserContext";
import ModalNewRent from "@/components/ModalNewRent";
import { TouchableOpacity } from "react-native-gesture-handler";

interface HiveForRental {
  id: string;
  name: string;
  temperature?: number;
  humidity?: number;
  sound?: number;
  weight?: number;
  latitude?: number;
  longitude?: number;
  imageUrl?: string;
  details?: string;
  beeType?: string;
  price?: number;
  rentalDuration?: string;
  location?: string;
  renterEmail?: string;
  renterPhone?: string;
  expiresAfterMonthsMinimum: number;
  acceptedByLessee: boolean;
  type: "BEE_HIVE" | "SERVICE"; // Adicionado para diferenciar o tipo
}

const Page: React.FC = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [hives, setHives] = useState<HiveForRental[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedHive, setSelectedHive] = useState<HiveForRental | null>(null);

  const title = `Locação de Colmeias!`;

  const fetchHives = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-get-contracts"
      );
      if (!response.ok) {
        throw new Error(`Erro ao buscar contratos: ${response.status}`);
      }

      const data = await response.json();
      const mappedHives: HiveForRental[] = data.map((contract: any) => {
        const isHive = contract.type === "BEE_HIVE";

        return {
          id: contract.id,
          name: isHive
            ? contract.hive?.name ?? "Colmeia sem nome"
            : contract.title ?? "Serviço de Cuidador",
          imageUrl: isHive
            ? contract.hive?.imageUrl || null
            : contract.imageUrl || null,
          beeType: isHive ? contract.hive?.beeSpecies?.name : undefined,
          details: isHive ? contract.hive?.details ?? "" : "",
          price: contract.totalValueToPay,
          rentalDuration: contract.expiresAfterMonthsMinimum
            ? contract.expiresAfterMonthsMinimum + " meses"
            : "Não especificado",
          location: isHive
            ? contract.hive?.address
              ? `${contract.hive.address.city}, ${contract.hive.address.state}`
              : "Localização não informada"
            : "Localização não aplicável",
          latitude: isHive ? contract.hive?.address?.latitude : undefined,
          longitude: isHive ? contract.hive?.address?.longitude : undefined,
          renterEmail: contract.lessorEmail,
          renterPhone: contract.lessorPhone,
          expiresAfterMonthsMinimum: contract.expiresAfterMonthsMinimum || 1,
          acceptedByLessee: contract.acceptedByLessee || false,
          type: contract.type, // BEE_HIVE ou SERVICE
        };
      });

      setHives(mappedHives);
    } catch (error: any) {
      console.error(error);
      setHives([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHives();
  }, []);

  function onRefresh() {
    setRefreshing(true);
    fetchHives().finally(() => setRefreshing(false));
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <MainHeader title={"E-Hive"} />
        <ScrollView
          contentInsetAdjustmentBehavior="always"
          style={{ width: "85%", alignSelf: "center" }}
        >
          <View style={{ height: 20 }} />
          <Skeleton width={"100%"} height={380} colorMode="light" />
          <View style={{ height: 20 }} />
          <Skeleton width={"100%"} height={380} colorMode="light" />
          <View style={{ height: 20 }} />
          <Skeleton width={"100%"} height={380} colorMode="light" />
          <View style={{ height: 55 }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (hives.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <MainHeader title={title} />
        <ScrollView
          contentInsetAdjustmentBehavior="always"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={"black"}
              colors={["black"]}
            />
          }
          style={{ width: "85%", alignSelf: "center" }}
        >
          <View style={{ height: 20 }} />
          <View
            style={{
              width: "100%",
              height: 280,
              alignSelf: "center",
              backgroundColor: "#fff",
              borderRadius: 20,
              padding: 20,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 20,
                fontFamily: "Poppins_700Bold",
              }}
            >
              Não há anúncios disponíveis no momento.
            </Text>
            <Text
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 16,
                fontFamily: "Poppins_400Regular",
              }}
            >
              Puxe para baixo para atualizar ou volte mais tarde.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const openModal = (hive: HiveForRental) => {
    setSelectedHive(hive);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedHive(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentInsetAdjustmentBehavior="always"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={"black"}
            colors={["black"]}
          />
        }
      >
        <MainHeader title={title} />
        <View style={styles.hiveList}>
          {hives.map((hive) => {
            const isHive = hive.type === "BEE_HIVE";

            return (
              <View key={hive.id} style={styles.card}>
                {hive.imageUrl ? (
                  <Image
                    source={{ uri: hive.imageUrl }}
                    style={styles.cardImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View
                    style={[
                      styles.cardImage,
                      {
                        backgroundColor: "#ccc",
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: "#333",
                        fontFamily: "Poppins_400Regular",
                      }}
                    >
                      Sem imagem
                    </Text>
                  </View>
                )}
                <Text style={styles.cardTitle}>
                  {isHive
                    ? hive.beeType || "Espécie não informada"
                    : hive.name || "Serviço de Cuidador"}
                </Text>
                <Text style={styles.priceText}>
                  R${hive.price}/{isHive ? "Colméia" : "Serviço"}
                </Text>

                {isHive ? (
                  <>
                    <Text style={styles.cardText}>
                      <Text style={{ fontWeight: "bold" }}>Tempo mínimo:</Text>{" "}
                      {hive.rentalDuration}
                    </Text>
                    <Text
                      style={styles.cardText}
                      onPress={() => {
                        if (hive.latitude && hive.longitude) {
                          router.push({
                            pathname: "/(authenticated)/mapLocation",
                            params: {
                              latitude: hive.latitude.toString(),
                              longitude: hive.longitude.toString(),
                            },
                          });
                        } else {
                          alert("Localização não disponível.");
                        }
                      }}
                    >
                      <Text style={{ fontWeight: "bold" }}>Localização:</Text>{" "}
                      {hive.location}
                    </Text>
                  </>
                ) : (
                  <Text style={styles.cardText}>
                    Este é um anúncio de serviço de cuidador de colmeias. Entre
                    em contato para detalhes.
                  </Text>
                )}

                <Text style={styles.cardText}>
                  <Text style={{ fontWeight: "bold" }}>Contatos:</Text>
                  {"\n"}
                  {hive.renterEmail || "Email não disponível"} {"\n"}
                  {hive.renterPhone || "Telefone não disponível"}
                </Text>

                {/* Se o contrato já foi aceito pelo lessee, exibir mensagem, senão o botão Alugar */}
                {hive.acceptedByLessee ? (
                  <Text
                    style={[
                      styles.cardText,
                      { fontWeight: "bold", color: "blue", marginTop: 10 },
                    ]}
                  >
                    Aguardando aceite do locador...
                  </Text>
                ) : (
                  <TouchableOpacity
                    onPress={() => {
                      openModal(hive);
                    }}
                    style={[
                      defaultStyles.button,
                      { backgroundColor: "#FFB300", marginTop: 10 },
                    ]}
                  >
                    <Text
                      style={[
                        styles.cardText,
                        {
                          fontWeight: "bold",
                          color: "#fff",
                          textAlign: "center",
                        },
                      ]}
                    >
                      {isHive ? "Alugar" : "Contratar Serviço"}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
        <View style={{ height: 55 }} />
      </ScrollView>

      <StatusBar
        style="dark"
        backgroundColor={"transparent"}
        translucent={true}
        animated={true}
        hideTransitionAnimation={"fade"}
        networkActivityIndicatorVisible={false}
      />

      {selectedHive && (
        <ModalNewRent
          isVisible={isModalVisible}
          onClose={closeModal}
          email={user?.email ?? ""}
          hiveId={selectedHive.id}
          totalValueToPay={selectedHive.price ?? 0}
          expiresAfterMonthsMinimum={selectedHive.expiresAfterMonthsMinimum}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
    marginBottom: -35,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    justifyContent: "center",
    fontSize: 20,
    fontFamily: "Poppins_900Black",
  },
  hiveList: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    // Sombra para iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    // Elevação para Android
    elevation: 3,
  },
  cardImage: {
    width: 372,
    height: 150,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    marginBottom: 10,
    marginTop: -20,
    marginLeft: -20,
  },
  cardTitle: {
    fontSize: 20,
    fontFamily: "Poppins_700Bold",
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
  },
  priceText: {
    fontSize: 18,
    fontFamily: "Poppins_400Regular",
    marginBottom: 5,
    fontWeight: "bold",
  },
});

export default Page;
