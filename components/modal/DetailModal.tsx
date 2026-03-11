import { Feather } from "@expo/vector-icons";
import React from "react";
import { Dimensions, Modal, Text, TouchableOpacity, View } from "react-native";

type Props = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
};

const DetailModal = ({ visible, onClose, title, children }: Props) => {
  const { width } = Dimensions.get("window");
  const isTablet = width >= 660;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 bg-black/40 items-center justify-center px-4">
        <View
          className="bg-white rounded-2xl p-5"
          style={{ width: isTablet ? "70%" : "90%" }}
        >
          {/* HEADER */}
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-lg font-semibold">{title}</Text>

            <TouchableOpacity onPress={onClose}>
              <Feather name="x" size={22} color="#374151" />
            </TouchableOpacity>
          </View>

          {/* CONTENT */}
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default DetailModal;
