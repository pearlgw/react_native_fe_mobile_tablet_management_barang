import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import DetailModal from "@/components/modal/DetailModal";
import DetailRow from "@/components/modal/DetailRow";
import CardMini from "@/components/ui/CardMini";
import ListItem from "@/components/ui/ListItem";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, Text, View } from "react-native";

const Master = () => {
  const [active, setActive] = useState("1");
  const [search, setSearch] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [selectedLog, setSelectedLog] = useState<any>(null);

  const handleOpenDetail = (log: any) => {
    setSelectedLog(log);
    setOpenModal(true);
  };

  const masterMenu = [
    {
      id: "a6cb9d96-8cd7-445a-b735-3815717a4776",
      name: "J. Barang",
      icon: "layers",
      route: "/jenis_barang",
    },
    {
      id: "dfd44af3-c004-4c18-ba82-3a3be5c68499",
      name: "Pemasok",
      icon: "package",
      route: "/pemasok",
    },
    {
      id: "8752bc7f-0203-4b1e-bbff-c67ec7914967",
      name: "toko",
      icon: "tag",
      route: "/toko",
    },
    {
      id: "5d86b2ec-17d8-4b74-be72-1a650eb32589",
      name: "Gudang",
      icon: "truck",
      route: "/gudang",
    },
    {
      id: "b653b4e1-2dc0-41b4-b60c-9638661831b5",
      name: "User",
      icon: "shopping-bag",
      route: "/admin_gudang",
    },
    {
      id: "e717a57f-3d34-41fe-98a5-a22871c5c3bd",
      name: "Barang",
      icon: "home",
      route: "/barang",
    },
    // {
    //   id: "d5ea0ca8-463c-411f-89ce-7673805ead64",
    //   name: "J. Barang",
    //   icon: "layers",
    //   route: "/jenis_barang",
    // },
  ];

  // ✅ Dummy Log Master
  const masterLogs = [
    {
      id: "550e8400-e29b-41d4-a716-446655440000",
      title: "Jenis Barang ditambahkan",
      subtitle: "Admin menambahkan kategori Elektronik",
      icon: "layers",
    },
    {
      id: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
      title: "Pemasok diperbarui",
      subtitle: "Data PT Sumber Makmur diubah",
      icon: "package",
    },
    {
      id: "16fd2706-8baf-433b-82eb-8c7fada847da",
      title: "Gudang baru dibuat",
      subtitle: "Gudang Semarang berhasil ditambahkan",
      icon: "truck",
    },
  ];

  const { width } = Dimensions.get("window");
  const column = width >= 660 ? 5 : 4;
  const itemWidth = `${100 / column}%`;

  return (
    <View className="flex-1">
      <Header />
      <HeaderTabs
        title="Master Data"
        description="Kelola data referensi sistem"
      />

      <View className="flex-row flex-wrap p-4">
        {masterMenu.map((item, index) => (
          <View key={index} style={{ width: itemWidth }} className="py-1 px-1">
            <CardMini
              icon={item.icon}
              description={item.name}
              onPress={() => router.push(item.route)}
            />
          </View>
        ))}
      </View>
      <View className="px-4">
        <View className="h-[1px] bg-gray-300 rounded-full" />
      </View>

      {/* LOG SECTION */}
      <View className="px-4 mt-4">
        <Text className="text-gray-700 font-semibold mb-2">
          Aktivitas Master
        </Text>

        {masterLogs.map((log) => (
          <ListItem
            key={log.id}
            id={log.id}
            title={log.title}
            subtitle={log.subtitle}
            icon={log.icon as any}
            onPress={() => handleOpenDetail(log)}
          />
        ))}
      </View>

      <DetailModal
        visible={openModal}
        title="Detail Aktivitas"
        onClose={() => setOpenModal(false)}
      >
        {selectedLog && (
          <View className="gap-2">
            <DetailRow label="ID" value={selectedLog.id} />
            <DetailRow label="Judul" value={selectedLog.title} />
            <DetailRow label="Deskripsi" value={selectedLog.subtitle} />
            <DetailRow label="Tanggal" value="12 Mar 2026" />
            <DetailRow label="User" value="Admin Gudang" />
          </View>
        )}
      </DetailModal>
    </View>
  );
};

export default Master;
