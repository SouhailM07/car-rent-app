import { View, Text, ScrollView, Image } from "react-native";
import { cars } from "@/data/cars.data";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import tw from "@/lib/tw";
import MyIcons from "@/components/atoms/Icons/Icons";
import { Link } from "expo-router";

export default function Page() {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false} // hides vertical scrollbar
      showsHorizontalScrollIndicator={false} // hides horizontal scrollbar
      contentContainerStyle={tw`pt-[1rem] pb-[4rem]`}
    >
      <View style={tw`flex-row justify-between mb-6`}>
        <Link href="/">
          <View
            style={tw`flex-row border size-[3.2rem] rounded-full border-gray-300 items-center justify-center`}
          >
            <Entypo
              name="chevron-thin-left"
              size={24}
              style={tw`text-slate-300`}
            />
          </View>
        </Link>
        <View style={tw`items-center gap-y-1`}>
          <Text style={tw`font-medium text-slate-300 text-lg`}>
            Dubai Airbort
          </Text>
          <Text style={tw`text-neutral-400`}>Jan 17 2022 - Jan 18 2022</Text>
        </View>
        <View style={tw`size-[3.2rem]`} />
      </View>
      <View style={tw`gap-y-4`}>
        {cars.map((e, i) => (
          <Link
            key={i}
            href={{
              pathname: "picking/selection",
              params: { carId: e.id },
            }}
          >
            <View
              style={tw`w-full min-h-[10rem]  gap-y-2 bg-[#f8f8f8] rounded-2xl pt-4 px-3 pb-2`}
            >
              <View style={tw`flex-row justify-between`}>
                <View style={tw`gap-y-1`}>
                  <MyIcons type={e.brand} dark className={tw`size-[2rem] `} />
                  <Text style={tw`font-medium`}>{e.name.slice(0, -1)}</Text>
                  <Text style={tw`font-bold`}>{e.name.slice(-1)}</Text>
                </View>
                <View>
                  <Image source={e.cover} />
                </View>
              </View>
              {/*  */}
              <View style={tw`flex-row justify-between items-end`}>
                <View style={tw`flex-row gap-2`}>
                  <View
                    style={tw`flex-row items-center gap-1 bg-gray-300 rounded-full p-2`}
                  >
                    <MaterialCommunityIcons
                      name="car-seat"
                      size={24}
                      color="black"
                    />
                    <Text>{e.seats} Seats</Text>
                  </View>
                  <View
                    style={tw`flex-row items-center gap-1 bg-gray-300 rounded-full p-2`}
                  >
                    <Ionicons
                      name="speedometer-outline"
                      size={24}
                      color="black"
                    />
                    <Text>{e.charging}</Text>
                  </View>
                </View>
                <View style={tw`bg-myPrimary px-4 py-3 rounded-full`}>
                  <Text style={tw`font-medium`}>${e.pricePerDay}/Days</Text>
                </View>
              </View>
            </View>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}
