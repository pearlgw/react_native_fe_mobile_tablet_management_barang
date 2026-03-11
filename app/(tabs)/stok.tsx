import ItemStockCard from "@/components/ItemStokCard";
import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import StatusStok from "@/components/StatusStok";
import SearchInput from "@/components/ui/SearchInput";
import React, { useState } from "react";
import { FlatList, View } from "react-native";

const Stok = () => {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("1");

  const categories = [
    { id: "1", name: "Semua" },
    { id: "2", name: "Laptop" },
    { id: "3", name: "Mouse" },
    { id: "4", name: "Keyboard" },
    { id: "5", name: "Monitor" },
    { id: "6", name: "Bantal" },
    { id: "7", name: "Guling" },
    { id: "8", name: "Sarung" },
    { id: "9", name: "Handphone" },
    { id: "10", name: "Tablet" },
    { id: "11", name: "Ciduk" },
  ];

  const data = [
    {
      id: "1",
      name: "Laptop Asus Vivobook",
      code: "BRG-001",
      category: "Laptop",
      stock: 120,
    },
    {
      id: "2",
      name: "Mouse Logitech",
      code: "BRG-002",
      category: "Mouse",
      stock: 10,
    },
    {
      id: "3",
      name: "Laptop Asus Vivobook",
      code: "BRG-001",
      category: "Laptop",
      stock: 120,
    },
    {
      id: "4",
      name: "Mouse Logitech",
      code: "BRG-002",
      category: "Mouse",
      stock: 10,
    },
    {
      id: "5",
      name: "Laptop Asus Vivobook",
      code: "BRG-001",
      category: "Laptop",
      stock: 120,
    },
    {
      id: "6",
      name: "Mouse Logitech",
      code: "BRG-002",
      category: "Mouse",
      stock: 10,
    },
    {
      id: "7",
      name: "Laptop Asus Vivobook",
      code: "BRG-001",
      category: "Laptop",
      stock: 120,
    },
    {
      id: "8",
      name: "Mouse Logitech",
      code: "BRG-002",
      category: "Mouse",
      stock: 10,
    },
    {
      id: "9",
      name: "Laptop Asus Vivobook",
      code: "BRG-001",
      category: "Laptop",
      stock: 120,
    },
    {
      id: "10",
      name: "Mouse Logitech",
      code: "BRG-002",
      category: "Mouse",
      stock: 10,
    },
    {
      id: "11",
      name: "Laptop Asus Vivobook",
      code: "BRG-001",
      category: "Laptop",
      stock: 120,
    },
    {
      id: "12",
      name: "Mouse Logitech",
      code: "BRG-002",
      category: "Mouse",
      stock: 10,
    },
  ];

  return (
    <View className="flex-1">
      <Header />
      <HeaderTabs
        title="Stok Realtime"
        description="248 SKU aktif · Update 2 min lalu"
      />
      <View className="p-4">
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Cari barang..."
        />
      </View>
      <StatusStok
        data={categories}
        activeCategory={active}
        onSelect={setActive}
      />
      <View className="flex-1 px-4 pt-2">
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ItemStockCard {...item} />}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default Stok;
