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

const hivess: Hive[] = [
  {
    id: 1,
    name: "Apiário Sorocaba",
    temperature: 28,
    humidity: 40,
    sound: 55,
    weight: 8,
    imageUrl: "https://picsum.photos/1000/700",
    details: "Detalhes da colmeia 1...",
  },
  {
    id: 2,
    name: "Apiário São Paulo",
    temperature: 30,
    humidity: 35,
    sound: 60,
    weight: 10,
    imageUrl: "https://picsum.photos/1000/700",
    details: "Detalhes da colmeia 2...",
  },
  // Adicione mais colmeias conforme necessário
];

const Page: React.FC = () => {
  const { user } = useUser();
  const navigation = useNavigation() as any;
  const [infoModal, setInfoModal] = useState(false);
  const [selectedHive, setSelectedHive] = useState<Hive | null>(null);
  const [hives, setHives] = useState<Hive[]>(hivess);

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
    };

    getHives();
  }, [user]);

  const title = `Bem vindo, ${user?.name || "usuário"}!`;

  return (
    <SafeAreaView style={styles.container}>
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
    </SafeAreaView>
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
