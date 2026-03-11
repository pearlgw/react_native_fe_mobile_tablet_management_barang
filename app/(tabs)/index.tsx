import CardDashboard from "@/components/CardDashboard";
import ChartDashboard from "@/components/ChartDashboard";
import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import TableList from "@/components/TableList";
import CardMini from "@/components/ui/CardMini";
import React from "react";
import { ScrollView, Text, View } from "react-native";

const Dashbord = () => {
  const dashboardData = [
    {
      title: "Total Barang",
      total: 1240,
      description: "Barang tersedia di gudang",
      icon: "archive",
    },
    {
      title: "Barang Masuk",
      total: 86,
      description: "Hari ini",
      icon: "log-in",
    },
    {
      title: "Barang Keluar",
      total: 54,
      description: "Hari ini",
      icon: "send",
    },
    {
      title: "Total Toko",
      total: 12,
      description: "Toko terdaftar",
      icon: "shopping-bag",
    },
  ];

  const menuData = [
    { icon: "archive", description: "Data Barang" },
    { icon: "truck", description: "Kirim Barang" },
    { icon: "log-in", description: "Barang Masuk" },
    { icon: "send", description: "Barang Keluar" },
    { icon: "users", description: "Data User" },
    { icon: "shopping-bag", description: "Data Toko" },
    { icon: "clipboard", description: "Laporan" },
    { icon: "settings", description: "Pengaturan" },
  ];

  const dataDummy = [
    {
      title: "Barang Masuk",
      description: "Pengiriman dari Supplier A",
      contentRight: "10:20",
    },
    {
      title: "Barang Keluar",
      description: "Dikirim ke Toko Semarang",
      contentRight: "11:45",
    },
    {
      title: "Stok Update",
      description: "Penyesuaian stok gudang",
      contentRight: "13:10",
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>
        <HeaderTabs title="Selamat Pagi" description="Admin Gudang" />

        <View className="px-4 mt-4">
          <Text className="text-gray-700 font-semibold mb-4">
            Ringkasan Hari Ini
          </Text>

          {/* Row 1 */}
          <View className="flex-row justify-between mb-4">
            <CardDashboard {...dashboardData[0]} />
            <CardDashboard {...dashboardData[1]} />
          </View>

          {/* Row 2 */}
          <View className="flex-row justify-between">
            <CardDashboard {...dashboardData[2]} />
            <CardDashboard {...dashboardData[3]} />
          </View>
        </View>

        <ChartDashboard />

        <Text className="px-4 py-2">Aksi Cepat</Text>
        <View className="flex-row flex-wrap justify-between px-4">
          {menuData.map((item, index) => (
            <CardMini
              key={index}
              icon={item.icon}
              description={item.description}
            />
          ))}
        </View>

        <View className="flex-1">
          <TableList header="Aktivitas Terbaru" data={dataDummy} />
        </View>

        <View className="flex-1 pb-4">
          <TableList header="Aktivitas Terbaru" data={dataDummy} />
        </View>
      </ScrollView>
    </View>
  );
};

export default Dashbord;
