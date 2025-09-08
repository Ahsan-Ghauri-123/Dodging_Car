import React, { useEffect, useRef } from "react";
import { Text, Image, Animated, Dimensions } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";

export default function Splash() {
  const navigation = useNavigation();
  const screenWidth = Dimensions.get("window").width;
  const carPosition = useRef(new Animated.Value(screenWidth)).current;

  useEffect(() => {
    Animated.timing(carPosition, {
      toValue: 0,
      duration: 2000,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        navigation.navigate("Home");
      }, 1000);
    });
  }, []);

  return (
    <LinearGradient
      colors={["#0f2027", "#2c5364"]}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <Animated.View style={{ transform: [{ translateX: carPosition }] }}>
        <Image
          source={require("../Assets/girl_car.png")}
          style={{ height: hp(60), width: wp(70) }} // 👈 kam height
          resizeMode="contain"
        />
      </Animated.View>

      <Text
        style={{
          color: "#FFD700",
          fontSize: hp(6),
          fontWeight: "bold",
          fontFamily: "Poppins-Bold",
          marginTop: -hp(5), 
        }}
      >
        Dodge Rider
      </Text>
    </LinearGradient>
  );
}
