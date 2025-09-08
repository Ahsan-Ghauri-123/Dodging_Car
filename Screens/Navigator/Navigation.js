import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import Splash from '../Splash/Splash'; // 👈 sahi path rakho
import Home from '../Home/Home';
import GameScreen from '../Home/Game';
import Game from '../Home/Game';
import Settings from '../Home/Settings';

const Stack = createStackNavigator();

const Navigation = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Game" component={Game} />
        <Stack.Screen name='Settings' component={Settings} />
    </Stack.Navigator>
  );
};

export default Navigation;
