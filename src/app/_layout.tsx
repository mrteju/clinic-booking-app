import '@/i18n';
import '../../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useStore } from '../store';
import Toast from 'react-native-toast-message';
import { useQueryClientUpdate } from '@/hooks';
import * as SplashScreen from 'expo-splash-screen';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 2, staleTime: __DEV__ ? 0 : 1000 * 60 * 10 } },
});

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const login = useStore((s) => s.login);

  useQueryClientUpdate();

  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={login}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="book-slote/[id]" />
        </Stack.Protected>
        <Stack.Protected guard={!login}>
          <Stack.Screen name="login" />
        </Stack.Protected>
      </Stack>
      <Toast position="top" topOffset={50} visibilityTime={1500} />
    </QueryClientProvider>
  );
}
