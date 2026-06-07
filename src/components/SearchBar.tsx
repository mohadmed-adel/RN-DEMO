import { View, Image, Text, TouchableOpacity } from "react-native";
import { icons } from "@/constants/icons";

interface Props {
  onPress?: () => void;
  placeholder: string;
}

const SearchBar = ({ onPress, placeholder }: Props) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View className="flex-row items-center bg-dark-200 rounded-full h-12 px-4">
        <Image
          source={icons.search}
          className="size-5"
          resizeMode="contain"
          tintColor="#ab8bff"
        />
        <Text className="ml-2 text-light-200 flex-1">{placeholder}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default SearchBar;