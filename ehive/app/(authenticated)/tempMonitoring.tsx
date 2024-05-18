import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { ScrollView } from "react-native-gesture-handler";
import Circle from "@/components/CircleBorder";
import { defaultStyles } from "@/constants/Styles";
import { Link, router } from "expo-router";


const Page = () => {

  const [content, setContent] = useState('Content 1');
  const [title, setTitle] = useState('Title 1');
  
  const geral = 'A temperatura certa é essencial para a sua colmeia. Veja como cada apiário está performando e faça ajustes para maximizar o bem-estar das abelhas e a produção de mel'
  const title1 = 'Geral'
  const alertas = 'Certifique-se de monitorar as condições do seu apiário! Na última semana, registramos mais de 5 alertas indicando temperaturas acima de 35ºC. Essas condições podem impactar a saúde das abelhas e a qualidade do mel.'
  const title2 = 'Alertas'
  const conselhos = 'Temperaturas elevadas acima de 35ºC foram detectadas. Para proteger seu enxame, recomendamos:'
  const title3 = 'Conselhos'
  
  const onPressContent1 = () => {
    setContent(geral);
    setTitle(title1);
  };
  const onPressContent2 = () => {
    setContent(alertas);
    setTitle(title2);
  };
  const onPressContent3 = () => {
    setContent(conselhos);
    setTitle(title3);
  };

  return (
    <ScrollView style={styles.container}>
    <View style={styles.headContainer}>
      <View style={styles.content}>
        <TouchableOpacity style={styles.icon}>
        <Ionicons
          name="arrow-undo-outline"
          style={[styles.icon]}
          size={35}
          onPress={() => router.push("../home") }
        />
        </TouchableOpacity>
        <Text style={styles.title}>Temperatura</Text>
        <View style={{ width: 45 }} />
      </View>
    </View>
    <View>
    <View>
      <Image
          source={
            require("../../assets/images/hiveTemp.png")
          }
          style={[styles.logo]}
          resizeMode="contain"
        />
    </View>
    </View>
    <View style={styles.rowContainer}>
      <TouchableOpacity
      onPress={onPressContent1}
      style={[styles.text, content== geral && styles.active]}>
      <Text 
          style={{
            paddingHorizontal:15,
            alignSelf: "flex-start",
            fontFamily: "Poppins_600SemiBold",
            fontSize: 22
          }}
        >
          Geral
        </Text>
        </TouchableOpacity>
        <TouchableOpacity
        onPress={onPressContent2}
        style={[styles.text, content== alertas && styles.active]}>
        <Text 
          style={{
            paddingHorizontal:15,
            fontFamily: "Poppins_600SemiBold",
            fontSize: 22
          }}
        >
          Alertas
        </Text>
        </TouchableOpacity>
        <TouchableOpacity
        onPress={onPressContent3}
        style={[styles.text, content== conselhos && styles.active]}>
        <Text 
          style={{
            paddingHorizontal:15,
            fontFamily: "Poppins_600SemiBold",
            fontSize: 22
          }}
        >
          Conselhos
        </Text>
        </TouchableOpacity>
      </View> 
    <View style={styles.mainContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.text}>28ºC</Text>
            <Text style={{fontSize: 25, color: 'gray', alignSelf: 'flex-start', opacity: 0.4}}>16.04.2024</Text>
          </View>
          <Text style={{fontSize: 80, alignItems: 'center'}}> GRAFICO</Text>
      </View>
    <View style={styles.mainContainer}>
        <View style={styles.textContainer}>
        <Text style={styles.text}>{title}</Text>
        <Text onPress={onPressContent3} style={{fontSize: 20, color: 'gray', alignSelf: 'flex-start', opacity: 0.6}}>
        {content}
        </Text>
        </View>
    </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  active: {
    backgroundColor: 'white',
    borderRadius: 30,
    width: "auto",
    alignSelf: 'auto',
    textDecorationLine: 'underline'
  },
  logo: {
    flex: 1,
    alignSelf: 'center'
  },
  container: {
    flex: 1,
    backgroundColor: "#FFB300",
  },
  mainContainer: {
    marginTop: 20,
    backgroundColor: "#FFF",
    width: "85%",
    alignSelf: "center",
    borderRadius: 20,
    padding: 15,
    flexWrap: 'wrap',
    justifyContent: "space-between"
  },
  rowContainer: {
    alignSelf: "center",
    borderRadius: 20,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-evenly",
  },

  textContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
  },
  text: {
    fontSize: 35,
    alignSelf: 'flex-start',
    fontWeight: 'bold',
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#FFB300",
    borderRadius: 10,
    width: "50%",
    height: 40,
    marginTop: 20,
    marginLeft: 83,
    alignSelf: "center",
    alignContent: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    marginTop: 5,
    fontFamily: "Poppins_900Black",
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
  top: {
    marginTop: 20,
    marginHorizontal: 10,
    backgroundColor: "#FFB300",
    width: "43%",
    alignSelf: "center",
    borderRadius: 15,
    padding: 20,
  },
});

export default Page;
