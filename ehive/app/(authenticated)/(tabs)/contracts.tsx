import React, { useEffect, useState } from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MainHeader from "@/components/MainHeader";
import { Skeleton } from "moti/skeleton";
import { StatusBar } from "expo-status-bar";
import { defaultStyles } from "@/constants/Styles";
import ModalAcceptContract from "@/components/ModalAcceptContract";
import { useUser } from "@/app/context/UserContext";

interface ApiContract {
  lessee: any;
  id: string;
  type: "BEE_HIVE" | "SERVICE";
  expiresAfterMonths: number | null;
  expiresAfterMonthsMinimum: number;
  lessorId: string;
  acceptedByLessor: boolean;
  lesseeId: string | null;
  acceptedByLessee: boolean;
  totalValueToPay: number;
  // demais campos omitidos
}

interface Contract {
  id: string;
  type: "Aluguel" | "Serviço";
  description: string;
  product: string;
  requesterEmail?: string;
  requesterPhone?: string;
  acceptedByLessor: boolean;
  acceptedByLessee: boolean;
}

const Page: React.FC = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(
    null
  );

  const [actionLoading, setActionLoading] = useState<string | null>(null);
  // armazena o ID do contrato que está sendo aceito ou recusado, para mostrar ActivityIndicator

  const title = "Contratos Pendentes";

  useEffect(() => {
    if (!user || !user.email) {
      Alert.alert("Erro", "Usuário não autenticado ou sem email");
      setLoading(false);
      return;
    }
    fetchContracts();
  }, [user]);

  const generatePhoneNumber = () => {
    const ddd = "+55";
    const areaCode = Math.floor(Math.random() * (99 - 11 + 1)) + 11; // DDD entre 11 e 99
    const prefix = Math.floor(Math.random() * (99999 - 90000 + 1)) + 90000; // Prefixo 90000-99999
    const suffix = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000; // Sufixo 1000-9999
    return `${ddd}${areaCode}${prefix}${suffix}`;
  };

  const fetchContracts = async () => {
    if (!user || !user.email) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-get-contracts-by-user-email/${user.email}`
      );

      if (response.status === 404) {
        // Não encontrou contratos
        setContracts([]);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        throw new Error(`Erro ao buscar contratos: ${await response.text()}`);
      }

      const data: ApiContract[] = await response.json();
      // Mapear para a interface Contract do frontend
      const mappedContracts: Contract[] = data.map((c) => ({
        id: c.id,
        type: c.type === "BEE_HIVE" ? "Aluguel" : "Serviço",
        description:
          c.type === "BEE_HIVE"
            ? "Um usuário deseja alugar sua colmeia:"
            : "Um usuário deseja contratar seus serviços:",
        product: `Valor total: R$ ${c.totalValueToPay}\nMínimo: ${c.expiresAfterMonthsMinimum} meses`,
        requesterEmail: c.lessee?.email || "",
        requesterPhone: generatePhoneNumber(),
        acceptedByLessor: c.acceptedByLessor,
        acceptedByLessee: c.acceptedByLessee,
      }));

      // Filtramos os contratos para mostrar apenas os que ainda estão pendentes de aceite do locador
      // ou se quiser mostrar também os que já estão aceitos por ambos (em andamento), pode deixar
      const filteredContracts = mappedContracts.filter((c) => {
        // Se já aceito por ambos, podemos mostrar como "Em andamento"
        // Se aceito pelo lessee mas não pelo lessor: pendente
        // Se não aceito pelo lessee, nem mostra.
        if (!c.acceptedByLessee && !c.acceptedByLessor) {
          // não aceita pelo lessee, nem mostramos
          return false;
        }

        // se aceito pelo lessee mas não pelo lessor, é pendente
        if (c.acceptedByLessee && !c.acceptedByLessor) {
          return true;
        }

        // se aceito por ambos, mostramos também, mas sem botão
        if (c.acceptedByLessee && c.acceptedByLessor) {
          return true;
        }

        return false;
      });

      setContracts(filteredContracts);
    } catch (error: any) {
      Alert.alert("Erro", error.message);
      setContracts([]);
    } finally {
      setLoading(false);
    }
  };

  function onRefresh() {
    setRefreshing(true);
    fetchContracts().finally(() => setRefreshing(false));
  }

  const handleAcceptContract = async (contract: Contract) => {
    if (!user || !user.email) {
      Alert.alert("Erro", "Usuário não autenticado ou sem email");
      return;
    }

    setActionLoading(contract.id);
    try {
      const expiresAfterMonths = 3;
      const response = await fetch(
        `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-accept-contract/${user.email}/${contract.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ expiresAfterMonths }),
        }
      );

      if (!response.ok) {
        throw new Error(`Erro ao aceitar contrato: ${await response.text()}`);
      }

      // Contrato aceito com sucesso
      setSelectedContract(contract);
      setModalVisible(true);
      // Atualizar lista de contratos
      await fetchContracts();
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleRefuseContract = async (contract: Contract) => {
    if (!user || !user.email) {
      Alert.alert("Erro", "Usuário não autenticado ou sem email");
      return;
    }

    setActionLoading(contract.id);
    console.log("Recusando contrato", contract.id);
    try {
      // Ajuste o método conforme a API. Supondo PATCH:
      const response = await fetch(
        `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-refuse-contract/${contract.id}`,
        {
          method: "PATCH",
        }
      );

      if (!response.ok) {
        throw new Error(`Erro ao recusar contrato: ${await response.text()}`);
      }

      // Contrato recusado, remover da lista
      setContracts((prev) => prev.filter((c) => c.id !== contract.id));
      Alert.alert("Sucesso", "Contrato recusado com sucesso!");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    } finally {
      setActionLoading(null);
    }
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
              onRefuse={handleRefuseContract}
              actionLoadingId={actionLoading}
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

      {selectedContract && (
        <ModalAcceptContract
          isVisible={isModalVisible}
          onClose={() => {
            setModalVisible(false);
            setSelectedContract(null);
          }}
          title="Parabéns!"
          message={`Você aceitou o contrato. Entre em contato com o solicitante para prosseguir.`}
          whatsappNumber={selectedContract.requesterPhone || ""}
        />
      )}
    </SafeAreaView>
  );
};

