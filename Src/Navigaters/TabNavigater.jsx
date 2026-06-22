import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Dashboard from '../Screens/Dashboard';
import MenuListScreen from '../Screens/MenuListScreen';
import {Colors} from '../Services/helper';

const Tab = createBottomTabNavigator();

const tabIcons = {
  Dashboard: 'view-dashboard',
  MasterTab: 'database-cog',
  ReportTab: 'chart-box',
};

const TabBarIcon = ({routeName, color, size}) => (
  <Icon name={tabIcons[routeName]} size={size + 2} color={color} />
);

const tabScreenOptions = ({route}) => ({
  headerShown: false,
  tabBarActiveTintColor: Colors.primary,
  tabBarInactiveTintColor: Colors.muted,
  tabBarStyle: {height: 66, paddingTop: 8, paddingBottom: 10, borderTopWidth: 0, backgroundColor: Colors.white},
  tabBarLabelStyle: {fontSize: 12, fontWeight: '800'},
  tabBarIcon: ({color, size}) => (
    <TabBarIcon routeName={route.name} color={color} size={size} />
  ),
});

const TabNavigater = () => {
  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen
        name="MasterTab"
        component={MenuListScreen}
        initialParams={{type: 'master'}}
        options={{title: 'Master'}}
      />
      <Tab.Screen
        name="ReportTab"
        component={MenuListScreen}
        initialParams={{type: 'report'}}
        options={{title: 'Reports'}}
      />
    </Tab.Navigator>
  );
};

export default TabNavigater;
