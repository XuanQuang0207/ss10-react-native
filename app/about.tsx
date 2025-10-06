import { router } from 'expo-router'
import React from 'react'
import { Button, Text, View } from 'react-native'

export default function about() {
  return (
    <View>
        <Text>AboutPage</Text>
        <Button title='Quay lai' onPress={()=>router.back()}></Button>
    </View>
  )
}