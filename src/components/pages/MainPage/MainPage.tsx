import {
  ScrollView,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  TextInput,
} from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import Octicons from "@expo/vector-icons/Octicons";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import tw from "@/lib/tw";
import MyIcons, { MyIconsProps } from "@/components/atoms/Icons/Icons";
import { useState } from "react";
import MyCalendar from "@/components/molecules/MyCalendar/MyCalendar";
import { Link } from "expo-router";

export default function MainPage() {
  let carsBrands: MyIconsProps["type"][] = ["tesla", "bmw", "ferrari"];
  let [pickUp, setPickUp] = useState<string>("Dubai Airport");
  let [dropOff, setDropOff] = useState<string>("");
  return (
    <ScrollView
      contentContainerStyle={tw`flex-grow  py-[${
        (StatusBar.currentHeight || 0) + 10
      }]`}
      style={tw`bg-mainBg`}
    >
      <TopBtn />
      <View style={tw`mt-4 w-[14rem]`}>
        <Text style={[tw`text-white leading-[2rem] text-[1.5rem]`]}>
          Rent a Car{" "}
          <Text style={tw`text-slate-300 text-[1.4rem]`}>Anytime Anywhere</Text>
        </Text>
      </View>
      <View style={tw`mt-6`}>
        <Text style={tw`text-slate-300 font-medium text-[1rem]`}>Brands</Text>
        <View style={tw`flex-row gap-2 mt-4`}>
          <View
            style={tw`flex-row items-center gap-2 bg-[#252b30] rounded-full px-3 py-2`}
          >
            <Text style={tw`text-white font-medium capitalize text-sm`}>
              All
            </Text>
          </View>
          {carsBrands.map((e, i) => (
            <View
              key={i}
              style={tw`flex-row items-center gap-2 bg-[#252b30] shadow-lg rounded-full px-2 py-2`}
            >
              <MyIcons type={e} className={tw`size-[1.8rem]`} />
              <Text style={tw`text-white capitalize font-medium text-sm`}>
                {e}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <View style={tw`flex-1 mt-4 `}>
        <View style={tw` flex-row w-full h-[3.6rem]`}>
          <View
            style={tw`w-1/2 rounded-t-3xl justify-center items-center  translate-y-1`}
          >
            <Text style={tw`text-neutral-400 font-bold`}>Same Drop-off</Text>
          </View>
          <View
            style={tw`w-1/2  bg-white rounded-t-3xl justify-center items-center  translate-y-1 `}
          >
            <Text>Different Drop-off</Text>
          </View>
        </View>
        {/*  */}
        <View
          style={tw`bg-white flex-1   rounded-tl-3xl rounded-b-3xl justify-between`}
        >
          {/* Testing */}
          <View
            style={tw` flex-row translate-y-[-3.2rem] justify-center absolute w-full `}
          >
            <View
              style={[
                tw` rounded-full translate-x-[-11px] bg-mainBg w-[1.4rem]  h-[3.2rem]`,
                { boxShadow: "14px 20px  white" },
              ]}
            />
          </View>
          {/* Testing */}
          <View style={tw`p-[1.6rem] justify-between flex-1`}>
            <View>
              <ThisInput value={pickUp} setValue={setPickUp} title="Pick-Up" />
              <View style={tw`items-end  my-3`}>
                <TouchableOpacity>
                  <Ionicons
                    name="swap-vertical-outline"
                    size={28}
                    color="black"
                  />
                </TouchableOpacity>
              </View>
              <ThisInput
                value={dropOff}
                setValue={setDropOff}
                title="Drop-Off"
              />
            </View>
            <View style={tw`flex-row  mt-4 justify-between `}>
              <ThisDatePicker title="From" />
              <TouchableOpacity>
                <MaterialCommunityIcons
                  name="calendar-month-outline"
                  size={26}
                  color="black"
                />
              </TouchableOpacity>
              <ThisDatePicker title="To" />
            </View>
            <Link href={"picking"} style={tw`bg-myPrimary rounded-full p-4 `}>
              <Text style={tw`text-center font-bold text-lg`}>Search Car</Text>
            </Link>
          </View>
          {/*  */}
        </View>
      </View>
    </ScrollView>
  );
}

const TopBtn = () => {
  return (
    <View
      style={tw`flex-row border size-[3.2rem] rounded-full border-gray-300 items-center justify-center`}
    >
      <Entypo
        name="dots-two-vertical"
        size={24}
        color="white"
        style={tw`translate-x-[5px]`}
      />
      <Entypo
        name="dots-two-vertical"
        size={24}
        color="white"
        style={tw`-translate-x-[5px]`}
      />
    </View>
  );
};

const ThisInput = ({ title, value, setValue }) => {
  return (
    <View style={tw`flex-row items-center gap-4`}>
      <Octicons name="location" size={26} color="black" />
      <View>
        <Text>{title}</Text>
        <TextInput
          placeholder="location..."
          value={value}
          onChangeText={(e) => setValue(e)}
          style={tw`py-1 text-[1.34rem] `}
        />
      </View>
    </View>
  );
};

const ThisDatePicker = ({ title }) => {
  return (
    <MyCalendar>
      <View style={tw`gap-y-1`}>
        <Text style={tw`text-neutral-700 `}>{title}</Text>
        <Text style={tw`text-[1.2rem] font-medium`}>Jan 17 2022</Text>
      </View>
    </MyCalendar>
  );
};
