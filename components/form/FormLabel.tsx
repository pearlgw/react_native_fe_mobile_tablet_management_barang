import React from "react";
import { Text, View } from "react-native";

type Props = {
  text: string;
  required?: boolean;
  description?: string;
};

const FormLabel = ({ text, required = false, description }: Props) => {
  return (
    <View className="mb-2">
      <Text className="text-sm font-semibold text-gray-700">
        {text}
        {required && <Text className="text-red-500"> *</Text>}
      </Text>

      {description && (
        <Text className="text-xs text-gray-400 mt-1">{description}</Text>
      )}
    </View>
  );
};

export default FormLabel;
