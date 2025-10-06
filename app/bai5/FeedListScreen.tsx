import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Button, Text, View } from 'react-native';

export default function FeedListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Danh sách bài viết</Text>
      <Button 
        title="Xem chi tiết bài viết"
        onPress={() => navigation.navigate('FeedDetail')}
      />
    </View>
  );
}