import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSeries } from "../context/SeriesContext";
import { useServices } from "../context/ServicesContext";

const FILTERS = ["all", "watching", "watched", "dropped", "planned"] as const;
type Filter = (typeof FILTERS)[number];

export default function Index() {
  const router = useRouter();
  const { series, resetSeries } = useSeries();
  const { serviceMap } = useServices();
  const [filter, setFilter] = useState<Filter>("all");

  function handleReset() {
    Alert.alert("Reset", "Restore all default series?", [
      { text: "Cancel", style: "cancel" },
      { text: "Reset", style: "destructive", onPress: resetSeries },
    ]);
  }

  const filtered =
    filter === "all" ? series : series.filter((s) => s.state === filter);

  return (
    <View style={styles.wrapper}>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={() => router.push("/config")}>
              <Ionicons name="menu-outline" size={24} color="#007AFF" />
            </Pressable>
          ),
          headerRight: () => (
            <View style={styles.headerButtons}>
              <Pressable onPress={handleReset}>
                <Ionicons name="refresh-outline" size={22} color="#007AFF" />
              </Pressable>
              <Pressable onPress={() => router.push("/add")}>
                <Text style={styles.addButton}>+</Text>
              </Pressable>
            </View>
          ),
        }}
      />
      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            style={[
              styles.filterButton,
              filter === f && styles.filterButtonActive,
            ]}
            onPress={() => setFilter(f)}
          >
            <Text
              style={[
                styles.filterText,
                filter === f && styles.filterTextActive,
              ]}
            >
              {f}
            </Text>
          </Pressable>
        ))}
      </View>
      <ScrollView style={styles.list} contentContainerStyle={styles.container}>
        {filtered.map((serie) => (
          <Pressable
            key={serie.name}
            onPress={() =>
              router.push({
                pathname: "/serie/[name]",
                params: {
                  name: serie.name,
                  service: serie.service,
                  stars: serie.stars,
                  state: serie.state,
                  genre: serie.genre,
                },
              })
            }
          >
            <View style={styles.card}>
              <Text style={styles.name}>{serie.name}</Text>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: serviceMap[serie.service]?.bg ?? "#999",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    { color: serviceMap[serie.service]?.text ?? "#fff" },
                  ]}
                >
                  {serie.service}
                </Text>
              </View>
              <Text>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Text
                    key={i}
                    style={{ color: i <= serie.stars ? "#f5a623" : "#ccc" }}
                  >
                    ★
                  </Text>
                ))}
              </Text>
              <Text style={styles.genre}>{serie.genre}</Text>
              <Text>{serie.state}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.bottomSpacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  list: {
    flex: 9,
  },
  bottomSpacer: {
    height: 180,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#f5f5f5",
  },
  filterButton: {
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  filterButtonActive: {
    backgroundColor: "#333",
    borderColor: "#333",
  },
  filterText: {
    fontSize: 11,
    color: "#333",
  },
  filterTextActive: {
    color: "#fff",
  },
  container: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  addButton: {
    fontSize: 28,
    color: "#007AFF",
    paddingHorizontal: 8,
  },
  genre: {
    fontSize: 12,
    color: "#888",
    marginBottom: 2,
  },
});
