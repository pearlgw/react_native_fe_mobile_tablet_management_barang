import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type CardMiniProps = {
  icon: keyof typeof Feather.glyphMap;
  description: string;
  onPress?: () => void;
};

const CardMini = ({ icon, description, onPress }: CardMiniProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="bg-white rounded-xl border border-gray-200 p-4 items-center justify-center"
    >
      <View className="bg-gray-100 p-2 rounded-full mb-2">
        <Feather name={icon} size={14} color="#374151" />
      </View>

      <Text
        className="text-xs text-gray-700 text-center"
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {description}
      </Text>
    </TouchableOpacity>
  );
};

export default CardMini;
