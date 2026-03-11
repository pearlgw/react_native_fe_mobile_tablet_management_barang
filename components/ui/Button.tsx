import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type ButtonProps = {
  title?: string;
  onPress?: () => void;
  className?: string;
  textClassName?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children?: React.ReactNode;
};

const Button = ({
  title,
  onPress,
  className = "",
  textClassName = "",
  icon,
  iconPosition = "left",
  children,
}: ButtonProps) => {
  const isIconOnly = icon && !title && !children;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className={`items-center justify-center ${
        !isIconOnly ? "flex-row" : ""
      } ${className}`}
    >
      {/* ICON LEFT */}
      {icon && iconPosition === "left" && !isIconOnly && (
        <View className="mr-2">{icon}</View>
      )}

      {/* CONTENT */}
      {children ? (
        children
      ) : title ? (
        <Text className={textClassName}>{title}</Text>
      ) : null}

      {/* ICON RIGHT */}
      {icon && iconPosition === "right" && !isIconOnly && (
        <View className="ml-2">{icon}</View>
      )}

      {/* ICON ONLY */}
      {isIconOnly && icon}
    </TouchableOpacity>
  );
};

export default Button;
