import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { THEME } from '../constants/gameConfig';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" backgroundColor={THEME.bg} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: THEME.bg },
          animation: 'slide_from_right',
        }}
      />
    </>
  );
}