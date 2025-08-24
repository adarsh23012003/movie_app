import { images } from "@/constants/images";
import { Image, ImageBackground, Text, View } from "react-native";

const TabIcon = ({ icon, focused, title }: any) => {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        style={{
          width: 112,
          height: 64,
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 5,
          borderRadius: 50,
          overflow: "hidden",
        }}
        resizeMode="stretch"
      >
        <Image
          source={icon}
          tintColor="#151312"
          style={{ width: 20, height: 20 }}
        />
        <Text className="text-secondary text-base font-semibold">{title}</Text>
      </ImageBackground>
    );
  }

  return (
    <View className="items-center border-2 border-red-500">
      <Image source={icon} tintColor="#a8a8a8" className="w-6 h-6 m-auto" />
    </View>
  );
};

export default TabIcon;
