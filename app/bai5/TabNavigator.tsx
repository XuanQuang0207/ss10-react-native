import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import FeedStackNavigator from './FeedStackNavigator';
import MessagesScreen from './MessagesScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen 
        name="FeedTab" 
        component={FeedStackNavigator} 
        options={{ title: 'Feed' }} 
      />
      <Tab.Screen 
        name="Messages" 
        component={MessagesScreen} 
        options={{ title: 'Tin nhắn' }} 
      />
    </Tab.Navigator>
  );
}
