import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

const FOODS = [
  { id: "1", name: "Adobo" },
  { id: "2", name: "Sinigang" },
  { id: "3", name: "Lechon" },
  { id: "4", name: "Halo-halo" },
  { id: "5", name: "Pancit" },
];

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // All other components go in ListHeaderComponent so the whole screen
  // scrolls as one FlatList (FlatList inside a ScrollView would warn).
  const header = (
    <View>
      <Text style={[styles.title, darkMode && styles.textDark]}>Input Lab</Text>

      <Text style={[styles.label, darkMode && styles.textDark]}>Your name</Text>
      <TextInput
        style={[styles.input, darkMode && styles.inputDark]}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Kyle Dominick"
        placeholderTextColor={darkMode ? "#999999" : "#888888"}
      />
      <Text style={[styles.greeting, darkMode && styles.textDark]}>
        Hello, {name || "there"}!
      </Text>

      <Text style={[styles.label, darkMode && styles.textDark]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={[styles.input, darkMode && styles.inputDark]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor={darkMode ? "#999999" : "#888888"}
        keyboardType="numeric"
      />

      <Text style={[styles.label, darkMode && styles.textDark]}>Counter</Text>
      <View style={styles.counterRow}>
        <View style={styles.counterButton}>
          <Button title="-" onPress={() => setCount(count - 1)} />
        </View>
        <Text style={[styles.count, darkMode && styles.textDark]}>{count}</Text>
        <View style={styles.counterButton}>
          <Button title="+" onPress={() => setCount(count + 1)} />
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? "#555555" : darkMode ? "#333333" : "#222222" },
        ]}
        onPress={() => setCount(0)}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      <View style={styles.switchRow}>
        <Text style={[styles.label, styles.switchLabel, darkMode && styles.textDark]}>
          Dark Mode
        </Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.alertButton,
          { backgroundColor: pressed ? "#777777" : "#666666" },
        ]}
        onPress={() =>
          Alert.alert("Hello!", "You pressed the alert button.", [{ text: "OK" }])
        }
      >
        <Text style={styles.pressableText}>SHOW ALERT</Text>
      </Pressable>

      <Text style={[styles.heading, darkMode && styles.textDark]}>Favorite Foods</Text>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, darkMode && styles.containerDark]}
    >
      <StatusBar style={darkMode ? "light" : "dark"} />
      <FlatList
        data={FOODS}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={[styles.foodItem, darkMode && styles.foodItemDark]}>
            <Text style={[styles.foodText, darkMode && styles.textDark]}>
              {index + 1}. {item.name}
            </Text>
          </View>
        )}
        ListHeaderComponent={header}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  containerDark: {
    backgroundColor: "#000000",
  },
  listContent: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  textDark: {
    color: "#ffffff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    color: "#000000",
  },
  inputDark: {
    borderColor: "#444444",
    color: "#ffffff",
  },
  greeting: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  counterButton: {
    width: 80,
  },
  count: {
    fontSize: 28,
    fontWeight: "bold",
  },
  pressable: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  pressableText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  switchLabel: {
    marginBottom: 0,
  },
  alertButton: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  foodItem: {
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  foodItemDark: {
    backgroundColor: "#1a1a1a",
  },
  foodText: {
    fontSize: 15,
  },
});
