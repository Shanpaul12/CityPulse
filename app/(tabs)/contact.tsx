import { View, Text, TouchableOpacity, StyleSheet, Linking } from "react-native";

export default function ContactsScreen() {

  const callNumber = (number: string) => {
    Linking.openURL(`tel:${number}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emergency Contacts</Text>

      <TouchableOpacity style={styles.button} onPress={() => callNumber("911")}>
        <Text style={styles.text}>Police - 911</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => callNumber("101")}>
        <Text style={styles.text}>Fire - 101</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => callNumber("102")}>
        <Text style={styles.text}>Hospital - 102</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 20 },
  title: { color: "white", fontSize: 22, marginBottom: 20 },
  button: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  text: { color: "white", fontSize: 16 },
});