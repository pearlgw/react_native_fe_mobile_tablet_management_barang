import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

type CardDashboardProps = {
  title: string;
  total: number | string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
};

const CardDashboard = ({
  title,
  total,
  description,
  icon,
}: CardDashboardProps) => {
  return (
    <View className="bg-white p-4 rounded-xl border border-gray-200 w-[48%]">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-gray-500 text-sm">{title}</Text>

        <View className="bg-gray-100 p-2 rounded-lg">
          <Feather name={icon} size={18} color="#374151" />
        </View>
      </View>

      {/* Total */}
      <Text className="text-2xl font-bold text-gray-800">{total}</Text>

      {/* Description */}
      <Text className="text-xs text-gray-400 mt-1">{description}</Text>
    </View>
  );
};

export default CardDashboard;
