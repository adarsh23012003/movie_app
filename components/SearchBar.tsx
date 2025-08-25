import { icons } from "@/constants/icons";
import React from "react";
import { Image, StyleSheet, TextInput, View } from "react-native";

interface SearchBarProps {
  placeholder: string;
  onPress?: () => void;
}
const SearchBar = ({ placeholder, onPress }: SearchBarProps) => {
  return (
    <View style={styles.container}>
      <Image source={icons.search} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value=""
        onPress={onPress}
        onChangeText={() => {}}
        placeholderTextColor="#a8b5db"
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f0d23",
    borderRadius: 9999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  icon: {
    width: 20,
    height: 20,
  },
  input: {
    flex: 1,
    marginLeft: 8,
  },
});
