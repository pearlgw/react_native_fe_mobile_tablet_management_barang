import FormInput from "@/components/form/FormInput";
import FormLabel from "@/components/form/FormLabel";
import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import Button from "@/components/ui/Button";
import React, { useState } from "react";
import { Text, View } from "react-native";

const BarangMasuk = () => {
  const [code, setCode] = useState("");
  const [pemasok, setPemasok] = useState("");
  const [tanggalTerima, setTanggalTerima] = useState("");
  const [noPemasok, setNoPemasok] = useState("");
  const [lokasiGudang, setLokasiGudang] = useState("");
  return (
    <View>
      <Header />
      <HeaderTabs
        title="Barang Masuk"
        description="Input penerimaan barang ke gudang"
      />

      <View className="px-4 py-3">
        {/* CARD 1 */}
        <View className="bg-white p-4 rounded-2xl border border-gray-200 mb-4">
          <Text className="font-semibold text-gray-800 text-base mb-4">
            Info Barang Masuk
          </Text>

          {/* No penerimaan */}
          <FormLabel text="No Penerimaan" required />
          <FormInput
            value={code}
            onChangeText={setCode}
            placeholder="Masukkan nomor penerimaan"
          />

          {/* Row */}
          <View className="flex-row gap-3 mt-3">
            <View className="flex-1">
              <FormLabel text="Pemasok" required />
              <FormInput
                value={pemasok}
                onChangeText={setPemasok}
                placeholder="Pilih Pemasok"
              />
            </View>

            <View className="flex-1">
              <FormLabel text="Tanggal Terima" required />
              <FormInput
                value={tanggalTerima}
                onChangeText={setTanggalTerima}
                placeholder="Pilih tanggal"
              />
            </View>
          </View>

          {/* Row */}
          <View className="flex-row gap-3 mt-3">
            <View className="flex-1">
              <FormLabel text="No. Faktur Pemasok" />
              <FormInput
                value={noPemasok}
                onChangeText={setNoPemasok}
                placeholder="No Faktur Pemasok"
              />
            </View>

            <View className="flex-1">
              <FormLabel text="Lokasi Gudang" />
              <FormInput
                value={lokasiGudang}
                onChangeText={setLokasiGudang}
                placeholder="Lokasi Gudang"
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
          title="Konfirmasi"
          onPress={() => console.log("Submit Masukan Barang")}
        />
      </View>
    </View>
  );
};

export default BarangMasuk;
