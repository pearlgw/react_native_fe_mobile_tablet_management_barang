import React from "react";
import { Text, View } from "react-native";

type Props = {
  label: string;
  value?: string;
};

const DetailRow = ({ label, value }: Props) => {
  return (
    <View className="flex-row">
      <Text className="w-28 text-gray-500">{label}</Text>
      <Text className="flex-1 text-gray-800">: {value || "-"}</Text>
    </View>
  );
};

export default DetailRow;
