import { NavigationContainer } from '@react-navigation/native';
import * as React from 'react';
import TabNavigator from './TabNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}