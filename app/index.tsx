import { Link } from 'expo-router'
import { Text, View } from 'react-native'

export default function HomePage() {
  return (
    <View>
        <Text>HomePage</Text>
        <Link href={"/contact"}>
            <Text>Contact</Text>
        </Link>
    </View>
  )
}