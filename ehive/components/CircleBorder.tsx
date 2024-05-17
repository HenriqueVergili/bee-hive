import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
interface CircleProps {
    type: 'temperatura' | 'peso' | 'umidade'| 'som';
    value: number;
    unit: string;

  }
  
  const Circle = ({ type, value, unit }: CircleProps) => {
    let borderColor;
    if (type === 'temperatura') {
      if (value >= 30 && value <= 35) {
        borderColor = 'green';
      } else if (value >= 36 && value <= 38) {
        borderColor = 'yellow';
      } else if (value >= 25 && value < 30) {
        borderColor = 'yellow';
      } else {
        borderColor = 'red';
      }
    } else if (type === 'peso') {
      if (value >= 6 && value <= 10) {
        borderColor = 'yellow';
      } else if (value >= 10 && value <= 15) {
        borderColor = 'green';
      } else {
        borderColor = 'red';
      }
    } else if (type === 'umidade') {
        if (value >= 40 && value <= 50) {
            borderColor = 'yellow';
        } else if (value >= 60 && value < 65) {
            borderColor = 'yellow';
        } else if (value >= 50 && value <= 60) {
            borderColor = 'green';
        } else {
            borderColor = 'red';
        }
    } else if (type === 'som') {
        if (value >= 50 && value <= 60) {
            borderColor = 'yellow';
        } else if (value >= 30 && value <= 50) {
            borderColor = 'green';
        } else {
            borderColor = 'red';
        }
    }
      

  return (
    <View style={[styles.circle, { borderColor }]}>
      <Text style={styles.text}>{value} {unit}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
    circle: {
      width: 45,
      height: 45,
      backgroundColor:'white',
      borderRadius: 20,
      borderWidth: 3,
      borderStyle: 'solid',
      alignSelf: "center",
      justifyContent: 'center',
    },
    text: {
      fontSize: 15,
      textAlign: 'center'
    },
  });
export default Circle;