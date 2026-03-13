import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useGenres } from "../context/GenresContext";
import { useSeries } from "../context/SeriesContext";
import { useServices } from "../context/ServicesContext";
import { useStates } from "../context/StatesContext";

export default function AddSerie() {
  const router = useRouter();
  const { addSerie } = useSeries();
  const { services, serviceMap } = useServices();
  const { genres } = useGenres();
  const { states } = useStates();

  const [name, setName] = useState("");
  const [service, setService] = useState(services[0]?.name ?? "");
  const [stars, setStars] = useState(0);
  const [state, setState] = useState(states[0] ?? "");
  const [genre, setGenre] = useState(genres[0] ?? "");
  const [serviceOpen, setServiceOpen] = useState(false);
  const [genreOpen, setGenreOpen] = useState(false);
  const [stateOpen, setStateOpen] = useState(false);

  function handleOk() {
    if (name.trim() === "") return;
    addSerie({ name: name.trim(), service, stars, state, genre: genre.trim() });
    router.back();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.field}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Serie name"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Streaming Service</Text>
        <View style={styles.listBox}>
          <Pressable
            style={styles.listRow}
            onPress={() => setServiceOpen((o) => !o)}
          >
            <View style={[styles.serviceDot, { backgroundColor: serviceMap[service]?.bg ?? "#999" }]} />
            <Text style={[styles.listRowText, { fontWeight: "600" }]}>{service || "Select…"}</Text>
            <Ionicons name={serviceOpen ? "chevron-up" : "chevron-down"} size={16} color="#888" />
          </Pressable>
          {serviceOpen && services.map((s, i) => (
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
        <Text style={styles.label}>Stars</Text>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Pressable key={i} onPress={() => setStars(i)}>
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

      <Pressable style={styles.okButton} onPress={handleOk}>
        <Text style={styles.okButtonText}>OK</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 24,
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
  optionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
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
  starsRow: {
    flexDirection: "row",
    gap: 8,
  },
  star: {
    fontSize: 32,
  },
  stateButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  stateButtonActive: {
    backgroundColor: "#333",
    borderColor: "#333",
  },
  stateButtonText: {
    color: "#333",
    fontSize: 12,
  },
  stateButtonTextActive: {
    color: "#fff",
  },
  okButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
  },
  okButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
