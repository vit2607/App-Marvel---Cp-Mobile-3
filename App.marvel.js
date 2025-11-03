import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

// Importar as telas
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import CharactersScreen from './src/screens/CharactersScreen';
import CharacterDetailScreen from './src/screens/CharacterDetailScreen';
import AboutScreen from './src/screens/MarvelAboutScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Cores FIAP
const FIAP_COLORS = {
  primary: '#E91C5D',
  secondary: '#C4185C',
  background: '#F5F5F5',
  text: '#333333',
  white: '#FFFFFF'
};

// Tab Navigator para as telas principais
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: FIAP_COLORS.primary,
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: FIAP_COLORS.white,
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
        },
        headerStyle: {
          backgroundColor: FIAP_COLORS.primary,
        },
        headerTintColor: FIAP_COLORS.white,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          title: 'Marvel Heroes',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Characters" 
        component={CharactersStack}
        options={{
          title: 'Personagens',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>🦸</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="About" 
        component={AboutScreen}
        options={{
          title: 'Sobre',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>ℹ️</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Stack Navigator para os personagens
function CharactersStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: FIAP_COLORS.primary,
        },
        headerTintColor: FIAP_COLORS.white,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen 
        name="CharactersList" 
        component={CharactersScreen}
        options={{ title: 'Personagens Marvel' }}
      />
      <Stack.Screen 
        name="CharacterDetail" 
        component={CharacterDetailScreen}
        options={{ title: 'Detalhes do Personagem' }}
      />
    </Stack.Navigator>
  );
}

// Componente principal do App
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <NavigationContainer>
      {isLoggedIn ? (
        <MainTabs />
      ) : (
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: FIAP_COLORS.primary,
            },
            headerTintColor: FIAP_COLORS.white,
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}>
          <Stack.Screen 
            name="Login" 
            options={{ title: 'Marvel App - FIAP' }}>
            {props => <LoginScreen {...props} onLogin={() => setIsLoggedIn(true)} />}
          </Stack.Screen>
          <Stack.Screen 
            name="About" 
            component={AboutScreen}
            options={{ title: 'Sobre o App' }}
          />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}