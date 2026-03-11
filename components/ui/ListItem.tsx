import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  id: string;

  title: string;
  subtitle?: string;

  icon?: keyof typeof Feather.glyphMap;

  className?: string;

  onPress?: (id: string) => void;
  onDetail?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;

  rightContent?: React.ReactNode;
};

const ListItem = ({
  id,
  title,
  subtitle,
  icon = "package",
  className = "",
  onPress,
  onDetail,
  onEdit,
  onDelete,
  rightContent,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(id)}
      className={`bg-white p-4 rounded-2xl border border-gray-200 mb-2 ${className}`}
    >
      <View className="flex-row items-center justify-between">
        {/* LEFT */}
        <View className="flex-row flex-1 items-center">
          {/* ICON */}
          <View className="w-12 h-12 bg-blue-100 rounded-xl items-center justify-center mr-3">
            <Feather name={icon} size={22} color="#2563EB" />
          </View>

          {/* TEXT */}
          <View className="flex-1">
            <Text className="font-semibold text-gray-800 text-base">
              {title}
            </Text>

            {subtitle && (
              <Text className="text-gray-400 text-xs mt-1">{subtitle}</Text>
            )}
          </View>
        </View>

        {/* RIGHT */}
        {rightContent ? (
          rightContent
        ) : (
          <View className="flex-row items-center gap-4">
            {onDetail && (
              <TouchableOpacity onPress={() => onDetail(id)}>
                <Feather name="eye" size={20} color="#6B7280" />
              </TouchableOpacity>
            )}

            {onEdit && (
              <TouchableOpacity onPress={() => onEdit(id)}>
                <Feather name="edit-2" size={20} color="#2563EB" />
              </TouchableOpacity>
            )}

            {onDelete && (
              <TouchableOpacity onPress={() => onDelete(id)}>
                <Feather name="trash-2" size={20} color="#EF4444" />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ListItem;
