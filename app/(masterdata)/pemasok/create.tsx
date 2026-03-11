import FormField from "@/components/form/FormField";
import Header from "@/components/layout/Header";
import HeaderTabs from "@/components/layout/HeaderTabs";
import Button from "@/components/ui/Button";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { View } from "react-native";

const PemasokCreatePage = () => {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  return (
    <View>
      <Header />
      <HeaderTabs
        title="Halaman Tambah Pemasok"
        description="ini halaman tambah description"
      />
      <View className="p-4">
        <FormField
          label="Nama"
          value={name}
          onChangeText={setName}
          placeholder="Masukan nama"
        />

        <FormField
          label="Kode"
          value={code}
          onChangeText={setCode}
          placeholder="Masukan Kode"
        />

        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Masukan email"
        />

        <Button
          onPress={() => console.log("simpan")}
          title="Simpan"
          className="bg-blue-600 rounded-xl py-3 mt-4"
          textClassName="text-white"
          icon={<Feather name="save" size={18} color="white" />}
        />
      </View>
    </View>
  );
};

export default PemasokCreatePage;
