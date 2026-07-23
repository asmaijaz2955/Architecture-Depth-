import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, roleAccentColors } from 'core';
import { DashboardScreen } from '../screens/DashboardScreen';
import { RosterScreen } from '../screens/RosterScreen';
import { SessionNotesScreen } from '../screens/SessionNotesScreen';

const Tab = createBottomTabNavigator();

export function InstructorNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarIcon: () => null,
        tabBarActiveTintColor: roleAccentColors.instructor,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Roster" component={RosterScreen} />
      <Tab.Screen name="Notes" component={SessionNotesScreen} />
    </Tab.Navigator>
  );
}

const styles = {
  tabBarLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
};
