import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../components/AppHeader';
import { COLORS, FONT_SIZES } from '../constants/theme';
import AddWorkoutScreen from '../screens/AddWorkoutScreen';
import ExercisesScreen from '../screens/ExercisesScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import WorkoutListScreen from '../screens/WorkoutListScreen';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function getTabIconName(
  routeName: keyof MainTabParamList,
  focused: boolean
): keyof typeof Ionicons.glyphMap {
  switch (routeName) {
    case 'Home':
      return focused ? 'home' : 'home-outline';
    case 'Workouts':
      return focused ? 'barbell' : 'barbell-outline';
    case 'Exercises':
      return focused ? 'compass' : 'compass-outline';
    case 'AddWorkout':
      return focused ? 'add-circle' : 'add-circle-outline';
    case 'Profile':
      return focused ? 'person' : 'person-outline';
  }
}

export default function TabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        header: ({ options }) => (
          <AppHeader
            title={typeof options.title === 'string' ? options.title : route.name}
          />
        ),
        tabBarAllowFontScaling: false,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: FONT_SIZES.xs,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons
            name={getTabIconName(route.name, focused)}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Ana Sayfa', tabBarLabel: 'Ana Sayfa' }}
      />
      <Tab.Screen
        name="Workouts"
        component={WorkoutListScreen}
        options={{ title: 'Antrenman Günlüğü', tabBarLabel: 'Günlük' }}
      />
      <Tab.Screen
        name="Exercises"
        component={ExercisesScreen}
        options={{ title: 'Egzersiz Rehberi', tabBarLabel: 'Rehber' }}
      />
      <Tab.Screen
        name="AddWorkout"
        component={AddWorkoutScreen}
        options={{ title: 'Antrenman Ekle', tabBarLabel: 'Ekle' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profil ve Ayarlar', tabBarLabel: 'Profil' }}
      />
    </Tab.Navigator>
  );
}
