import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { router } from "expo-router";
import { supabase } from "../../src/lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return Alert.alert("Erreur", error.message);
    router.replace("/(tabs)");
  }

  async function signUp() {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) return Alert.alert("Erreur", error.message);
    Alert.alert("OK", "Compte créé. Tu peux te connecter.");
  }

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Connexion iStock</Text>

      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />

      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />

      <Button title="Se connecter" onPress={signIn} />
      <Button title="Créer un compte" onPress={signUp} />
    </View>
  );
}
