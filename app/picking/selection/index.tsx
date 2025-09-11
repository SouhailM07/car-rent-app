import tw from "@/lib/tw";
import { View, Text, Image } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link, useLocalSearchParams } from "expo-router";
import { cars } from "@/data/cars.data";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

export default function Page() {
  const { carId } = useLocalSearchParams<{ carId }>();
  let carData = cars.find((e) => e.id == carId);
  let carOverview: { Icon: any; label: string; value: string | number }[] = [
    {
      Icon: <Ionicons name="speedometer-outline" size={24} color="black" />,
      label: "Top Speed",
      value: carData?.topSpeed!,
    },
    {
      Icon: <MaterialCommunityIcons name="car-seat" size={24} color="black" />,
      label: "Capacity",
      value: carData?.seats! + " Seats",
    },
    {
      Icon: <FontAwesome6 name="charging-station" size={24} color="black" />,
      label: "Charging",
      value: carData?.charging!,
    },
  ];
  return (
    <View style={tw`pt-[1rem] flex-grow `}>
      <View style={tw`flex-row items-center px-[24px]  justify-between mb-6`}>
        <Link href="picking">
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
        <Text style={tw`font-medium text-slate-300 text-lg`}>Car Details</Text>
        <View
          style={tw`flex-row border size-[3.2rem] rounded-full border-gray-300 items-center justify-center`}
        >
          <FontAwesome name="heart-o" size={24} style={tw`text-slate-300`} />
        </View>
      </View>
      <View style={tw`items-center  h-[10rem] justify-center`}>
        <Image source={carData?.img} style={tw``} />
      </View>
      <View
        style={tw`justify-between  flex-1 pt-[24px] bg-[#252b30] rounded-t-[3rem]`}
      >
        <View style={tw`px-[24px] gap-y-4`}>
          <Text style={tw`text-[1.4rem]  font-medium text-slate-300`}>
            {carData?.name}
          </Text>
          <Text style={tw`text-[0.94rem] text-white`}>
            {carData?.description}
          </Text>
        </View>
        <View style={tw`px-[24px]`}>
          <Text style={tw`text-slate-300 text-lg `}>Overview</Text>
          <View style={tw` flex-row justify-between gap-4 mt-2`}>
            {carOverview.map((e, i) => (
              <View
                key={i}
                style={tw`bg-white rounded-xl flex-grow p-2 gap-y-3 `}
              >
                {e.Icon}
                <Text>{e.label}</Text>
                <Text style={tw`font-bold text-[1rem]`}>{e.value}</Text>
              </View>
            ))}
          </View>
        </View>
        <View
          style={tw`gap-y-6 px-[24px] py-[2rem] rounded-t-[2rem] bg-[#2e3738]`}
        >
          <View style={tw`flex-row justify-between`}>
            <Text style={tw`text-slate-400 font-medium`}>Rent Price</Text>
            <Text style={tw`text-[1.2rem] text-slate-300`}>
              ${carData?.pricePerDay}/Days
            </Text>
          </View>
          <View
            style={tw`flex-row bg-[#454b4d] rounded-full p-1 justify-between items-center`}
          >
            <View
              style={tw`size-[3.4rem] items-center justify-center rounded-full bg-myPrimary`}
            >
              <MaterialCommunityIcons
                name="lock-outline"
                size={24}
                color="black"
              />
            </View>
            <View>
              <Text style={tw`text-white font-bold text-lg`}>Book Now</Text>
            </View>
            <View
              style={tw`size-[3.4rem] items-center justify-center rounded-full bg-myAccent`}
            >
              <MaterialIcons
                name="lock-open"
                size={24}
                style={tw`text-slate-300 `}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
