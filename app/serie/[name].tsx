import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useGenres } from "../../context/GenresContext";
import { useSeries } from "../../context/SeriesContext";
import { useServices } from "../../context/ServicesContext";
import { useStates } from "../../context/StatesContext";

export default function SerieDetail() {
  const router = useRouter();
  const { updateSerie, deleteSerie } = useSeries();
  const { services, serviceMap } = useServices();
  const { genres } = useGenres();
  const { states } = useStates();
  const params = useLocalSearchParams<{ name: string; service: string; stars: string; state: string; genre: string }>();

  const [name, setName] = useState(params.name);
  const [service, setService] = useState(params.service);
  const [stars, setStars] = useState(Number(params.stars));
  const [state, setState] = useState(params.state);
  const [genre, setGenre] = useState(params.genre ?? "");
  const [serviceOpen, setServiceOpen] = useState(false);
  const [genreOpen, setGenreOpen] = useState(false);
  const [stateOpen, setStateOpen] = useState(false);

  function handleStarsChange(value: number) {
    setStars(value);
    updateSerie({ name, service, stars: value, state, genre });
  }

  function handleDelete() {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => { deleteSerie(name); router.back(); } },
    ]);
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={handleDelete}>
              <Ionicons name="trash-outline" size={22} color="#ff3b30" />
            </Pressable>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.field}>
          <Text style={styles.label}>Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Service</Text>
          <View style={styles.listBox}>
            <Pressable
              style={styles.listRow}
              onPress={() => setServiceOpen((o) => !o)}
            >
              <View style={[styles.serviceDot, { backgroundColor: serviceMap[service]?.bg ?? "#999" }]} />
              <Text style={[styles.listRowText, { fontWeight: "600" }]}>{service || "Select…"}</Text>
              <Ionicons name={serviceOpen ? "chevron-up" : "chevron-down"} size={16} color="#888" />
            </Pressable>
            {serviceOpen && services.map((s) => (
              <Pressable
                key={s.name}
                onPress={() => { setService(s.name); setServiceOpen(false); }}
                style={[
                  styles.listRow,
                  styles.listRowBorder,
                  service === s.name && styles.listRowActive,
                ]}
              >
                <View style={[styles.serviceDot, { backgroundColor: serviceMap[s.name]?.bg ?? "#999" }]} />
                <Text style={styles.listRowText}>{s.name}</Text>
                {service === s.name && <Ionicons name="checkmark" size={18} color="#007AFF" />}
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Genre</Text>
          <View style={styles.listBox}>
            <Pressable style={styles.listRow} onPress={() => setGenreOpen((o) => !o)}>
              <Text style={[styles.listRowText, { fontWeight: "600" }]}>{genre || "Select…"}</Text>
              <Ionicons name={genreOpen ? "chevron-up" : "chevron-down"} size={16} color="#888" />
            </Pressable>
            {genreOpen && genres.map((g) => (
              <Pressable
                key={g}
                onPress={() => { setGenre(g); setGenreOpen(false); }}
                style={[styles.listRow, styles.listRowBorder, genre === g && styles.listRowActive]}
              >
                <Text style={styles.listRowText}>{g}</Text>
                {genre === g && <Ionicons name="checkmark" size={18} color="#007AFF" />}
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Stars</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Pressable key={i} onPress={() => handleStarsChange(i)}>
                <Text style={[styles.star, { color: i <= stars ? "#f5a623" : "#ccc" }]}>★</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>State</Text>
          <View style={styles.listBox}>
            <Pressable style={styles.listRow} onPress={() => setStateOpen((o) => !o)}>
              <Text style={[styles.listRowText, { fontWeight: "600" }]}>{state || "Select…"}</Text>
              <Ionicons name={stateOpen ? "chevron-up" : "chevron-down"} size={16} color="#888" />
            </Pressable>
            {stateOpen && states.map((s) => (
              <Pressable
                key={s}
                onPress={() => { setState(s); setStateOpen(false); }}
                style={[styles.listRow, styles.listRowBorder, state === s && styles.listRowActive]}
              >
                <Text style={styles.listRowText}>{s}</Text>
                {state === s && <Ionicons name="checkmark" size={18} color="#007AFF" />}
              </Pressable>
            ))}
          </View>
        </View>

        <View style={[styles.badge, { backgroundColor: serviceMap[service]?.bg ?? "#999" }]}>
          <Text style={[styles.badgeText, { color: serviceMap[service]?.text ?? "#fff" }]}>
            {service}
          </Text>
        </View>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 20,
  },
  field: {
    gap: 6,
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
  starsRow: {
    flexDirection: "row",
    gap: 8,
  },
  star: {
    fontSize: 32,
  },
  stateRow: {
    flexDirection: "row",
    gap: 8,
  },
  stateButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  stateButtonActive: {
    backgroundColor: "#333",
    borderColor: "#333",
  },
  stateButtonText: {
    color: "#333",
  },
  stateButtonTextActive: {
    color: "#fff",
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "bold",
  },
  backButton: {
    marginTop: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: "#007AFF",
  },
  deleteButton: {
    fontSize: 20,
    paddingHorizontal: 8,
  },
  listBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    overflow: "hidden",
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: "#fff",
    gap: 10,
  },
  listRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  listRowActive: {
    backgroundColor: "#f0f6ff",
  },
  listRowText: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },
  serviceDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
});
