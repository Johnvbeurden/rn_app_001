import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useGenres } from "../../context/GenresContext";

export default function ConfigGenres() {
  const { genres, addGenre, deleteGenre } = useGenres();
  const [newGenre, setNewGenre] = useState("");

  function handleAdd() {
    const trimmed = newGenre.trim();
    if (!trimmed) return;
    if (genres.includes(trimmed)) {
      Alert.alert("Duplicate", "This genre already exists.");
      return;
    }
    addGenre(trimmed);
    setNewGenre("");
  }

  function handleDelete(genre: string) {
    Alert.alert("Delete", `Remove "${genre}"?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteGenre(genre) },
    ]);
  }

  return (
    <>
      <Stack.Screen options={{ title: "Genres" }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionTitle}>Current Genres</Text>
        {genres.map((g) => (
          <View key={g} style={styles.row}>
            <Text style={styles.rowText}>{g}</Text>
            <Pressable onPress={() => handleDelete(g)}>
              <Ionicons name="trash-outline" size={20} color="#ff3b30" />
            </Pressable>
          </View>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Add Genre</Text>
        <View style={styles.addRow}>
          <TextInput
            style={styles.input}
            value={newGenre}
            onChangeText={setNewGenre}
            placeholder="e.g. Thriller"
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
