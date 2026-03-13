import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useStates } from "../../context/StatesContext";

export default function ConfigStates() {
  const { states, addState, deleteState } = useStates();
  const [newState, setNewState] = useState("");

  function handleAdd() {
    const trimmed = newState.trim();
    if (!trimmed) return;
    if (states.includes(trimmed)) {
      Alert.alert("Duplicate", "This state already exists.");
      return;
    }
    addState(trimmed);
    setNewState("");
  }

  function handleDelete(state: string) {
    Alert.alert("Delete", `Remove "${state}"?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteState(state) },
    ]);
  }

  return (
    <>
      <Stack.Screen options={{ title: "States" }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionTitle}>Current States</Text>
        {states.map((s) => (
          <View key={s} style={styles.row}>
            <Text style={styles.rowText}>{s}</Text>
            <Pressable onPress={() => handleDelete(s)}>
              <Ionicons name="trash-outline" size={20} color="#ff3b30" />
            </Pressable>
          </View>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Add State</Text>
        <View style={styles.addRow}>
          <TextInput
            style={styles.input}
            value={newState}
            onChangeText={setNewState}
            placeholder="e.g. paused"
          />
          <Pressable style={styles.addButton} onPress={handleAdd}>
            <Text style={styles.addButtonText}>Add</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  rowText: {
    fontSize: 15,
    color: "#333",
  },
  addRow: {
    flexDirection: "row",
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  addButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});
