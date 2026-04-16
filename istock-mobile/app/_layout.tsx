import React, { useEffect, useState } from "react";
import { Stack, router, useSegments } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { supabase } from "../src/lib/supabase";

export default function RootLayout() {
  const [checking, setChecking] = useState(true);
  const segments = useSegments();

  useEffect(() => {
    let mounted = true;

    async function check() {
      const { data } = await supabase.auth.getSession();
      const session = data.session;

      // segments[0] vaut "(auth)" ou "(tabs)" selon où tu es
      const inAuthGroup = segments[0] === "(auth)";

      if (!session && !inAuthGroup) router.replace("/(auth)/login");
      if (session && inAuthGroup) router.replace("/(tabs)");

      if (mounted) setChecking(false);
    }

    check();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const inAuthGroup = segments[0] === "(auth)";
      if (!session && !inAuthGroup) router.replace("/(auth)/login");
      if (session && inAuthGroup) router.replace("/(tabs)");
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [segments]);

  if (checking) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="modal" />
    </Stack>
  );
}
