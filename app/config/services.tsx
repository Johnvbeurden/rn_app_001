import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useServices } from "../../context/ServicesContext";

const PRESET_COLORS = [
  "#E50914", "#113CCF", "#000000", "#6A0DAD",
  "#1DB954", "#FF9500", "#FF2D55", "#5856D6",
  "#34C759", "#007AFF", "#FF3B30", "#8E8E93",
];

export default function ConfigServices() {
  const { services, addService, deleteService } = useServices();

  const [newName, setNewName] = useState("");
  const [newBg, setNewBg] = useState(PRESET_COLORS[0]);

  function handleAdd() {
    const trimmed = newName.trim();
    if (!trimmed) return;
    if (services.find((s) => s.name === trimmed)) {
      Alert.alert("Duplicate", "A service with this name already exists.");
      return;
    }
    addService({ name: trimmed, bg: newBg, text: "#fff" });
    setNewName("");
    setNewBg(PRESET_COLORS[0]);
  }

  function handleDelete(name: string) {
    Alert.alert("Delete", `Remove "${name}"?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteService(name) },
    ]);
  }

  return (
    <>
      <Stack.Screen options={{ title: "Streaming Services" }} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionTitle}>Current Services</Text>
        {services.map((s) => (
          <View key={s.name} style={styles.row}>
            <View style={[styles.badge, { backgroundColor: s.bg }]}>
              <Text style={[styles.badgeText, { color: s.text }]}>{s.name}</Text>
            </View>
            <Pressable onPress={() => handleDelete(s.name)}>
              <Ionicons name="trash-outline" size={20} color="#ff3b30" />
            </Pressable>
          </View>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Add Service</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={newName}
            onChangeText={setNewName}
            placeholder="e.g. Paramount+"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Color</Text>
          <View style={styles.colorRow}>
            {PRESET_COLORS.map((color) => (
              <Pressable
                key={color}
                onPress={() => setNewBg(color)}
                style={[
                  styles.colorSwatch,
                  { backgroundColor: color },
                  newBg === color && styles.colorSwatchSelected,
                ]}
              />
            ))}
          </View>
          <View style={[styles.preview, { backgroundColor: newBg }]}>
            <Text style={styles.previewText}>{newName || "Preview"}</Text>
          </View>
        </View>

        <Pressable style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add Service</Text>
        </Pressable>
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
  badge: {
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontWeight: "bold",
    fontSize: 13,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
    textTransform: "uppercase",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  colorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  colorSwatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  colorSwatchSelected: {
    borderWidth: 3,
    borderColor: "#333",
  },
  preview: {
    alignSelf: "flex-start",
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 4,
  },
  previewText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
  addButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
