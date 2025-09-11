import { useState } from "react";
import { View, Button, Text, Platform, Pressable } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import tw from "@/lib/tw";

export default function MyCalendar({ children }) {
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState("");
  const [show, setShow] = useState(false);

  // 📌 Handler for date change
  const handleDateChange = (event, selectedDate) => {
    setShow(false);
    if (selectedDate) {
      setDate(selectedDate);

      // Format like "Jan 17 2022"
      const options: Intl.DateTimeFormatOptions = {
        month: "short",
        day: "numeric",
        year: "numeric",
      };

      const formatted = selectedDate
        .toLocaleDateString("en-US", options) // e.g. "Jan 17, 2022"
        .replace(",", ""); // remove the comma

      setFormattedDate(formatted);
    }
  };

  return (
    <View >
      <Pressable onPress={() => setShow(true)}>{children}</Pressable>
      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleDateChange}
        />
      )}
    </View>
  );
}
