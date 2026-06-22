import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import StackNavigater from './Src/Navigaters/StackNavigater';
import {Colors} from './Src/Services/helper';

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar backgroundColor={Colors.primary} barStyle="light-content" />
      <StackNavigater />
    </NavigationContainer>
  );
};

export default App;
