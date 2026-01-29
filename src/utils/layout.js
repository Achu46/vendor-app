import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const wp = (value) => (width / 375) * value;
export const hp = (value) => (height / 812) * value;
