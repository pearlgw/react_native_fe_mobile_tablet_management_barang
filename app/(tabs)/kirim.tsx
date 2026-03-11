import FormInput from "@/components/form/FormInput";
import FormLabel from "@/components/form/FormLabel";
import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import Button from "@/components/ui/Button";
import React, { useState } from "react";
import { Text, View } from "react-native";

const KirimBarang = () => {
  const [code, setCode] = useState("");
  const [toko, setToko] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [supir, setSupir] = useState("");
  const [armada, setArmada] = useState("");

  return (
    <View className="flex-1 bg-gray-50">
      <Header />

      <HeaderTabs
        title="Kirim ke Toko"
        description="Buat surat jalan pengiriman"
      />

      {/* CONTENT */}
      <View className="px-4 py-3">
        {/* CARD 1 */}
        <View className="bg-white p-4 rounded-2xl border border-gray-200 mb-4">
          <Text className="font-semibold text-gray-800 text-base mb-4">
            Info Pengiriman Barang
          </Text>

          {/* No Surat Jalan */}
          <FormLabel text="No Surat Jalan" required />
          <FormInput
            value={code}
            onChangeText={setCode}
            placeholder="Masukkan nomor surat jalan"
          />

          {/* Row */}
          <View className="flex-row gap-3 mt-3">
            <View className="flex-1">
              <FormLabel text="Toko Tujuan" required />
              <FormInput
                value={toko}
                onChangeText={setToko}
                placeholder="Pilih toko"
              />
            </View>

            <View className="flex-1">
              <FormLabel text="Tanggal Kirim" required />
              <FormInput
                value={tanggal}
                onChangeText={setTanggal}
                placeholder="Pilih tanggal"
              />
            </View>
          </View>

          {/* Row */}
          <View className="flex-row gap-3 mt-3">
            <View className="flex-1">
              <FormLabel text="Supir" />
              <FormInput
                value={supir}
                onChangeText={setSupir}
                placeholder="Nama supir"
              />
            </View>

            <View className="flex-1">
              <FormLabel text="Armada" />
              <FormInput
                value={armada}
                onChangeText={setArmada}
                placeholder="Plat nomor / kendaraan"
              />
            </View>
          </View>
        </View>

        {/* CARD 2 */}
        <View className="bg-white p-4 rounded-2xl border border-gray-200">
          <Text className="font-semibold text-gray-800 text-base mb-4">
            Daftar Barang Kirim
          </Text>

          {/* LIST BARANG (nanti diisi FlatList) */}
          <View className="mb-3">
            <Text className="text-gray-400 text-sm">
              Belum ada barang dipilih
            </Text>
          </View>

          {/* BUTTON TAMBAH */}
          <Button
            variant="dashed"
            title="+ Tambah Barang"
            onPress={() => console.log("Tambah barang")}
          />
        </View>
      </View>

      <View className="px-4 pb-6 mt-6">
        <Button
          title="Buat Surat Jalan"
          onPress={() => console.log("Submit Surat Jalan")}
        />
      </View>
    </View>
  );
};

export default KirimBarang;
