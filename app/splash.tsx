import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(login)");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-white items-center justify-center">
      {/* Logo */}
      <View className="items-center">
        <View className="bg-blue-600 w-24 h-24 rounded-3xl items-center justify-center shadow-lg">
          <Feather name="package" size={44} color="white" />
        </View>

        {/* App Name */}
        <Text className="text-4xl font-bold text-gray-800 mt-6">GudangPro</Text>

        {/* Tagline */}
        <Text className="text-gray-500 mt-2 text-base">
          Sistem Manajemen Gudang Modern
        </Text>
      </View>

      {/* Loading */}
      <View className="absolute bottom-24 items-center">
        <ActivityIndicator size="small" color="#2563EB" />

        <Text className="text-gray-400 mt-3 text-sm">Memuat aplikasi...</Text>
      </View>

      {/* Footer */}
      <Text className="absolute bottom-10 text-gray-300 text-xs">
        Version 1.0
      </Text>
    </View>
  );
}
