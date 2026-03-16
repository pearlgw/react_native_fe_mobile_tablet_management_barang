// import { Feather } from "@expo/vector-icons";
// import { router } from "expo-router";
// import React, { useState } from "react";
// import { Pressable, Text, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// const Header = () => {
//   const [open, setOpen] = useState(false);

//   const user = {
//     name: "Gayuh",
//     role: "Admin",
//   };

//   return (
//     <SafeAreaView>
//       <View className={`bg-white border-b border-gray-200`}>
//         <View className="flex-row items-center justify-between px-4 py-3">
//           {/* LEFT */}
//           <Text className="text-lg font-bold text-gray-800">GudangPro</Text>

//           {/* RIGHT */}
//           <View className="flex-row items-center gap-4">
//             <Pressable onPress={() => setOpen(!open)}>
//               <Feather name="user" size={22} color="black" />
//             </Pressable>

//             <Pressable
//               onPress={() => {
//                 console.log("Logout");
//                 router.replace("/(login)");
//               }}
//             >
//               <Feather name="log-out" size={22} color="black" />
//             </Pressable>
//           </View>
//         </View>

//         {open && (
//           <View className="absolute right-4 top-20 bg-white border border-gray-200 rounded-lg p-3 w-40 shadow">
//             <Text className="font-semibold text-gray-800">{user.name}</Text>
//             <Text className="text-gray-500 text-sm">{user.role}</Text>
//           </View>
//         )}
//       </View>
//     </SafeAreaView>
//   );
// };

// export default Header;

import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Header = () => {
  const [open, setOpen] = useState(false);

  const user = {
    name: "Gayuh",
    role: "Admin",
  };

  return (
    <SafeAreaView edges={["top"]} className="bg-red-50">
      <View className="bg-white border-b border-blue-100">
        <View className="flex-row items-center justify-between px-4 py-3">
          {/* LEFT */}
          <View className="flex-row items-center gap-2">
            <View className="w-8 h-8 bg-blue-100 rounded-lg items-center justify-center">
              <Feather name="box" size={16} color="#2563EB" />
            </View>

            <Text className="text-lg font-bold text-blue-700">GudangPro</Text>
          </View>

          {/* RIGHT */}
          <View className="flex-row items-center gap-3">
            {/* <Pressable
              onPress={() => setOpen(!open)}
              className="w-9 h-9 bg-blue-50 rounded-full items-center justify-center border border-blue-100"
            >
              <Feather name="user" size={18} color="#2563EB" />
            </Pressable> */}

            <Pressable
              onPress={() => {
                console.log("Logout");
                router.replace("/(login)");
              }}
              className="w-9 h-9 bg-red-50 rounded-full items-center justify-center border border-red-100"
            >
              <Feather name="log-out" size={18} color="#EF4444" />
            </Pressable>
          </View>
        </View>

        {/* DROPDOWN */}
        {/* {open && (
          <View
            className="absolute right-4 top-16 bg-white border border-gray-200 rounded-xl p-4 w-44 shadow-lg"
            style={{
              zIndex: 9999,
              elevation: 10, // penting untuk Android
            }}
          >
            <View className="flex-row items-center gap-2 mb-2">
              <View className="w-8 h-8 bg-blue-100 rounded-full items-center justify-center">
                <Text className="text-blue-600 font-semibold text-sm">
                  {user.name.charAt(0)}
                </Text>
              </View>

              <View>
                <Text className="font-semibold text-gray-800">{user.name}</Text>
                <Text className="text-gray-400 text-xs">{user.role}</Text>
              </View>
            </View>
          </View>
        )} */}
      </View>
    </SafeAreaView>
  );
};

export default Header;
