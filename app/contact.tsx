import { useRouter } from 'expo-router';
import React from 'react';
import { Button, Text, View } from 'react-native';

export default function contact() {
    const router = useRouter();
  return (
      <View>
            <Text>Contact</Text>
            <Button title='Quay lai' onPress={()=>router.back()}></Button>
      </View>
  )
}