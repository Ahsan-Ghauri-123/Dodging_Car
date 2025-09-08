import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import { useGameStore } from "../Store/gameStore";
import Sound from "react-native-sound";

const { width, height } = Dimensions.get("window");
const laneWidth = width / 3;
const rowHeight = height / 4;

export default function Game({ navigation }) {
  const [carLane, setCarLane] = useState(1);
  const [carRow, setCarRow] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const setHighScore = useGameStore((state) => state.setHighScore);

  const obstacleY = useRef(new Animated.Value(-200)).current;
  const [obstacleLane, setObstacleLane] = useState(Math.floor(Math.random() * 3));
  const [bgSound, setBgSound] = useState<Sound | null>(null);


  const obstacleImages = [
    require("../Assets/car.png"),
    require("../Assets/semi.png"),
    require("../Assets/person.png"),
  ];
  const [currentObstacle, setCurrentObstacle] = useState(
    obstacleImages[Math.floor(Math.random() * obstacleImages.length)]
  );

  useEffect(() => {
    let music: Sound | null = null;

    if (!gameOver) {
      music = new Sound("car_power.mp3", Sound.MAIN_BUNDLE, (error) => {
        if (error) {
          console.log("Failed to load sound", error);
          return;
        }
        music.setNumberOfLoops(-1);
        music.play();
        setBgSound(music);
      });
    } else {
      bgSound && bgSound.stop();
    }

    return () => {
      music && music.release();
    };
  }, [gameOver]);

  const startObstacle = () => {
    obstacleY.setValue(-200);

    setObstacleLane(Math.floor(Math.random() * 3));

    setCurrentObstacle(obstacleImages[Math.floor(Math.random() * obstacleImages.length)]);

    Animated.timing(obstacleY, {
      toValue: height,
      duration: 3000,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && !gameOver) {
        startObstacle();
      }
    });
  };

  useEffect(() => {
    if (!gameOver) {
      startObstacle();
    }
  }, [gameOver]);


  // ✅ Collision Detection
useEffect(() => {
  const listener = obstacleY.addListener(({ value }) => {
    const carX = carLane * laneWidth;
    const carY = height - (100 + carRow * rowHeight);

    const obstacleX = obstacleLane * laneWidth;
    const obstacleYPos = value;

    if (
      Math.abs(carX - obstacleX) < laneWidth / 2 &&
      Math.abs(obstacleYPos - carY) < 120
    ) {
      if (!gameOver) {
        setGameOver(true);
        setHighScore(score);
      }
    }
  });

  return () => {
    obstacleY.removeListener(listener); // ✅ sirf ek hi listener chalega
  };
}, [carLane, carRow, obstacleLane, gameOver, score]);

  // ✅ Score Increment
  useEffect(() => {
    let interval: any;
    if (!gameOver) {
      setScore(0);
      interval = setInterval(() => {
        setScore((prev) => (prev < 10000 ? prev + 10 : prev));
      }, 200);
    }
    return () => clearInterval(interval);
  }, [gameOver]);

  // ✅ Player Movement
  const moveLeft = () => !gameOver && carLane > 0 && setCarLane(carLane - 1);
  const moveRight = () => !gameOver && carLane < 2 && setCarLane(carLane + 1);
  const moveUp = () => !gameOver && carRow < 2 && setCarRow(carRow + 1);
  const moveDown = () => !gameOver && carRow > 0 && setCarRow(carRow - 1);

  // ✅ Restart
  const restartGame = () => {
    setCarLane(1);
    setCarRow(0);
    setScore(0);
    setGameOver(false);
    startObstacle();
  };

  return (
    <View style={styles.container}>
      {/* Road Background */}
      <View style={styles.road}>
        <View style={styles.lane}></View>
        <View style={styles.lane}></View>
        <View style={styles.lane}></View>
      </View>

      <Text style={styles.score}>
        {gameOver ? "💥 Game Over" : "🚗 Dodging Car"}
      </Text>
      <Text style={styles.points}>Score: {score}</Text>

      {/* ✅ Player Car */}
      {!gameOver && (
        <Image
          source={require("../Assets/car_come.png")}
          style={[
            styles.playerCar,
            {
              left: carLane * laneWidth + laneWidth / 4,
              bottom: 100 + carRow * rowHeight,
            },
          ]}
        />
      )}

      {/* ✅ Random Obstacle Vehicle */}
      {!gameOver && (
        <Animated.Image
          source={currentObstacle}
          style={[
            styles.obstacle,
            {
              left: obstacleLane * laneWidth + laneWidth / 4,
              transform: [{ translateY: obstacleY }],
            },
          ]}
        />
      )}

      {/* ✅ Controls */}
      {!gameOver && (
        <View style={styles.controls}>
          <TouchableOpacity style={styles.button} onPress={moveLeft}>
            <Text style={styles.btnText}>⬅️</Text>
          </TouchableOpacity>

          <View>
            <TouchableOpacity style={styles.button} onPress={moveUp}>
              <Text style={styles.btnText}>⬆️</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={moveDown}>
              <Text style={styles.btnText}>⬇️</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={moveRight}>
            <Text style={styles.btnText}>➡️</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ✅ Game Over Screen */}
      {gameOver && (
        <View style={styles.gameOverContainer}>
          <Text style={styles.gameOverText}>💥 Game Over</Text>
          <Text style={styles.finalScore}>Your Score: {score}</Text>

          <TouchableOpacity style={styles.restartBtn} onPress={restartGame}>
            <Text style={styles.restartText}>🔄 Play Again</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.restartText}>🔙 Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#222" },

  // ✅ Road with lanes
  road: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
  },
  lane: {
    flex: 1,
    backgroundColor: "#333",
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: "#fff",
  },

  score: {
    fontSize: 24,
    color: "#fff",
    textAlign: "center",
    marginTop: 40,
    fontWeight: "bold",
  },
  points: {
    fontSize: 20,
    color: "#0f0",
    textAlign: "center",
    marginTop: 10,
    fontWeight: "bold",
  },
  playerCar: {
    position: "absolute",
    width: 70,
    height: 120,
    resizeMode: "contain",
    marginBottom: "6%",
  },
  obstacle: {
    position: "absolute",
    top: 0,
    width: 70,
    height: 120,
    resizeMode: "contain",
  },
  controls: {
    position: "absolute",
    bottom: 20,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#ff9800",
    padding: 12,
    borderRadius: 35,
    margin: 5,
  },
  btnText: {
    fontSize: 18,
    color: "#fff",
  },
  gameOverContainer: {
    position: "absolute",
    top: "40%",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  gameOverText: {
    fontSize: 32,
    color: "#ff4444",
    fontWeight: "bold",
    marginBottom: 10,
  },
  finalScore: {
    fontSize: 20,
    color: "#fff",
    marginBottom: 30,
  },
  restartBtn: {
    backgroundColor: "#4caf50",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 15,
  },
  backBtn: {
    backgroundColor: "#2196f3",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  restartText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
});
