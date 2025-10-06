import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import FeedDetailScreen from './FeedDetailScreen';
import FeedListScreen from './FeedListScreen';

const Stack = createNativeStackNavigator();

export default function FeedStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="FeedList" 
        component={FeedListScreen} 
        options={{ title: 'Bảng tin' }} 
      />
      <Stack.Screen 
        name="FeedDetail" 
        component={FeedDetailScreen} 
        options={{ title: 'Chi tiết bài viết' }} 
      />
    </Stack.Navigator>
  );
}
