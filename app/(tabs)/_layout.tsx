import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabsLayout = () => {
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#9ca3af",

        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom,
          backgroundColor: "#f5f5f5",
        },

        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: 3,
        },

        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={18} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="stok"
        options={{
          title: "Stok",
          tabBarIcon: ({ color }) => (
            <Feather name="archive" size={18} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="master"
        options={{
          title: "Master",
          tabBarIcon: ({ color }) => (
            <Feather name="database" size={18} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="kirim"
        options={{
          title: "Kirim",
          tabBarIcon: ({ color }) => (
            <Feather name="send" size={18} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="masuk"
        options={{
          title: "Masuk",
          tabBarIcon: ({ color }) => (
            <Feather name="log-in" size={18} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
