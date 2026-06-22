import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from '../Screens/SplashScreen';
import LoginScreen from '../Screens/LoginScreen';
import FeatureDetailScreen from '../Screens/FeatureDetailScreen';
import MenuListScreen from '../Screens/MenuListScreen';
import TabNavigater from './TabNavigater';
import {Colors} from '../Services/helper';

const Stack = createNativeStackNavigator();

const StackNavigater = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerStyle: {backgroundColor: Colors.primary},
        headerTintColor: Colors.white,
        headerTitleStyle: {fontWeight: '900'},
        contentStyle: {backgroundColor: Colors.background},
      }}>
      <Stack.Screen name="Splash" component={SplashScreen} options={{headerShown: false}} />
      <Stack.Screen name="Login" component={LoginScreen} options={{headerShown: false}} />
      <Stack.Screen name="MainTabs" component={TabNavigater} options={{headerShown: false}} />
      <Stack.Screen
        name="Master"
        component={MenuListScreen}
        initialParams={{type: 'master'}}
        options={{title: 'Master'}}
      />
      <Stack.Screen
        name="Report"
        component={MenuListScreen}
        initialParams={{type: 'report'}}
        options={{title: 'Reports'}}
      />
      <Stack.Screen
        name="SaleEntry"
        component={FeatureDetailScreen}
        initialParams={{
          title: 'Sale Entry',
          icon: 'cart-plus',
          color: Colors.warning,
        }}
        options={{title: 'Sale Entry'}}
      />
      <Stack.Screen
        name="PaymentReceive"
        component={FeatureDetailScreen}
        initialParams={{
          title: 'Payment Receive',
          icon: 'cash-check',
          color: Colors.success,
        }}
        options={{title: 'Payment Receive'}}
      />
      <Stack.Screen
        name="FeatureDetail"
        component={FeatureDetailScreen}
        options={({route}) => ({title: route?.params?.title || 'Details'})}
      />
    </Stack.Navigator>
  );
};

export default StackNavigater;
