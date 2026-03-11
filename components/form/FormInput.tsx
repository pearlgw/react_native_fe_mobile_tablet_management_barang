import React from "react";
import { TextInput, View } from "react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;

  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address";

  secureTextEntry?: boolean;
  multiline?: boolean;
  editable?: boolean;

  className?: string;
};

const FormInput = ({
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  secureTextEntry = false,
  multiline = false,
  editable = true,
  className = "",
}: Props) => {
  return (
    <View
      className={`bg-white border border-gray-200 rounded-xl px-4 ${className}`}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        editable={editable}
        className="text-gray-800"
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );
};

export default FormInput;
