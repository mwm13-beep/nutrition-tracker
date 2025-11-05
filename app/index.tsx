import { useQuery } from "@tanstack/react-query";
import { Text, View, Button } from "react-native";
import { supabase } from "../lib/supabase";
import { useToast } from "../hooks/useToast";

export default function Home() {
  const toast = useToast();

  const intakeQ = useQuery({
    queryKey: ["daily-intake", { limit: 5 }],
    queryFn: async () => {
      const { data, error } = await supabase
        .schema("raw")
        .from("daily_intake")
        .select("id,intake_date,meal_type,units,kcal_at_entry")
        .order("intake_date", { ascending: false })
        .limit(5);
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <View style={{ flex: 1, padding: 16, gap: 12, justifyContent: "center" }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>
        Last 5 entries
      </Text>
      {intakeQ.isLoading && <Text>Loading…</Text>}
      {intakeQ.data?.map((r) => (
        <Text key={r.id}>{r.intake_date} • {r.meal_type} • {r.units} • {r.kcal_at_entry ?? "—"} kcal</Text>
      ))}

      <Button title="Refetch" onPress={() => intakeQ.refetch()} />

      <Button
        title="Show success toast"
        onPress={() => toast.success("Saved", "Entry recorded")}
      />
    </View>
  );
}
