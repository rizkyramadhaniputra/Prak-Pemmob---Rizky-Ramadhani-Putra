import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import CourseSummaryScreen from './screens/CourseSummaryScreen';
import MeetingListScreen from './screens/MeetingListScreen';
import ScheduleScreen from './screens/ScheduleScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f7fa" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Ringkasan') {
              iconName = focused ? 'school' : 'school-outline';
            } else if (route.name === 'Pertemuan') {
              iconName = focused ? 'calendar-number' : 'calendar-number-outline';
            } else if (route.name === 'Jadwal') {
              iconName = focused ? 'time' : 'time-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#0d6e6e',
          tabBarInactiveTintColor: '#aaa',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#eee',
            height: 60,
            paddingBottom: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
          headerShown: false,
        })}
      >
        <Tab.Screen name="Ringkasan" component={CourseSummaryScreen} />
        <Tab.Screen name="Pertemuan" component={MeetingListScreen} />
        <Tab.Screen name="Jadwal" component={ScheduleScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}