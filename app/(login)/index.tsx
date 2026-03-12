import FormInput from "@/components/form/FormInput";
import FormLabel from "@/components/form/FormLabel";
import Button from "@/components/ui/Button";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, Text, View } from "react-native";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { width } = Dimensions.get("window");
  const isTablet = width >= 660;

  return (
    // <View className="flex-1 bg-gray-50 justify-center px-6">
    //   {/* Title */}
    //   <View className="mb-8">
    //     <Text className="text-3xl font-bold text-gray-800 mb-2">Login</Text>
    //     <Text className="text-gray-500">
    //       Masuk untuk melanjutkan ke aplikasi
    //     </Text>
    //   </View>

    //   {/* Email */}
    //   <View className="mb-4">
    //     <FormLabel text="Email" required />
    //     <FormInput
    //       value={email}
    //       onChangeText={setEmail}
    //       placeholder="Masukkan email"
    //       keyboardType="email-address"
    //     />
    //   </View>

    //   {/* Password */}
    //   <View className="mb-6">
    //     <FormLabel text="Password" required />
    //     <FormInput
    //       value={password}
    //       onChangeText={setPassword}
    //       placeholder="Masukkan password"
    //     />
    //   </View>

    //   {/* Button Login */}
    //   <Button
    //     title="Masuk"
    //     onPress={() => {
    //       console.log("Login");
    //       router.replace("/(tabs)");
    //     }}
    //   />

    //   {/* Footer */}
    //   <Text className="text-center text-gray-400 mt-6 text-sm">
    //     © 2026 Sistem Gudang
    //   </Text>
    // </View>

    <View className="flex-1 bg-blue-50 items-center justify-center px-6">
      {/* CONTAINER */}
      <View
        style={{
          width: isTablet ? 420 : "100%",
        }}
      >
        {/* APP TITLE */}
        <View className="items-center mb-10">
          <View className="w-14 h-14 bg-blue-100 rounded-2xl items-center justify-center mb-3">
            <Feather name="box" size={26} color="#2563EB" />
          </View>

          <Text className="text-2xl font-bold text-blue-700">GudangPro</Text>
          <Text className="text-blue-600/80 text-sm mt-1">
            Sistem Manajemen Gudang
          </Text>
        </View>

        {/* CARD LOGIN */}
        <View
          className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm"
          style={{
            maxHeight: isTablet ? 420 : undefined,
          }}
        >
          {/* TITLE */}
          <View className="mb-6">
            <Text className="text-xl font-bold text-gray-800">Login</Text>
            <Text className="text-gray-500 text-sm">
              Masuk untuk melanjutkan ke aplikasi
            </Text>
          </View>

          {/* EMAIL */}
          <View className="mb-4">
            <FormLabel text="Email" required />
            <FormInput
              value={email}
              onChangeText={setEmail}
              placeholder="Masukkan email"
              keyboardType="email-address"
              className="h-11"
            />
          </View>

          {/* PASSWORD */}
          <View className="mb-6">
            <FormLabel text="Password" required />
            <FormInput
              value={password}
              onChangeText={setPassword}
              placeholder="Masukkan password"
              secureTextEntry
              className="h-11"
            />
          </View>

          {/* BUTTON */}
          <Button
            title="Masuk"
            onPress={() => {
              console.log("Login");
              router.replace("/(tabs)");
            }}
            className="bg-blue-600 py-3 rounded-xl"
            textClassName="text-white font-semibold"
          />
        </View>

        {/* FOOTER */}
        <Text className="text-center text-gray-400 mt-6 text-xs">
          © 2026 GudangPro
        </Text>
      </View>
    </View>
  );
};

export default Login;
