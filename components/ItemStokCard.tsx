import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

type Props = {
  id: string;
  name: string;
  code: string;
  category: string;
  stock: number;
};

const ItemStockCard = ({ name, code, category, stock }: Props) => {
  const isCritical = stock < 20;

  return (
    <View className="bg-white p-4 rounded-2xl border border-gray-200 mb-3">
      <View className="flex-row items-center justify-between">
        {/* LEFT SIDE */}
        <View className="flex-row flex-1 items-center">
          {/* Icon */}
          <View className="w-12 h-12 bg-blue-100 rounded-xl items-center justify-center mr-3">
            <Feather name="package" size={22} color="#2563EB" />
          </View>

          {/* Info */}
          <View className="flex-1">
            <Text className="font-semibold text-gray-800 text-base">
              {name}
            </Text>

            <Text className="text-gray-400 text-xs mt-1">{code}</Text>

            {/* Category + Status */}
            <View className="flex-row gap-2 mt-2">
              <View className="bg-gray-100 px-2 py-1 rounded-md">
                <Text className="text-gray-600 text-xs font-medium">
                  {category}
                </Text>
              </View>

              <View
                className={`px-2 py-1 rounded-md ${
                  isCritical ? "bg-red-100" : "bg-green-100"
                }`}
              >
                <Text
                  className={`text-xs font-medium ${
                    isCritical ? "text-red-600" : "text-green-700"
                  }`}
                >
                  {isCritical ? "Stok Kritis" : "Stok Normal"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* RIGHT SIDE STOCK */}
        <View className="items-center">
          <Text className="text-lg font-bold text-gray-800">{stock}</Text>
          <Text className="text-xs text-gray-400">pcs</Text>
        </View>
      </View>
    </View>
  );
};

export default ItemStockCard;
