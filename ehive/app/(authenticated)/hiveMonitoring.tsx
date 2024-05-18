import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { ScrollView } from "react-native-gesture-handler";
import Circle from "@/components/CircleBorder";
import { defaultStyles } from "@/constants/Styles";
import { router } from "expo-router";

interface Props {
  apiaryName: string;
}

const Page = ({ apiaryName }: Props) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.mainContainer}>
          <View style={styles.textContainer}>
            <Text style={styles.text}>Apiário Rio</Text>
          </View>
          <View style={styles.rowContainer}>
              <Text style={{fontSize:25, textAlign: 'center', marginTop:4}}>Tipo de Abelha:  </Text>
              <Text style={{fontSize:25, textAlign: 'center', marginTop:4, color: 'gold'}}>Albelha</Text>
            </View>
            <View style={styles.rowContainer}>
              <Text style={{fontSize:25, textAlign: 'center', marginTop:4}}>Temperatura:  </Text>
            <Circle type="temperatura" value ={34} unit="ºC"/>
            </View>
            <View style={styles.rowContainer}>
              <Text style={{fontSize:25, textAlign: 'center', marginTop:4}}>Umidade:  </Text>
              <Circle type="umidade" value ={50} unit="%"/>
            </View>
            <View style={styles.rowContainer}>
              <Text style={{fontSize:25, textAlign: 'center', marginTop:4}}>Som:  </Text>
              <Circle type="som" value ={90} unit="dB"/>
            </View>
            <View style={styles.rowContainer}>
              <Text style={{fontSize:25, textAlign: 'center', marginTop:4}}>Produção:  </Text>
              <Circle type="peso" value ={12} unit="kg"/>
            </View>
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[styles.button, defaultStyles.shadow]}
              onPress={() => router.push("/home")}
            >
            <Text style={styles.buttonText}>Voltar</Text>
          </TouchableOpacity>
          </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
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
    alignSelf: "flex-start",
    borderRadius: 20,
    padding: 10,
    flexDirection: "row",
  },

  textContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
  },
  text: {
    fontSize: 25,
    textAlign: 'center',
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
});

export default Page;
