import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface PasswordInputProps {
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  onChangeText,
  placeholder,
}) => {
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    onChangeText(text);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholderTextColor="#CDCDCD"
        placeholder={placeholder || "Senha"}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="always"
        secureTextEntry={!isPasswordVisible}
        value={password}
        onChangeText={handlePasswordChange}
      />
      <TouchableOpacity
        style={styles.icon}
        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
      >
        <Ionicons
          name={isPasswordVisible ? "eye-off" : "eye"}
          size={24}
          color="#FFB300"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: 47,
    borderRadius: 10,
    marginBottom: 2,
    backgroundColor: "#F3F3F3",
    paddingLeft: 15,
  },
  input: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    textAlignVertical: "center",
  },
  icon: {
    paddingRight: 15,
  },
});

export default PasswordInput;
