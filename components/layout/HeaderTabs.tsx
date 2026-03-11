import React from "react";
import { Text, View } from "react-native";

type HeaderTabsProps = {
  title: string;
  description?: string;
};

const HeaderTabs = ({ title, description }: HeaderTabsProps) => {
  return (
    <View className="px-4 py-1">
      <Text className="text-lg font-semibold text-gray-800">{title}</Text>

      {description && (
        <Text className="text-sm text-gray-500">{description}</Text>
      )}
    </View>
  );
};

export default HeaderTabs;
