import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const ITEMS = [
  { label: "Services", icon: "tv-outline", route: "/config/services" },
  { label: "Genres", icon: "film-outline", route: "/config/genres" },
  { label: "States", icon: "list-outline", route: "/config/states" },
] as const;

export default function ConfigMenu() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: "Configuration" }} />
      <View style={styles.container}>
        {ITEMS.map((item, i) => (
          <Pressable
            key={item.label}
            style={[styles.row, i < ITEMS.length - 1 && styles.rowBorder]}
            onPress={() => router.push(item.route)}
          >
            <Ionicons name={item.icon} size={22} color="#007AFF" style={styles.icon} />
            <Text style={styles.label}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color="#ccc" />
          </Pressable>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  icon: {
    marginRight: 14,
  },
  label: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
});
