import React, { useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Image,
  Button,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { router } from "expo-router";
import { Skeleton } from "moti/skeleton";
import { StatusBar } from "expo-status-bar";
import { defaultStyles } from "@/constants/Styles";
import { HiveForRental } from "@/types/HiveForRental";

const Page: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [hives, setHives] = useState<HiveForRental[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const title = `Locação de Colmeias!`;

  // Mockado para simular dados de colmeias
  const mockedRentals: HiveForRental[] = [
    {
      id: "1",
      name: "Colmeia São Paulo",
      temperature: 25,
      humidity: 60,
      sound: 70,
      weight: 5000,
      latitude: -23.5505,
      longitude: -46.6333,
      imageUrl:
        "https://img.freepik.com/fotos-premium/apicultor-esta-trabalhando-com-abelhas-e-colmeias-no-conceito-de-apicultura-apiario_255667-33204.jpg",
      details: "Colmeia em excelente estado, ideal para produção de mel.",
      beeType: "Apis mellifera",
      price: 100,
      rentalDuration: "1 mês",
      location: "São Paulo",
      renterEmail: "usuario1@example.com",
      renterPhone: "15 99674-8132",
    },
    {
      id: "2",
      name: "Colmeia Rio de Janeiro",
      temperature: 28,
      humidity: 55,
      sound: 65,
      weight: 4800,
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1hv-a7jjjucb3Dbhq_NMXAHgT4N-atz7Z6A&s",
      details: "Colmeia com alta produtividade, perfeita para iniciantes.",
      beeType: "Melipona scutellaris",
      price: 80,
      rentalDuration: "2 semanas",
      location: "Rio de Janeiro",
      renterEmail: "usuario2@example.com",
      renterPhone: "24 98541-3722",
    },
    {
      id: "3",
      name: "Colmeia Belo Horizonte",
      temperature: 24,
      humidity: 58,
      sound: 72,
      weight: 5100,
      imageUrl:
        "https://img.freepik.com/fotos-premium/apicultor-cuidando-de-colmeias-no-apiario_506134-10169.jpg",
      details:
        "Colmeia robusta, com excelentes condições para produção contínua.",
      beeType: "Trigona spinipes",
      price: 50,
      rentalDuration: "3 meses",
      location: "Belo Horizonte",
      renterEmail: "usuario3@example.com",
      renterPhone: "31 99663-9991",
    },
    // Adicione mais locações mockadas conforme necessário
  ];

  useEffect(() => {
    // Simulate data fetching
    setTimeout(() => {
      setHives(mockedRentals);
      setLoading(false);
    }, 2000);
  }, []);

  function onRefresh() {
    setRefreshing(true);
    // Simulate refreshing data
    setTimeout(() => {
      setHives(mockedRentals); // In real case, fetch new data
      setRefreshing(false);
    }, 2000);
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <MainHeader title={"E-Hive"} />
        <ScrollView
          contentInsetAdjustmentBehavior="always"
          style={{
            width: "85%",
            alignSelf: "center",
          }}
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
          style={{
            width: "85%",
            alignSelf: "center",
          }}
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
              Você ainda não possui colmeias cadastradas.
            </Text>
            <Text
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 16,
                fontFamily: "Poppins_400Regular",
              }}
            >
              Clique no botão abaixo para adicionar uma nova colmeia.
            </Text>
            <View style={{ height: 20 }} />
            <TouchableOpacity
              style={[
                defaultStyles.button,
                defaultStyles.shadow,
                { width: "90%", alignSelf: "center" },
              ]}
              onPress={() => {
                router.push("/(authenticated)/(tabs)/addHive");
              }}
            >
              <Text style={styles.buttonText}>Adicionar colmeia</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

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
          {hives.map((hive) => (
            <HiveCard key={hive.id} hive={hive} />
          ))}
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
    </SafeAreaView>
  );
};

const HiveCard: React.FC<{ hive: HiveForRental }> = ({ hive }) => {
  return (
    <View style={styles.card}>
      {/* Adicionar imagem no topo do card */}
      <Image
        source={{ uri: hive.imageUrl }} // Usando a URL da imagem do objeto hive
        style={styles.cardImage} // Aplicar estilo para cobrir horizontalmente
      />
      <Text style={styles.cardTitle}>{hive.beeType}</Text>
      <Text style={styles.priceText}>R${hive.price}/Colméia</Text>
      <Text style={styles.cardText}>
        <Text style={{ fontWeight: "bold" }}>Tempo mínimo:</Text>{" "}
        {hive.rentalDuration}
      </Text>
      <Text
        style={styles.cardText}
        onPress={() => {
          router.push({
            pathname: "/(authenticated)/mapLocation",
            params: {
              latitude: hive.latitude?.toString(),
              longitude: hive.longitude?.toString(),
            },
          });
        }}
      >
        <Text style={{ fontWeight: "bold" }}>Localização:</Text> {hive.location}
      </Text>
      <Text style={styles.cardText}>
        <Text style={{ fontWeight: "bold" }}>Contatos:</Text>
        {"\n"}
        {hive.renterEmail} {"\n"}
        {hive.renterPhone}
      </Text>
      {/* Add any other info or buttons as needed */}
      <Button
        title="Alugar"
        onPress={() => {
          console.log(
            "Alugar colmeia, abrir o modal para selecionar por quanto tempo deseja",
            hive.id
          );
        }}
      />
    </View>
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
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    // Elevation for Android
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
    marginBottom: 5,
  },
  priceText: {
    fontSize: 18,
    fontFamily: "Poppins_400Regular",
    marginBottom: 5,
    fontWeight: "bold",
  },
});

export default Page;
