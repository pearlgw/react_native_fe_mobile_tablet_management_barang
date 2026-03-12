import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import DetailModal from "@/components/modal/DetailModal";
import DetailRow from "@/components/modal/DetailRow";
import Button from "@/components/ui/Button";
import ListItem from "@/components/ui/ListItem";
import SearchInput from "@/components/ui/SearchInput";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";

const JenisBarangPage = () => {
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [openModal, setOpenModal] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const data = [
    {
      id: "1",
      name: "PT Sumber Makmur",
      code: "SUP001",
    },
    {
      id: "2",
      name: "PT Jaya Abadi",
      code: "SUP002",
    },
  ];

  return (
    <View className="flex-1">
      <Header />
      <HeaderTabs
        title="Data Jenis Barang"
        description="Ini adalah data jenis barang"
      />
      <View className="px-4 flex-row items-center gap-3 mt-2">
        <SearchInput
          value={search}
          onChangeText={(text) => setSearch(text)}
          placeholder="Cari jenis barang..."
          className="flex-1 h-12"
        />

        <Button
          onPress={() => {
            console.log("tambah");
            router.push("/jenis_barang/create");
          }}
          icon={<Feather name="plus" size={22} color="white" />}
          className="bg-blue-700 w-12 h-12 rounded-xl text-white"
        />
      </View>
      <View className="flex-1 px-4 mt-2">
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ListItem
              id={item.id}
              title={item.name}
              subtitle={item.code}
              icon="truck"
              onDetail={(id) => {
                const itemData = data.find((d) => d.id === id);
                setSelectedItem(itemData);
                setOpenModal(true);
              }}
              onEdit={(id) => {
                console.log("edit", id);
                router.push({
                  pathname: "/jenis_barang/[id]/edit",
                  params: { id },
                });
              }}
              onDelete={(id) => {
                console.log("delete", id);
                setDeleteId(id);
                setOpenDeleteModal(true);
              }}
            />
          )}
        />

        {/* Detail modal untuk show */}
        <DetailModal
          visible={openModal}
          onClose={() => setOpenModal(false)}
          title="Detail Jenis Barang"
        >
          <View className="gap-3">
            <DetailRow label="Nama" value={selectedItem?.name} />
            <DetailRow label="Kode" value={selectedItem?.code} />
          </View>
        </DetailModal>

        {/* Detail modal untuk delete */}
        <DetailModal
          visible={openDeleteModal}
          onClose={() => setOpenDeleteModal(false)}
          title="Hapus Jenis Barang"
        >
          <View className="gap-5">
            <Text className="text-gray-700">
              Apakah anda yakin ingin menghapus jenis barang dengan ID{" "}
              <Text className="font-semibold">{deleteId}</Text> ?
            </Text>

            <View className="flex-row justify-end gap-3">
              <Button
                title="Batal"
                onPress={() => setOpenDeleteModal(false)}
                className="bg-gray-200 px-4 py-2 rounded-lg"
                textClassName="text-gray-700"
              />

              <Button
                title="Hapus"
                onPress={() => {
                  console.log("delete jenis barang", deleteId);
                  setOpenDeleteModal(false);
                }}
                className="bg-red-500 px-4 py-2 rounded-lg"
                textClassName="text-white"
              />
            </View>
          </View>
        </DetailModal>
      </View>

      {/* <View className="absolute bottom-6 right-6">
        <Button
          onPress={() => console.log("Tambah Jenis Barang")}
          icon={<Feather name="plus" size={24} color="white" />}
          className="bg-blue-700 w-14 h-14 rounded-full shadow-lg"
        />
      </View> */}
    </View>
  );
};

export default JenisBarangPage;
