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
  sound: string;
  date: string;
  generalInfo: string;
  alerts: string;
  advice: string;
}

function ToolTip({ x, y }: { x: SharedValue<number>; y: SharedValue<number> }) {
  return <Circle cx={x} cy={y} r={4} color="black" />;
}

const SoundMonitoring: React.FC = () => {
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
    y: { sound: 0 },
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
        const response = await getHiveDetailsByID(hive as string, 5);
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

  useEffect(() => {
    if (hiveData) {
      hiveData.generalInfo = `As abelhas são sensíveis a ruídos altos, que podem causar estresse e afetar seu comportamento natural. Ajuste as atividades ao redor da colmeia e minimize ruídos excessivos para garantir um ambiente tranquilo para as abelhas.\n\nA média de decibéis da colmeia é de ${averageSound()}dB.`;
      setContent(hiveData.generalInfo);

      if (averageSound() > 30) {
        hiveData.alerts = `O som na colmeia está acima do normal, com uma média de ${averageSound()}dB. Isso pode indicar que as abelhas estão estressadas ou que a colmeia está localizada em uma área barulhenta. Verifique as condições da colmeia e ajuste conforme necessário.`;
      } else {
        hiveData.alerts = `O som na colmeia está dentro da faixa normal, com uma média de ${averageSound()}dB. Continue monitorando as condições para garantir que as abelhas estejam saudáveis e felizes.`;
      }

      hiveData.advice = `Para proteger seu enxame, recomendamos:\n
·  Assegure que a colmeia esteja longe de fontes de ruído alto, como estradas movimentadas ou áreas industriais.
· Utilize barreiras naturais, como arbustos ou árvores, para abafar o som ao redor da colmeia.
· Evite realizar atividades ruidosas perto da colmeia, especialmente durante a noite.
· Monitore as condições regularmente e ajuste conforme necessário.`;
    }
  }, [hiveData]);

  const averageSound = () => {
    if (hiveData) {
      let sum = 0;
      for (let i = 0; i < hiveData.length; i++) {
        sum += hiveData[i].sound;
      }
      return sum / hiveData.length;
    }
    return 0;
  };

  const animatedText = useAnimatedProps(() => {
    return {
      text: `${state.y.sound.value.value}dB`,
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
        <HeaderBanner title="Som" apiaryName={apiaryName} graphicPage={true} />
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
      <HeaderBanner title="Som" graphicPage={true} apiaryName={apiaryName} />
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
                        {hiveData[hiveData.length - 1].sound}dB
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
                    domain={{ y: [0, 40] }}
                    axisOptions={{
                      font,
                      tickCount: 5,
                      labelOffset: { x: -2, y: 5 },
                      formatYLabel: (value) => `${value}dB`,
                      formatXLabel: (ms) => format(new Date(ms), "dd/MM"),
                    }}
                    data={hiveData}
                    xKey="createdAt"
                    yKeys={["sound"]}
                  >
                    {/* 👇 render function exposes various data, such as points. */}
                    {({ points }) => (
                      <>
                        <Line
                          points={points.sound}
                          color="#FFB300"
                          strokeWidth={3}
                        />
                        {isActive && (
                          <ToolTip
                            x={state.x.position}
                            y={state.y.sound.position}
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

export default SoundMonitoring;
