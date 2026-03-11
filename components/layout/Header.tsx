import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Header = () => {
  const [open, setOpen] = useState(false);
  // const { width, height } = useWindowDimensions();
  // const isTablet = Math.min(width, height) >= 600;

  const user = {
    name: "Gayuh",
    role: "Admin",
  };

  return (
    <SafeAreaView>
      <View className={`bg-white border-b border-gray-200`}>
        <View className="flex-row items-center justify-between px-4 py-3">
          {/* LEFT */}
          <Text className="text-lg font-bold text-gray-800">GudangPro</Text>

          {/* RIGHT */}
          <View className="flex-row items-center gap-4">
            <Pressable onPress={() => setOpen(!open)}>
              <Feather name="user" size={22} color="black" />
            </Pressable>

            <Pressable
              onPress={() => {
                console.log("Logout");
                router.replace("/(login)");
              }}
            >
              <Feather name="log-out" size={22} color="black" />
            </Pressable>
          </View>
        </View>

        {open && (
          <View className="absolute right-4 top-20 bg-white border border-gray-200 rounded-lg p-3 w-40 shadow">
            <Text className="font-semibold text-gray-800">{user.name}</Text>
            <Text className="text-gray-500 text-sm">{user.role}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Header;
