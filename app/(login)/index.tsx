import FormInput from "@/components/form/FormInput";
import FormLabel from "@/components/form/FormLabel";
import Button from "@/components/ui/Button";
import { router } from "expo-router";
import React, { useState } from "react";
import { Text, View } from "react-native";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View className="flex-1 bg-gray-50 justify-center px-6">
      {/* Title */}
      <View className="mb-8">
        <Text className="text-3xl font-bold text-gray-800 mb-2">Login</Text>
        <Text className="text-gray-500">
          Masuk untuk melanjutkan ke aplikasi
        </Text>
      </View>

      {/* Email */}
      <View className="mb-4">
        <FormLabel text="Email" required />
        <FormInput
          value={email}
          onChangeText={setEmail}
          placeholder="Masukkan email"
          keyboardType="email-address"
        />
      </View>

      {/* Password */}
      <View className="mb-6">
        <FormLabel text="Password" required />
        <FormInput
          value={password}
          onChangeText={setPassword}
          placeholder="Masukkan password"
        />
      </View>

      {/* Button Login */}
      <Button
        title="Masuk"
        onPress={() => {
          console.log("Login");
          router.replace("/(tabs)");
        }}
      />

      {/* Footer */}
      <Text className="text-center text-gray-400 mt-6 text-sm">
        © 2026 Sistem Gudang
      </Text>
    </View>
  );
};

export default Login;
