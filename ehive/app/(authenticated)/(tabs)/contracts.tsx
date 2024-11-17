import React, { useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { Skeleton } from "moti/skeleton";
import { StatusBar } from "expo-status-bar";
import { defaultStyles } from "@/constants/Styles";
import ModalAcceptContract from "@/components/ModalAcceptContract";

interface Contract {
  id: string;
  type: "Aluguel" | "Serviço";
  description: string;
  product: string;
  requesterEmail: string;
  requesterPhone: string;
}

const Page: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(
    null
  );

  const title = "Contratos Pendentes";

  const mockedContracts: Contract[] = [
    {
      id: "1",
      type: "Aluguel",
      description: "João deseja alugar:",
      product: "Apiário A por 2 meses",
      requesterEmail: "joao@example.com",
      requesterPhone: "+5511987654321",
    },
    {
      id: "2",
      type: "Serviço",
      description: "Maria deseja te contratar:",
      product: "Cuidar de 1 apiário durante 3 meses",
      requesterEmail: "maria@example.com",
      requesterPhone: "+5521998765432",
    },
  ];

  useEffect(() => {
    // Simula a busca de contratos
    setTimeout(() => {
      setContracts(mockedContracts);
      setLoading(false);
    }, 2000);
  }, []);

  function onRefresh() {
    setRefreshing(true);
    // Simula a atualização de dados
    setTimeout(() => {
      setContracts(mockedContracts);
      setRefreshing(false);
    }, 2000);
  }

  const handleAcceptContract = (contract: Contract) => {
    //TODO: Lógica para aceitar o contrato

    // Exibe o modal com as informações do contrato aceito
    setSelectedContract(contract);
    setModalVisible(true);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <MainHeader title={title} />
        <ScrollView
          contentInsetAdjustmentBehavior="always"
          style={{
            width: "85%",
            alignSelf: "center",
          }}
        >
          <View style={{ height: 20 }} />
          <Skeleton width={"100%"} height={200} colorMode="light" />
          <View style={{ height: 20 }} />
          <Skeleton width={"100%"} height={200} colorMode="light" />
          <View style={{ height: 20 }} />
          <Skeleton width={"100%"} height={200} colorMode="light" />
          <View style={{ height: 55 }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (contracts.length === 0) {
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
              Você não possui contratos pendentes.
            </Text>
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
        <View style={styles.contractList}>
          {contracts.map((contract) => (
            <ContractCard
              key={contract.id}
              contract={contract}
              onAccept={handleAcceptContract}
            />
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

      {/* Modal para exibir após aceitar o contrato */}
      {selectedContract && (
        <ModalAcceptContract
          isVisible={isModalVisible}
          onClose={() => setModalVisible(false)}
          title="Parabéns!"
          message={`Você aceitou o contrato. Entre em contato com o solicitante para prosseguir.`}
          whatsappNumber={selectedContract.requesterPhone}
        />
      )}
    </SafeAreaView>
  );
};

interface ContractCardProps {
  contract: Contract;
  onAccept: (contract: Contract) => void;
}

const ContractCard: React.FC<ContractCardProps> = ({ contract, onAccept }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{contract.type}</Text>
      <Text style={styles.cardText}>{contract.description}</Text>
      <Text style={styles.cardText}>{contract.product}</Text>
      <Text style={styles.cardText}>
        <Text style={{ fontWeight: "bold" }}>Contatos:</Text>
        {"\n"}
        {contract.requesterEmail} {"\n"}
        {contract.requesterPhone}
      </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.acceptButton, defaultStyles.shadow]}
          onPress={() => onAccept(contract)}
        >
          <Text style={styles.buttonText}>Aceitar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.declineButton, defaultStyles.shadow]}
          onPress={() => {
            // Lógica para recusar o contrato
            alert("Contrato Recusado!");
          }}
        >
          <Text style={styles.buttonText}>Recusar</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 16,
    fontFamily: "Poppins_700Bold",
  },
  contractList: {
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
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  acceptButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 10,
    width: "48%",
  },
  declineButton: {
    backgroundColor: "#F44336",
    padding: 10,
    borderRadius: 10,
    width: "48%",
  },
});

export default Page;
