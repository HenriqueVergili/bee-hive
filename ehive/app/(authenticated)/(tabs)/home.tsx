import React, { useEffect, useState } from "react";
import {
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
} from "react-native";
import MainHeader from "@/components/MainHeader";
import { router, useNavigation } from "expo-router";
import Push from "@/components/Push";
import ModalHiveInfo from "@/components/ModalHiveInfo";
import { Hive } from "@/types/Hive";
import { useUser } from "@/app/context/UserContext";
import HiveInfoBanner from "@/components/HiveInfoBanner";
import { getHivesByUserEmail } from "@/services/apiService";
import { Skeleton } from "moti/skeleton";
import { StatusBar } from "expo-status-bar";
import { defaultStyles } from "@/constants/Styles";

const Page: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  const navigation = useNavigation() as any;
  const [infoModal, setInfoModal] = useState(false);
  const [selectedHive, setSelectedHive] = useState<Hive | null>(null);
  const [hives, setHives] = useState<Hive[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const POLL_INTERVAL = 5000; // Poll every 5 seconds

  const fetchHives = async () => {
    if (!user) return;
    try {
      const data = await getHivesByUserEmail(user.email);
      setHives(data);
    } catch (error) {
      console.error("Erro ao obter dados da colmeia:", error);
    }
  };

  const onRefresh = React.useCallback(() => {
    if (!user) return;
    setRefreshing(true);
    fetchHives().finally(() => setRefreshing(false));
  }, [user]);

  const toggleInfoModal = (hive: Hive) => {
    setSelectedHive(hive);
    setInfoModal(!infoModal);
  };

  const handleModalClose = (updatedHive: Hive) => {
    setInfoModal(false);
    setSelectedHive(null);

    const updatedHives = hives.map((h) =>
      h.id === updatedHive.id ? updatedHive : h
    );
    setHives(updatedHives);

    // TODO: mandar o request para o backend para update o details
    console.log(
      "[TODO] Patch para atualizar o campo details da hive no backend",
      updatedHives
    );
  };

  useEffect(() => {
    if (!user) return;

    const getHives = async () => {
      await fetchHives();
      setLoading(false);
    };

    getHives();

    const intervalId = setInterval(fetchHives, POLL_INTERVAL);
    return () => clearInterval(intervalId);
  }, [user]);

  const title = `Bem vindo, ${user?.name || "usuário"}!`;

  const handleDeleteHive = (hiveId: string) => {
    setHives((prevHives) => prevHives.filter((hive) => hive.id !== hiveId));
  };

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
    <View style={styles.container}>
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
      >
        <MainHeader title={title} />
        {hives.map((hive) => (
          <HiveInfoBanner
            key={hive.id}
            hive={hive}
            onDetailsPress={() => toggleInfoModal(hive)}
            onNavigateToTemp={() => {
              navigation.navigate("(authenticated)/tempMonitoring", {
                hive: hive.id,
                apiaryName: hive.name,
              });
            }}
            onNavigateToHumidity={() => {
              navigation.push("(authenticated)/humidityMonitoring", {
                hive: hive.id,
                apiaryName: hive.name,
              });
            }}
            onNavigateToSound={() => {
              navigation.navigate("(authenticated)/soundMonitoring", {
                hive: hive.id,
                apiaryName: hive.name,
              });
            }}
            onNavigateToWeight={() => {
              navigation.navigate("(authenticated)/weightMonitoring", {
                hive: hive.id,
                apiaryName: hive.name,
              });
            }}
            onDeletePress={() => {
              handleDeleteHive(hive.id);
            }}
          />
        ))}

        <View style={{ height: 55 }} />
      </ScrollView>
      <Push />
      {selectedHive && (
        <ModalHiveInfo
          isVisible={infoModal}
          hive={selectedHive}
          onClose={handleModalClose}
        />
      )}
      <StatusBar
        style="dark"
        backgroundColor={"transparent"}
        translucent={true}
        animated={true}
        hideTransitionAnimation={"fade"}
        networkActivityIndicatorVisible={false}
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
});

export default Page;
