import React from 'react';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import HomeScreen from '../screens/home/HomeScreen';

import RemindersScreen from '../screens/reminders/RemindersScreen';
import ReminderDetailsScreen from '../screens/reminders/ReminderDetailsScreen';
import CreateReminderScreen from '../screens/reminders/CreateReminderScreen';

import CalendarScreen from '../screens/calendar/CalendarScreen';
import DevicesScreen from '../screens/devices/DevicesScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator();

const ReminderStack = createNativeStackNavigator();

function RemindersNavigator() {
  return (
    <ReminderStack.Navigator>

      <ReminderStack.Screen
        name="RemindersHome"
        component={RemindersScreen}
        options={{
          headerShown: false,
        }}
      />

      <ReminderStack.Screen
        name="ReminderDetails"
        component={ReminderDetailsScreen}
        options={{
          title: 'Reminder',
        }}
      />

      <ReminderStack.Screen
        name="CreateReminder"
        component={CreateReminderScreen}
        options={{
          title: 'Create Reminder',
        }}
      />

    </ReminderStack.Navigator>
  );
}

function AppNavigator({onLogout}: any) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#5B5FEF',
        tabBarInactiveTintColor: '#9CA3AF',

        tabBarLabelStyle: {
          fontSize: 10,
          marginBottom: 4,
        },
      }}>

      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Reminders"
        component={RemindersNavigator}
      />

      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
      />

      <Tab.Screen
        name="Devices"
        component={DevicesScreen}
      />

      <Tab.Screen
        name="Profile"
        options={{
          tabBarLabel: 'Profile',
        }}>
        {props => (
          <ProfileScreen
            {...props}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>

    </Tab.Navigator>
  );
}

export default AppNavigator;