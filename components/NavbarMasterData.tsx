import { Feather } from "@expo/vector-icons";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

type Category = {
  id: string;
  name: string;
  icon: keyof typeof Feather.glyphMap;
};

type Props = {
  data: Category[];
  activeCategory: string;
  onSelect: (id: string) => void;
};

const NavbarMasterData = ({ data, activeCategory, onSelect }: Props) => {
  return (
    <View className="py-2">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {data.map((item) => {
          const isActive = activeCategory === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => onSelect(item.id)}
              className={`flex-row items-center mr-3 px-4 py-2 rounded-full ${
                isActive ? "bg-blue-600" : "bg-white border border-gray-200"
              }`}
            >
              <Feather
                name={item.icon}
                size={14}
                color={isActive ? "white" : "#4B5563"}
              />

              <Text
                className={`ml-2 text-sm ${
                  isActive ? "text-white font-semibold" : "text-gray-600"
                }`}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default NavbarMasterData;
