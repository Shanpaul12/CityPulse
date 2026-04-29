import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useState } from "react";

export default function ReportScreen() {
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    Alert.alert("Emergency Reported", description);
    setDescription("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Report Emergency</Text>

      <TextInput
        style={styles.input}
        placeholder="Describe the emergency..."
        placeholderTextColor="#999"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.text}>SUBMIT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 20 },
  title: { color: "white", fontSize: 20, marginBottom: 20 },
  input: {
    backgroundColor: "#222",
    color: "white",
    padding: 15,
    borderRadius: 10,
    height: 120,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  text: { color: "white", fontWeight: "bold" },
});