interface ContractCardProps {
  contract: Contract;
  onAccept: (contract: Contract) => void;
  onRefuse: (contract: Contract) => void;
  actionLoadingId: string | null;
}

const ContractCard: React.FC<ContractCardProps> = ({
  contract,
  onAccept,
  onRefuse,
  actionLoadingId,
}) => {
  const isLoading = actionLoadingId === contract.id;

  // Se ambos aceitaram, mostra "Em andamento"
  if (contract.acceptedByLessee && contract.acceptedByLessor) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{contract.type}</Text>
        <Text style={styles.cardText}>{contract.description}</Text>
        <Text style={styles.cardText}>{contract.product}</Text>
        <Text style={styles.cardText}>
          <Text style={{ fontWeight: "bold" }}>Contatos:</Text>
          {"\n"}
          {contract.requesterEmail || "email não disponível"} {"\n"}
          {contract.requesterPhone || "telefone não disponível"}
        </Text>
        <Text
          style={[
            styles.cardText,
            { fontWeight: "bold", color: "blue", marginTop: 10 },
          ]}
        >
          Em andamento...
        </Text>
      </View>
    );
  }

  // Caso contrário, precisa da ação do locador (aceitar ou recusar)
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{contract.type}</Text>
      <Text style={styles.cardText}>{contract.description}</Text>
      <Text style={styles.cardText}>{contract.product}</Text>
      <Text style={styles.cardText}>
        <Text style={{ fontWeight: "bold" }}>Contatos:</Text>
        {"\n"}
        {contract.requesterEmail || "email não disponível"} {"\n"}
        {contract.requesterPhone || "telefone não disponível"}
      </Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.acceptButton, defaultStyles.shadow]}
          onPress={() => onAccept(contract)}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Aceitar</Text>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.declineButton, defaultStyles.shadow]}
          onPress={() => onRefuse(contract)}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Recusar</Text>
          )}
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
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
