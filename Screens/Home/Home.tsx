import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import * as Animatable from "react-native-animatable";
import { useGameStore } from "../Store/gameStore";
import {heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

export default function Home({ navigation }) {
  const highScore = useGameStore((state) => state.highScore);

  return (
    <LinearGradient
      colors={["#1a2a6c", "#b21f1f", "#fdbb2d"]}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Animatable.Text
        animation="bounceIn"
        delay={200}
        style={{
          fontSize:hp(4),
          fontWeight: "bold",
          color: "#FFD700",
          marginBottom: wp(5),  fontFamily: "Poppins-Bold",
        }}
      >
        🚗 Dodging Car
      </Animatable.Text>
      <Animatable.Text
        animation="fadeInDown"
        delay={400}
        style={{ fontSize:hp(2.4), marginBottom: wp(3), color: "#E0E0E0"}}
      >
        🏆 High Score: {highScore}
      </Animatable.Text>
      <Animatable.Image
        animation="slideInRight"
        easing="ease-out-back"  
        duration={1200}       
        delay={600}
        source={require("../Assets/girl_car.png")}
        style={{ width:wp(90), height:hp(40), marginBottom:wp(3) }}
        resizeMode="contain"
      />

      <Animatable.View animation="fadeInUp" delay={800}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Game")}
          style={{
            backgroundColor: "#ff9800",
            paddingVertical: hp(1),
            paddingHorizontal: wp(12),
             borderRadius: wp(5),
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 5,
            marginBottom: 13,
          }}
        >
          <Text style={{ fontSize: 20, color: "#fff", fontWeight: "bold" }}>
            Play
          </Text>
        </TouchableOpacity>
      </Animatable.View>
      <Animatable.View animation="fadeInUp" delay={1000}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Settings")}
          style={{
            backgroundColor: "#4caf50",
             paddingVertical: hp(1.5),
            paddingHorizontal: wp(6),
            borderRadius: wp(5), marginTop:hp(1)
          }}
        >
          <Text style={{ fontSize: 16, color: "#fff", fontWeight: "bold" }}>
            ⚙️ Settings
          </Text>
        </TouchableOpacity>
      </Animatable.View>
    </LinearGradient>
  );
};
