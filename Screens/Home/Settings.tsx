import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity, ScrollView } from "react-native";
import * as Animatable from "react-native-animatable";
import LinearGradient from "react-native-linear-gradient";

export default function SettingsScreen() {
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(true);
  const [vibration, setVibration] = useState(true);
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={["#1a2a6c", "#b21f1f", "#fdbb2d"]}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Title */}
        <Animatable.Text
          animation="fadeInDown"
          delay={200}
          style={{
            fontSize: 26,
            color: "#fff",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          ⚙️ Settings
        </Animatable.Text>

        {/* Toggles */}
        <Animatable.View animation="fadeInUp" delay={400}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginVertical: 10,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16 }}>🔊 Sound</Text>
            <Switch value={sound} onValueChange={() => setSound(!sound)} />
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginVertical: 10,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16 }}>🎵 Music</Text>
            <Switch value={music} onValueChange={() => setMusic(!music)} />
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginVertical: 10,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16 }}>📳 Vibration</Text>
            <Switch value={vibration} onValueChange={() => setVibration(!vibration)} />
          </View>
        </Animatable.View>

        {/* Instructions */}
        <Animatable.View
          animation="fadeIn"
          delay={800}
          style={{
            marginTop: 30,
            padding: 15,
            backgroundColor: "rgba(0,0,0,0.4)",
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: "bold",
              marginBottom: 10,
            }}
          >
            🎮 How to Play:
          </Text>
          <Text style={{ color: "#fff", fontSize: 14, lineHeight: 22 }}>
            - Swipe **Left** ⬅️ : Move car to the left lane.{"\n"}
            - Swipe **Right** ➡️ : Move car to the right lane.{"\n"}
            - Swipe **Up** ⬆️ : Increase speed / Boost.{"\n"}
            - Swipe **Down** ⬇️ : Slow down / Brake.{"\n"}
            - 🚧 Avoid hitting other cars and obstacles.{"\n"}
            - ⭐ Collect coins for bonus points.{"\n"}
            - ⏱️ Survive as long as possible to beat your high score!
          </Text>
        </Animatable.View>
        <TouchableOpacity
        onPress={()=>{
          navigation.goBack();
        }}
          style={{
            marginTop: 30,
            backgroundColor: "#ff9800",
            padding: 15,
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 16,
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            ⬅️ Back to Menu
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}
