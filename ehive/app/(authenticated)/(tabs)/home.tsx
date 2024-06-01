import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import MainHeader from "@/components/MainHeader";
import { router, useNavigation } from "expo-router";
import Push from "@/components/Push";
import ModalHiveInfo from "@/components/ModalHiveInfo";
import { Hive } from "@/types/Hive";
import { useUser } from "@/app/context/UserContext";
import HiveInfoBanner from "@/components/HiveInfoBanner";
import { getHivesByUserEmail } from "@/services/apiService";
import { set } from "date-fns";
import { Skeleton } from "moti/skeleton";
import { StatusBar } from "expo-status-bar";

const Page: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  const navigation = useNavigation() as any;
  const [infoModal, setInfoModal] = useState(false);
  const [selectedHive, setSelectedHive] = useState<Hive | null>(null);
  const [hives, setHives] = useState<Hive[]>([]);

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
    const getHives = async () => {
      if (!user) return;
      await getHivesByUserEmail(user?.email)
        .then((data) => {
          setHives(data);
        })
        .catch((error) => {
          console.error("Erro ao obter dados do apiário:", error);
        });
      setLoading(false);
    };

    getHives();
  }, [user]);

  const title = `Bem vindo, ${user?.name || "usuário"}!`;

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

  return (
    <View style={styles.container}>
      <ScrollView contentInsetAdjustmentBehavior="always">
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
});

export default Page;
