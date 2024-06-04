// @ts-nocheck
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  Alert,
  TextInput,
} from "react-native";
import { useNavigation } from "expo-router";
import { getHiveDetailsByID } from "@/services/apiService";
import { useRoute } from "@react-navigation/native";
import HeaderBanner from "@/components/HeaderBanner";
import { Skeleton } from "moti/skeleton";
import { defaultStyles } from "@/constants/Styles";
import { CartesianChart, Line, useChartPressState } from "victory-native";
import { Circle, useFont } from "@shopify/react-native-skia";
import { format } from "date-fns";
import Animated, {
  SharedValue,
  useAnimatedProps,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";
Animated.addWhitelistedNativeProps({ text: true });
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);
interface HiveData {
  humidity: string;
  date: string;
  generalInfo: string;
  alerts: string;
  advice: string;
}

function ToolTip({ x, y }: { x: SharedValue<number>; y: SharedValue<number> }) {
  return <Circle cx={x} cy={y} r={4} color="black" />;
}

const HumidityMonitoring: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { hive, apiaryName } = route.params as {
    hive: string;
    apiaryName: string;
  };
  const [content, setContent] = useState<string>("dsadsadsa");
  const [title, setTitle] = useState<string>("Geral");
  const [hiveData, setHiveData] = useState<HiveData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const font = useFont(require("../../assets/fonts/SpaceMono-Regular.ttf"));
  const { state, isActive } = useChartPressState({
    x: 0,
    y: { humidity: 0 },
  });

  useEffect(() => {
    console.log(isActive);
    if (isActive) {
      Haptics.selectionAsync();
    }
  }, [isActive]);

  useEffect(() => {
    const fetchHiveData = async () => {
      let shouldSetLoading = true;

      try {
        const response = await getHiveDetailsByID(hive as string, 50);
        setHiveData(response.reverse());
        console.log("dados para o graficos", response);

        if (response.length <= 4) {
          Alert.alert(
            "Aguarde um momento",
            "Ainda estamos coletando os dados para o gráfico, por favor aguarde mais um pouco!",
            [
              {
                text: "OK",
                onPress: () => navigation.goBack(),
              },
            ]
          );
          shouldSetLoading = false;
          return;
        }
      } catch (error) {
        console.error("Failed to fetch hive data:", error);
      } finally {
        if (shouldSetLoading) {
          setLoading(false);
        }
      }
    };

    fetchHiveData();
  }, [hive]);

  const averageHumidity = () => {
    if (hiveData) {
      let sum = 0;
      hiveData.forEach((element) => {
        sum += element.humidity;
      });
      return sum / hiveData.length;
    }
  };

  useEffect(() => {
    if (hiveData) {
      console.log("hiveData:", hiveData);
      hiveData.generalInfo = `Manter a umidade no nível correto ajuda a prevenir doenças, evita o crescimento de fungos e contribui para um ambiente propício ao desenvolvimento das abelhas. Ajuste a ventilação e a localização das colmeias conforme necessário para manter a umidade equilibrada, assegurando colmeias saudáveis e produtivas.\n\nA umidade média da colmeia é de ${averageHumidity()?.toFixed(
        2
      )}%`;
      hiveData.alerts = `Certifique-se de monitorar as condições da sua colmeia! Na última semana, registramos ${
        hiveData.filter((data) => data.humidity > 70).length
      } alertas indicando níveis de umidade acima de 70%. Essas condições podem impactar negativamente a saúde das abelhas e a qualidade do mel.\n\nMantenha a umidade sob controle, idealmente entre 50% e 60%, para garantir um ambiente saudável para suas colmeias e preservar a produção de mel de alta qualidade.`;
      if (averageHumidity() > 70) {
        hiveData.advice = `Níveis de umidade elevados acima de 70% foram detectados. Para proteger seu enxame, recomendamos:
        · Assegure ventilação adequada na colmeia.
        · Utilize materiais desumidificantes dentro da colmeia.
        · Mantenha a área ao redor da colmeia seca e bem drenada.
        ·Monitore as condições regularmente e ajuste conforme necessário.
              `;
      } else {
        hiveData.advice = `Parabéns! Sua colmeia está com níveis de umidade saudáveis. Continue monitorando as condições e ajustando conforme
        necessário para manter um ambiente propício ao desenvolvimento das abelhas e à produção de mel de alta qualidade.`;
      }
      setContent(hiveData.generalInfo);
    }
  }, [hiveData]);

  const animatedText = useAnimatedProps(() => {
    const value = state.y.humidity.value.value;
    return {
      text: `${value}%`,
      defaultValue: "",
    };
  });

  const animatedDateText = useAnimatedProps(() => {
    const date = new Date(state.x.value.value);

    const formattedDate = date.toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const formattedTime = date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    return {
      text: `${formattedDate} ${formattedTime}`,
      defaultValue: "",
    };
  });

  if (loading) {
    return (
      <SafeAreaView style={styles.safeContainer}>
        <HeaderBanner
          title="Umidade"
          apiaryName={apiaryName}
          graphicPage={true}
        />
        <ScrollView style={styles.container}>
          <Image
            source={require("../../assets/images/hiveTemp.png")}
            style={styles.logo}
            resizeMethod="resize"
            resizeMode="contain"
          />

          <View style={styles.rowContainer}>
            <TouchableOpacity
              onPress={() => {
                setTitle("Geral");
              }}
              style={[styles.text, title === "Geral" && styles.active]}
            >
              <Text style={styles.tabText}>Geral</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setTitle("Alertas");
              }}
              style={[styles.text, title === "Alertas" && styles.active]}
            >
              <Text style={styles.tabText}>Alertas</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setTitle("Conselhos");
              }}
              style={[styles.text, title === "Conselhos" && styles.active]}
            >
              <Text style={styles.tabText}>Conselhos</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.mainContainer}>
            <View style={styles.textContainer}>
              <Skeleton height={30} width={"30%"} colorMode="light" />
              <View style={{ marginTop: 5 }}>
                <Skeleton height={20} width={"50%"} colorMode="light" />
              </View>
            </View>
            <Skeleton height={250} width={"100%"} colorMode="light" />
          </View>

          <View style={styles.mainContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.infoTitle}>{title}</Text>
              <View style={{ marginBottom: 15 }}>
                <Skeleton height={120} width={"100%"} colorMode="light" />
              </View>
            </View>
          </View>

          <View style={{ height: 30 }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (!hiveData) {
    Alert.alert(
      "Aguarde um momento",
      "Não foi possível carregar os dados da colmeia",
      [
        {
          text: "OK",
        },
      ]
    );

    navigation.goBack();
    return;
  }

  const onPressContent1 = () => {
    setContent(hiveData.generalInfo);
    setTitle("Geral");
  };
  const onPressContent2 = () => {
    setContent(hiveData.alerts);
    setTitle("Alertas");
  };
  const onPressContent3 = () => {
    setContent(hiveData.advice);
    setTitle("Conselhos");
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <HeaderBanner
        title="Umidade"
        graphicPage={true}
        apiaryName={apiaryName}
      />
      <ScrollView style={styles.container}>
        <Image
          source={require("../../assets/images/hiveTemp.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.rowContainer}>
          <TouchableOpacity
            onPress={onPressContent1}
            style={[
              styles.text,
              defaultStyles.shadow,
              title === "Geral" && styles.active,
            ]}
          >
            <Text style={styles.tabText}>Geral</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onPressContent2}
            style={[
              styles.text,
              defaultStyles.shadow,
              title === "Alertas" && styles.active,
            ]}
          >
            <Text style={styles.tabText}>Alertas</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onPressContent3}
            style={[
              styles.text,
              defaultStyles.shadow,
              title === "Conselhos" && styles.active,
            ]}
          >
            <Text style={styles.tabText}>Conselhos</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.mainContainer, defaultStyles.shadow]}>
          <View style={styles.textContainer}>
            <View style={{ height: 300 }}>
              {hiveData && (
                <>
                  {!isActive && (
                    <View>
                      <Text style={{ fontSize: 30, fontWeight: "bold" }}>
                        {hiveData[hiveData.length - 1].humidity}%
                      </Text>
                      <Text style={{ fontSize: 18, color: "gray" }}>Agora</Text>
                    </View>
                  )}

                  {isActive && (
                    <View>
                      <AnimatedTextInput
                        editable={false}
                        underlineColorAndroid={"transparent"}
                        style={{ fontSize: 30, fontWeight: "bold" }}
                        animatedProps={animatedText}
                      ></AnimatedTextInput>
                      <AnimatedTextInput
                        editable={false}
                        underlineColorAndroid={"transparent"}
                        style={{ fontSize: 18, color: "gray" }}
                        animatedProps={animatedDateText}
                      ></AnimatedTextInput>
                    </View>
                  )}
                  <CartesianChart
                    chartPressState={state}
                    domain={{ y: [0, 100] }}
                    axisOptions={{
                      font,
                      tickCount: 5,
                      labelOffset: { x: -2, y: 0 },
                      formatYLabel: (value) => `${value as number}%`,
                      formatXLabel: (ms) => format(new Date(ms), "dd/MM"),
                    }}
                    data={hiveData}
                    xKey="createdAt"
                    yKeys={["humidity"]}
                  >
                    {/* 👇 render function exposes various data, such as points. */}
                    {({ points }) => (
                      <>
                        <Line
                          points={points.humidity}
                          color="#FFB300"
                          strokeWidth={3}
                        />
                        {isActive && (
                          <ToolTip
                            x={state.x.position}
                            y={state.y.humidity.position}
                          />
                        )}
                      </>
                    )}
                  </CartesianChart>
                </>
              )}
            </View>
          </View>
        </View>
        <View style={[styles.mainContainer, defaultStyles.shadow]}>
          <View style={styles.textContainer}>
            <Text style={styles.infoTitle}>{title}</Text>
            <Text style={styles.contentText}>{content}</Text>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#FFB300",
    marginBottom: -35,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#FFB300",
  },
  active: {
    backgroundColor: "white",
    borderRadius: 30,
    textDecorationLine: "underline",
  },
  logo: {
    flex: 1,
    alignSelf: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
  mainContainer: {
    marginTop: 20,
    backgroundColor: "#FFF",
    width: "90%",
    alignSelf: "center",
    borderRadius: 20,
    padding: 15,
    justifyContent: "space-between",
  },
  rowContainer: {
    flexDirection: "row",
    borderRadius: 20,
    paddingStart: "5%",
    paddingEnd: "5%",
  },
  textContainer: {
    width: "100%",
    marginBottom: 15,
  },
  text: {
    fontFamily: "Poppins_500Medium",
    fontSize: 35,
    padding: 5,
    alignSelf: "flex-start",
    fontWeight: "bold",
  },
  dateText: {
    fontSize: 25,
    color: "gray",
    alignSelf: "flex-start",
    opacity: 0.4,
  },
  graphicPlaceholder: {
    fontSize: 80,
    alignSelf: "center",
  },
  contentText: {
    fontSize: 20,
    fontFamily: "Poppins_400Regular",
    color: "gray",
    alignSelf: "flex-start",
    opacity: 0.6,
  },
  tabText: {
    paddingHorizontal: 15,
    fontFamily: "Poppins_500Medium",
    fontSize: 18,
  },
  headContainer: {
    backgroundColor: "#FFF",
    width: "95%",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 10,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
  },
  title: {
    marginTop: 5,
    color: "black",
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    fontSize: 20,
  },
  icon: {
    width: 50,
    height: 50,
    marginTop: 3,
  },
  infoTitle: {
    fontSize: 26,
    color: "black",
    fontFamily: "Poppins_900Black",
  },
});

export default HumidityMonitoring;
