import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import CardMini from "@/components/ui/CardMini";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, View } from "react-native";

const Master = () => {
  const [active, setActive] = useState("1");
  const [search, setSearch] = useState("");

  const masterMenu = [
    {
      id: "1",
      name: "Barang",
      icon: "package",
      route: "/barang",
    },
    {
      id: "2",
      name: "Kategori",
      icon: "tag",
      route: "/kategori",
    },
    {
      id: "3",
      name: "Pemasok",
      icon: "truck",
      route: "/pemasok",
    },
    {
      id: "4",
      name: "Toko",
      icon: "shopping-bag",
      route: "/toko",
    },
    {
      id: "5",
      name: "Gudang",
      icon: "home",
      route: "/gudang",
    },
    {
      id: "6",
      name: "J. Barang",
      icon: "layers",
      route: "/jenis_barang",
    },
  ];

  const data = [
    {
      id: "1",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "2",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "3",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "4",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "5",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "6",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "7",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "8",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "9",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "10",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "11",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "12",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "13",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "14",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "15",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
    },
    {
      id: "16",
      name: "Mouse Logitech",
      code: "BRG002",
      icon: "box",
    },
    {
      id: "17",
      name: "Laptop ASUS",
      code: "BRG001",
      icon: "package",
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
      {/* <NavbarMasterData
        data={masterMenu}
        activeCategory={active}
        onSelect={setActive}
      /> */}
      {/* <View className="px-4 py-1">
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Cari barang..."
        />
      </View> */}
      {/* <View className="flex-1 px-4">
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ListMasterData
              {...item}
              onDetail={(id) => console.log("detail", id)}
              onEdit={(id) => console.log("edit", id)}
              onDelete={(id) => console.log("delete", id)}
            />
          )}
        />
      </View> */}

      <View className="flex-row flex-wrap px-4">
        {masterMenu.map((item, index) => (
          <View key={index} style={{ width: itemWidth }} className="p-2">
            <CardMini
              icon={item.icon}
              description={item.name}
              onPress={() => router.push(item.route)}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

export default Master;
