import { Feather } from "@expo/vector-icons";
import React from "react";
import { TextInput, View } from "react-native";

type SearchInputProps = {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;

  className?: string;
  inputClassName?: string;

  icon?: React.ReactNode;
  iconPosition?: "left" | "right";

  children?: React.ReactNode;
};

const SearchInput = ({
  value,
  onChangeText,
  placeholder = "Cari data...",
  className = "",
  inputClassName = "",
  icon,
  iconPosition = "left",
  children,
}: SearchInputProps) => {
  const defaultIcon = <Feather name="search" size={18} color="#6B7280" />;

  const renderIcon = icon ?? defaultIcon;

  return (
    <View
      className={`flex-row items-center bg-white border border-gray-200 rounded-xl px-4 ${className}`}
    >
      {iconPosition === "left" && renderIcon && (
        <View className="mr-2">{renderIcon}</View>
      )}

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        className={`flex-1 text-gray-700 ${inputClassName}`}
      />

      {iconPosition === "right" && renderIcon && (
        <View className="ml-2">{renderIcon}</View>
      )}

      {children}
    </View>
  );
};

export default SearchInput;
