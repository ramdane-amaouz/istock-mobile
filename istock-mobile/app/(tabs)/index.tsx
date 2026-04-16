import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, Alert } from "react-native";
import { supabase } from "../../src/lib/supabase";

type Produit = {
  idp: number;
  nom: string;
  description: string | null;
  prix: number;
  qte: number;
};

export default function ProductsTab() {
  const [items, setItems] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .schema("istock")
      .from("produit")
      .select("idp, nom, description, prix, qte")
      .order("idp", { ascending: false });

    setLoading(false);
    if (error) return Alert.alert("Erreur", error.message);
    setItems(data ?? []);
  }

  async function logout() {
    await supabase.auth.signOut();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>Produits</Text>
        <Button title="Logout" onPress={logout} />
      </View>

      <Button title={loading ? "Chargement..." : "Rafraîchir"} onPress={load} />

      <FlatList
        data={items}
        keyExtractor={(p) => String(p.idp)}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10 }}>
            <Text style={{ fontSize: 16, fontWeight: "700" }}>{item.nom}</Text>
            <Text>Qté: {item.qte}</Text>
            <Text>Prix: {item.prix} €</Text>
            {item.description ? <Text>{item.description}</Text> : null}
          </View>
        )}
      />
    </View>
  );
}
