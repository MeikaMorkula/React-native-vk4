import React from "react";
import { View, Button, TextInput, StyleSheet } from "react-native";

type props = {
  text: string;
  onTextChange: (t: string) => void;
  onAdd: () => void;
};

export default function TodoTextField({ text, onTextChange, onAdd }: props) {
  return (
    <View style={styles.container}>
      <TextInput
        onChangeText={onTextChange}
        value={text}
        style={styles.input}
      ></TextInput>

      <View style={styles.button}>
        <Button title="Add task" onPress={onAdd}></Button>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e8fae0",
  },

  input: {
    width: "90%",
    marginBottom: 16,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  button: {
    marginTop: 16,
    width: "90%",
    alignSelf: "center",
  },
});
