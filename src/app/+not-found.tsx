import {Text, View} from 'react-native';
import {Link, usePathname} from 'expo-router';

export default function NotFoundScreen() {
  const path = usePathname();
  return (
    <View className="flex-1 items-center justify-center gap-2">
      <Text className="text-3xl font-bold text-red-500">{path}</Text>
      <Text className="text-xl font-bold">{"This screen doesn't exist."}</Text>
      <Link asChild href="/">
        <Text className="mt-4 text-blue-500">Go to home screen!</Text>
      </Link>
    </View>
  );
}
