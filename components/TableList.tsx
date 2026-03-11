import React from "react";
import { Text, View } from "react-native";

type Item = {
  title: string;
  description: string;
  contentRight: string;
};

type TableListProps = {
  header: string;
  data: Item[];
};

const TableList = ({ header, data }: TableListProps) => {
  return (
    <View className="bg-white mx-4 mt-4 rounded-xl border border-gray-200">
      {/* TABLE HEADER */}
      <View className="px-4 py-3 border-b border-gray-200">
        <Text className="text-lg font-semibold text-gray-800">{header}</Text>
      </View>

      {/* LIST */}
      {data.map((item, index) => (
        <View
          key={index}
          className="flex-row justify-between items-center px-4 py-3 border-b border-gray-100"
        >
          {/* LEFT */}
          <View>
            <Text className="font-semibold text-gray-800">{item.title}</Text>

            <Text className="text-sm text-gray-500">{item.description}</Text>
          </View>

          {/* RIGHT */}
          <Text className="text-sm text-gray-600">{item.contentRight}</Text>
        </View>
      ))}
    </View>
  );
};

export default TableList;
