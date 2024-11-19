import React, { useCallback, useEffect, useState, useRef } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { router, useNavigation } from "expo-router";
import Push from "@/components/Push";
import ModalHiveInfo from "@/components/ModalHiveInfo";
import { Hive } from "@/types/Hive";
import { useUser } from "@/app/context/UserContext";
import HiveInfoBanner from "@/components/HiveInfoBanner";
import {
  deleteHiveByID,
  getHivesByUserEmail,
  updateDetails,
} from "@/services/apiService";
import { Skeleton } from "moti/skeleton";
import { StatusBar } from "expo-status-bar";
import { defaultStyles } from "@/constants/Styles";
import DropDownPicker from "react-native-dropdown-picker";

const Page: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  const navigation = useNavigation() as any;
  const [infoModal, setInfoModal] = useState(false);
  const [selectedHive, setSelectedHive] = useState<Hive | null>(null);
  const [hives, setHives] = useState<Hive[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [deletedHiveIds, setDeletedHiveIds] = useState<string[]>([]);
  const POLL_INTERVAL = 5000; // Poll every 5 seconds

  const [openDropdown, setOpenDropdown] = useState(false);
  const [filterOption, setFilterOption] = useState("todas");
  const [filterOptions, setFilterOptions] = useState([
    { label: "Todas", value: "todas" },
    { label: "Alugadas", value: "alugadas" },
    { label: "Não Alugadas", value: "nao_alugadas" },
  ]);

  const filterOptionRef = useRef(filterOption);

  useEffect(() => {
    filterOptionRef.current = filterOption;
  }, [filterOption]);

  // 3. Função para verificar se uma colmeia está alugada
  const isHiveRented = (hive: Hive): boolean => {
    interface Contract {
      acceptedByLessee: boolean;
      acceptedByLessor: boolean;
      lesseeId: string | null;
      deletedAt: string | null;
    }

    return hive.contracts.some(
      (contract: Contract) =>
        contract.acceptedByLessee &&
        contract.acceptedByLessor &&
        contract.lesseeId !== null &&
        contract.deletedAt === null
    );
  };

  const fetchHives = async () => {
    if (!user) return;
    try {
      const data = await getHivesByUserEmail(user.email);
      if (data.message?.includes("Verifique e tente novamente")) {
        setHives([]);
        return;
      }
      // Filtra colmeias deletadas
      const filteredHives = data.filter(
        (hive: { id: string }) => !deletedHiveIds.includes(hive.id)
      );

      let hivesToSet = filteredHives;

      const currentFilter = filterOptionRef.current;

      if (currentFilter === "alugadas") {
        hivesToSet = filteredHives.filter((hive: Hive) => isHiveRented(hive));
      } else if (currentFilter === "nao_alugadas") {
        hivesToSet = filteredHives.filter((hive: Hive) => !isHiveRented(hive));
      }

      setHives(hivesToSet);
    } catch (error) {
      console.error("Erro ao obter dados da colmeia:", error);
    }
  };

  const onRefresh = useCallback(() => {
    if (!user) return;
    setRefreshing(true);
    fetchHives().finally(() => setRefreshing(false));
  }, [user]);

  const toggleInfoModal = (hive: Hive) => {
    setSelectedHive(hive);
    setInfoModal(!infoModal);
  };

  const handleModalClose = async (updatedHive: Hive) => {
    setInfoModal(false);
    setSelectedHive(null);

    const updatedHives = hives.map((h) =>
      h.id === updatedHive.id ? updatedHive : h
    );
    setHives(updatedHives);

    await updateDetails(
      updatedHive.id,
      updatedHive.name,
      updatedHive.details
    ).catch((error) => {
      Alert.alert("Erro ao atualizar detalhes da colmeia:", error);
    });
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

  useEffect(() => {
    if (user) {
      fetchHives();
    }
  }, [filterOption, user]);

  const title = `Bem vindo, ${user?.name || "usuário"}!`;

  const handleDeleteHive = async (hiveId: string) => {
    // Adiciona o ID da colmeia à lista de deletadas
    setDeletedHiveIds((prevIds) => [...prevIds, hiveId]);
    // Chama a API para deletar a colmeia
    try {
      await deleteHiveByID(hiveId);
      setHives((prevHives) => prevHives.filter((hive) => hive.id !== hiveId));
      console.log(`Colmeia com ID ${hiveId} deletada com sucesso`);
    } catch (error) {
      console.error(`Erro ao deletar a colmeia com ID ${hiveId}:`, error);
      // Se ocorrer um erro, remove o ID da lista de deletadas
      setDeletedHiveIds((prevIds) => prevIds.filter((id) => id !== hiveId));
    }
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
        <View style={{ zIndex: 1000, paddingHorizontal: 30, marginTop: 15 }}>
          <DropDownPicker
            open={openDropdown}
            value={filterOption}
            items={filterOptions}
            setOpen={setOpenDropdown}
            setValue={setFilterOption}
            setItems={setFilterOptions}
            style={{
              backgroundColor: "#F3F3F3",
              borderWidth: 0,
              paddingLeft: 20,
            }}
            textStyle={{ fontSize: 20 }}
            placeholderStyle={{
              color: "#606060",
            }}
            placeholder="Selecione a opção"
            zIndex={5000}
            zIndexInverse={1000}
            dropDownDirection="BOTTOM"
          />
        </View>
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
        <View style={{ zIndex: 1000, paddingHorizontal: 30, marginTop: 15 }}>
          <DropDownPicker
            open={openDropdown}
            value={filterOption}
            items={filterOptions}
            setOpen={setOpenDropdown}
            setValue={setFilterOption}
            setItems={setFilterOptions}
            style={{
              backgroundColor: "#F3F3F3",
              borderWidth: 0,
              paddingLeft: 20,
            }}
            textStyle={{ fontSize: 20 }}
            placeholderStyle={{
              color: "#606060",
            }}
            placeholder="Selecione a opção"
            zIndex={5000}
            zIndexInverse={1000}
            dropDownDirection="BOTTOM"
          />
        </View>
        {hives.map((hive) => (
          <HiveInfoBanner
            key={hive.id}
            hive={hive}
            isRented={isHiveRented(hive)}
            onDetailsPress={() => toggleInfoModal(hive)}
            onRentPress={() => {
              navigation.push("(authenticated)/rentHive", {
                hive: hive.id,
              });
            }}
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
      <Push email={user?.email} />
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
  dropdown: {
    backgroundColor: "#F3F3F3",
    borderWidth: 0,
  },
});

export default Page;
