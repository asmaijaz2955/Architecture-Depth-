import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, roleAccentColors } from 'core';
import { CaseloadScreen } from '../screens/CaseloadScreen';
import { StudentDetailScreen } from '../screens/StudentDetailScreen';
import { ReferralsScreen } from '../screens/ReferralsScreen';

const Tab = createBottomTabNavigator();

export function CounselorNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarIcon: () => null,
        tabBarActiveTintColor: roleAccentColors.counselor,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tab.Screen name="Caseload" component={CaseloadScreen} />
      <Tab.Screen name="Student" component={StudentDetailScreen} />
      <Tab.Screen name="Referrals" component={ReferralsScreen} />
    </Tab.Navigator>
  );
}

const styles = {
  tabBarLabel: {
    fontSize: 13,
    fontWeight: '600' as const,
  },
};
