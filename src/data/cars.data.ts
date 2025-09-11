import { MyIconsProps } from "@/components/atoms/Icons/Icons";

export const cars: {
  id: number;
  name: string;
  seats: number;
  topSpeed: string;
  charging: string;
  pricePerDay: number;
  cover: any;
  img: any;
  description: string;
  brand: MyIconsProps["type"];
}[] = [
  {
    id: 1,
    name: "Tesla Model S",
    brand: "tesla",
    seats: 5,
    topSpeed: "149 mph",
    charging: "240 Volt",
    pricePerDay: 380,
    cover: require("../../assets/car1c.png"),
    img: require("../../assets/Generate-car-array-and-image-09-10-2025_08_08_PM.png"),
    description:
      "Tesla designed Model S from the ground-up as an electric vehicle - each component.... Read More",
  },
  {
    id: 2,
    name: "Tesla Model Y",
    brand: "tesla",
    seats: 5,
    topSpeed: "135 mph",
    charging: "240 Volt",
    pricePerDay: 340,
    cover: require("../../assets/Generate-car-array-and-image-09-10-2025_08_06_PM.png"),
    img: require("../../assets/Generate-car-array-and-image-09-10-2025_08_08_PM (1).png"),
    description:
      "Tesla designed Model S from the ground-up as an electric vehicle - each component.... Read More",
  },
  {
    id: 3,
    name: "Tesla Model 3",
    brand: "tesla",
    seats: 5,
    topSpeed: "140 mph",
    charging: "240 Volt",
    pricePerDay: 360,
    cover: require("../../assets/car1c.png"),
    img: require("../../assets/Generate-car-array-and-image-09-10-2025_08_08_PM.png"),
    description:
      "Tesla designed Model S from the ground-up as an electric vehicle - each component.... Read More",
  },
  {
    id: 4,
    name: "Tesla Model X",
    seats: 7,
    brand: "tesla",
    topSpeed: "162 mph",
    charging: "240 Volt",
    pricePerDay: 372,
    cover: require("../../assets/car1c.png"),
    img: require("../../assets/Generate-car-array-and-image-09-10-2025_08_08_PM.png"),
    description:
      "Tesla designed Model S from the ground-up as an electric vehicle - each component.... Read More",
  },
];
