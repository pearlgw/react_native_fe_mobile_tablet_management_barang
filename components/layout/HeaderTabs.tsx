import React from "react";
import { Text, View } from "react-native";

type HeaderTabsProps = {
  title: string;
  description?: string;
};

const HeaderTabs = ({ title, description }: HeaderTabsProps) => {
  return (
    // <View className="px-4 py-1">
    //   <Text className="text-lg font-semibold text-gray-800">{title}</Text>

    //   {description && (
    //     <Text className="text-sm text-gray-500">{description}</Text>
    //   )}
    // </View>
    <View className="px-4 pt-2 pb-2 bg-blue-50">
      <View className="flex-row items-start">
        {/* Accent */}
        <View className="w-1.5 h-full bg-blue-500 rounded-full mr-3 mt-0.5" />

        {/* Text */}
        <View className="flex-1">
          <Text className="text-lg font-bold text-blue-700">{title}</Text>

          {description && (
            <Text className="text-sm text-blue-600/80 mt-0.5">
              {description}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

export default HeaderTabs;
