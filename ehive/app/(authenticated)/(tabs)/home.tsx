import { View, Text, StyleSheet } from "react-native";
import React, { useState } from "react";
import MainHeader from "@/components/MainHeader";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";
import Circle from "@/components/CircleBorder";

interface CircleProps {
  value: number;
}
const Page = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.mainContainer}>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="temperatura" value ={34} unit="ºC"/>
              </View>
              <Text style={{fontSize:15, textAlign: 'center'}}>Temp</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="umidade" value ={55} unit="%"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Umidade</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="som" value ={40} unit="dB"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Som</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="peso" value ={12} unit="kg"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Produção</Text>
          </View>
      </View>
      <View style={styles.mainContainer}>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="temperatura" value ={28} unit="ºC"/>
              </View>
              <Text style={{fontSize:15, textAlign: 'center'}}>Temp</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="umidade" value ={40} unit="%"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Umidade</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="som" value ={55} unit="dB"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Som</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="peso" value ={8} unit="kg"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Produção</Text>
          </View>
      </View>
      <View style={styles.mainContainer}>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="temperatura" value ={39} unit="ºC"/>
              </View>
              <Text style={{fontSize:15, textAlign: 'center'}}>Temp</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="umidade" value ={70} unit="%"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Umidade</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="som" value ={65} unit="dB"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Som</Text>
          </View>
          <View style={styles.insideContainer}>
            <View style={styles.containerCircle}>
            <Circle type="peso" value ={90} unit="kg"/>
              </View>
              <Text style={{fontSize:15,textAlign: 'center'}}>Produção</Text>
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
    padding: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: "space-between"
  },
  insideContainer: {
    marginTop: 20,
    backgroundColor: "#FFB300",
    width: "40%",
    alignSelf: "center",
    borderRadius: 20,
    padding: 20,
  },

  containerCircle:{
    width: 45,
    height: 45,
    backgroundColor:'white',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: 'red',
    borderStyle: 'solid',
    alignSelf: "center",
    justifyContent: 'center',
  },
});

export default Page;
