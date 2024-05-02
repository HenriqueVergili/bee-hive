import { useState, useEffect, FC } from "react";
import { Image, View } from "react-native";
import { useAssets } from "expo-asset";

interface LoadingAnimationProps {
  width?: number;
  height?: number;
}

const LoadingAnimation: FC<LoadingAnimationProps> = ({
  width = 50,
  height = 50,
}) => {
  const [currentImage, setCurrentImage] = useState(0);

  const imagePaths = [
    require("@/assets/loading/Honey_pour_1.png"),
    require("@/assets/loading/Honey_pour_2.png"),
    require("@/assets/loading/Honey_pour_3.png"),
    require("@/assets/loading/Honey_pour_4.png"),
    require("@/assets/loading/Honey_pour_5.png"),
  ];

  const [assets, error] = useAssets(imagePaths);

  if (error) {
    console.error("Erro carregando assets do LoadingAnimation:", error);
  }

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImage((currentImage + 1) % imagePaths.length);
    }, 500);

    return () => clearInterval(intervalId);
  }, [currentImage]);

  return (
    <View style={{ marginTop: 20 }}>
      {assets && (
        <Image
          source={{ uri: assets[currentImage].uri }}
          style={{ width: width, height: height }}
        />
      )}
    </View>
  );
};

export default LoadingAnimation;
