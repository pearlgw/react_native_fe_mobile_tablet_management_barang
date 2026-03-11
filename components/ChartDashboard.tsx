import React from "react";
import { Dimensions, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const ChartDashboard = () => {
  const data = {
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab"],
    datasets: [
      {
        data: [12, 20, 15, 25, 30, 18], // dummy data
      },
    ],
  };

  return (
    <View className="bg-white p-4 rounded-xl border border-gray-200 mx-4 mt-4">
      <Text className="text-lg font-semibold mb-2">Aktivitas Barang</Text>

      <Text className="text-sm text-gray-500 mb-4">
        Statistik barang masuk minggu ini
      </Text>

      <LineChart
        data={data}
        width={screenWidth - 40}
        height={220}
        yAxisSuffix=""
        chartConfig={{
          backgroundColor: "#ffffff",
          backgroundGradientFrom: "#ffffff",
          backgroundGradientTo: "#ffffff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
          labelColor: () => "#6b7280",
          propsForDots: {
            r: "4",
            strokeWidth: "2",
            stroke: "#2563eb",
          },
        }}
        bezier
        style={{
          borderRadius: 12,
        }}
      />
    </View>
  );
};

export default ChartDashboard;
