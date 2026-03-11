import React from "react";
import { Text, View } from "react-native";
import FormInput from "./FormInput";
import FormLabel from "./FormLabel";

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;

  placeholder?: string;
  required?: boolean;
  error?: string;
};

const FormField = ({
  label,
  value,
  onChangeText,
  placeholder,
  required,
  error,
}: Props) => {
  return (
    <View className="mb-2">
      <FormLabel text={label} required={required} />

      <FormInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
      />

      {error && <Text className="text-red-500 text-xs mt-1">{error}</Text>}
    </View>
  );
};

export default FormField;
