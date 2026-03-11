import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

type Category = {
  id: string;
  name: string;
};

type CategoryScrollProps = {
  data: Category[];
  activeCategory: string;
  onSelect: (id: string) => void;
};

const StatusStok = ({
  data,
  activeCategory,
  onSelect,
}: CategoryScrollProps) => {
  return (
    <View>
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
              className={`mr-3 px-4 py-1 rounded-3xl ${
                isActive ? "bg-blue-600" : "bg-white border border-gray-200"
              }`}
            >
              <Text
                className={`text-sm ${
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

export default StatusStok;
